"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import {
  BeatMap,
  BeatNote,
  BUILTIN_BEAT_MAPS,
  LANE_COLORS,
  LANE_KEYS,
  stepDurationMs,
} from "@/lib/beatforge-data";
import {
  ArrowLeftIcon,
  BeatIcon,
  PlayIcon,
  PlusIcon,
  RefreshIcon,
  TrashIcon,
  TrophyIcon,
  VolumeIcon,
} from "@/components/Icons";

const STORAGE_KEY = "playforge_beatforge_maps";
const HIT_LINE_PCT = 82; // vertical hit zone percentage
const FALL_WINDOW_MS = 1800; // note travel duration from top to hit line
const LEAD_IN_MS = 1600;

interface RuntimeNote extends BeatNote {
  timeMs: number;
  judged?: "perfect" | "good" | "miss";
}

export default function BeatForgePage() {
  const { t } = useI18n();
  const [tab, setTab] = useState<"play" | "editor">("play");
  const [maps, setMaps] = useState<BeatMap[]>(BUILTIN_BEAT_MAPS);
  const [activeMapId, setActiveMapId] = useState<string>(BUILTIN_BEAT_MAPS[0].id);
  const [soundOn, setSoundOn] = useState<boolean>(true);

  // Game runtime state
  const [phase, setPhase] = useState<"idle" | "playing" | "finished">("idle");
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const [playerScore, setPlayerScore] = useState<number>(0);
  const [rivalScore, setRivalScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [stats, setStats] = useState({ perfect: 0, good: 0, miss: 0 });
  const [lastJudgment, setLastJudgment] = useState<string>("");
  const [laneFlash, setLaneFlash] = useState<boolean[]>([false, false, false, false]);

  // Editor state
  const [editName, setEditName] = useState("My Viral Beat");
  const [editBpm, setEditBpm] = useState(124);
  const [editGrid, setEditGrid] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    initial.add("0-0");
    initial.add("2-1");
    initial.add("4-2");
    initial.add("6-3");
    initial.add("8-0");
    initial.add("10-2");
    initial.add("12-1");
    initial.add("14-3");
    return initial;
  });
  const [editorMsg, setEditorMsg] = useState("");

  // Refs for smooth animation loop
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const runtimeNotesRef = useRef<RuntimeNote[]>([]);
  const lastStepPlayedRef = useRef<number>(-1);
  const rivalAwardedRef = useRef<Set<string>>(new Set());
  const soundOnRef = useRef<boolean>(soundOn);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const custom = JSON.parse(raw) as BeatMap[];
        if (Array.isArray(custom) && custom.length > 0) {
          setMaps([...BUILTIN_BEAT_MAPS, ...custom]);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const activeMap = useMemo(
    () => maps.find((m) => m.id === activeMapId) ?? maps[0],
    [maps, activeMapId]
  );

  const totalDurationMs = useMemo(() => {
    return LEAD_IN_MS + activeMap.steps * stepDurationMs(activeMap.bpm) + 1200;
  }, [activeMap]);

  const ensureAudio = () => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        audioCtxRef.current = new Ctx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  };

  const playDrum = useCallback((type: "kick" | "hat" | "synth", freq = 261.63) => {
    if (!soundOnRef.current) return;
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === "kick") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
      return;
    }

    if (type === "hat") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(920, now);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
      return;
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }, []);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startGame = useCallback(
    (mapOverride?: BeatMap) => {
      stopLoop();
      ensureAudio();
      const map = mapOverride ?? activeMap;
      const stepMs = stepDurationMs(map.bpm);
      runtimeNotesRef.current = map.notes.map((n) => ({
        ...n,
        timeMs: LEAD_IN_MS + n.step * stepMs,
      }));
      lastStepPlayedRef.current = -1;
      rivalAwardedRef.current = new Set();
      setPlayerScore(0);
      setRivalScore(0);
      setCombo(0);
      setMaxCombo(0);
      setStats({ perfect: 0, good: 0, miss: 0 });
      setLastJudgment("");
      setElapsedMs(0);
      setTab("play");
      setPhase("playing");
      startTimeRef.current = performance.now();

      const endTime = LEAD_IN_MS + map.steps * stepMs + 1200;

      const tick = (now: number) => {
        const tMs = now - startTimeRef.current;
        setElapsedMs(tMs);

        // Background metronome/beat synth
        const stepIdx = Math.floor((tMs - LEAD_IN_MS) / stepMs);
        if (stepIdx >= 0 && stepIdx < map.steps && stepIdx !== lastStepPlayedRef.current) {
          lastStepPlayedRef.current = stepIdx;
          if (stepIdx % 2 === 0) {
            playDrum("kick");
          } else {
            playDrum("hat");
          }
        }

        // Check missed notes & rival bot scoring
        let missedNow = 0;
        let rivalGain = 0;
        for (const rn of runtimeNotesRef.current) {
          if (!rn.judged && tMs - rn.timeMs > 180) {
            rn.judged = "miss";
            missedNow++;
          }
          if (!rivalAwardedRef.current.has(rn.id) && tMs >= rn.timeMs + 25) {
            rivalAwardedRef.current.add(rn.id);
            // Deterministic pseudo-skill rival (~78% accuracy mix)
            const hash = (rn.step * 17 + rn.lane * 31) % 10;
            if (hash < 6) rivalGain += 280;
            else if (hash < 9) rivalGain += 150;
          }
        }

        if (missedNow > 0) {
          setCombo(0);
          setStats((prev) => ({ ...prev, miss: prev.miss + missedNow }));
          setLastJudgment("MISS");
        }
        if (rivalGain > 0) {
          setRivalScore((prev) => prev + rivalGain);
        }

        if (tMs >= endTime) {
          setPhase("finished");
          rafRef.current = null;
          return;
        }
        rafRef.current = window.requestAnimationFrame(tick);
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [activeMap, playDrum, stopLoop]
  );

  useEffect(() => {
    return () => stopLoop();
  }, [stopLoop]);

  const hitLane = useCallback(
    (lane: 0 | 1 | 2 | 3) => {
      ensureAudio();
      playDrum("synth", LANE_COLORS[lane].freq);

      setLaneFlash((prev) => {
        const next = [...prev];
        next[lane] = true;
        return next;
      });
      window.setTimeout(() => {
        setLaneFlash((prev) => {
          const next = [...prev];
          next[lane] = false;
          return next;
        });
      }, 110);

      if (phase !== "playing") return;

      const tMs = performance.now() - startTimeRef.current;
      let candidate: RuntimeNote | null = null;
      let bestDiff = Infinity;

      for (const rn of runtimeNotesRef.current) {
        if (rn.lane !== lane || rn.judged) continue;
        const diff = Math.abs(rn.timeMs - tMs);
        if (diff < bestDiff && diff <= 175) {
          bestDiff = diff;
          candidate = rn;
        }
      }

      if (!candidate) return;

      if (bestDiff <= 90) {
        candidate.judged = "perfect";
        setCombo((c) => {
          const nc = c + 1;
          setMaxCombo((mc) => Math.max(mc, nc));
          setPlayerScore((s) => s + 300 + Math.min(nc * 10, 100));
          return nc;
        });
        setStats((prev) => ({ ...prev, perfect: prev.perfect + 1 }));
        setLastJudgment("PERFECT");
      } else {
        candidate.judged = "good";
        setCombo((c) => {
          const nc = c + 1;
          setMaxCombo((mc) => Math.max(mc, nc));
          setPlayerScore((s) => s + 150 + Math.min(nc * 5, 50));
          return nc;
        });
        setStats((prev) => ({ ...prev, good: prev.good + 1 }));
        setLastJudgment("GOOD");
      }
    },
    [phase, playDrum]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (tab !== "play") return;
      const k = e.key.toLowerCase();
      if (k === "d") hitLane(0);
      else if (k === "f") hitLane(1);
      else if (k === "j") hitLane(2);
      else if (k === "k") hitLane(3);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tab, hitLane]);

  const toggleEditorCell = (step: number, lane: number) => {
    const key = `${step}-${lane}`;
    setEditGrid((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else {
        next.add(key);
        ensureAudio();
        playDrum("synth", LANE_COLORS[lane].freq);
      }
      return next;
    });
  };

  const saveCustomMap = () => {
    const notes: BeatNote[] = [];
    editGrid.forEach((key) => {
      const [sStr, lStr] = key.split("-");
      const step = Number(sStr);
      const lane = Number(lStr) as 0 | 1 | 2 | 3;
      notes.push({ id: `cm-${step}-${lane}`, step, lane });
    });
    if (notes.length < 4) {
      setEditorMsg(t("Ən azı 4 not əlavə edin.", "Add at least 4 notes to save."));
      return;
    }
    notes.sort((a, b) => a.step - b.step || a.lane - b.lane);

    const customMap: BeatMap = {
      id: `beat-custom-${Date.now()}`,
      name: editName.trim() || "Custom Beat",
      bpm: editBpm,
      steps: 32,
      difficulty: editBpm >= 140 ? "hard" : editBpm >= 120 ? "medium" : "easy",
      notes,
      isCustom: true,
    };

    const nextCustom = [...maps.filter((m) => m.isCustom), customMap];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCustom));
    } catch {
      // ignore
    }
    setMaps([...BUILTIN_BEAT_MAPS, ...nextCustom]);
    setActiveMapId(customMap.id);
    setEditorMsg(t("Beat xəritəsi yadda saxlanıldı!", "Beat map saved! Starting duel..."));
    window.setTimeout(() => startGame(customMap), 350);
  };

  const deleteCustomMap = (id: string) => {
    const nextCustom = maps.filter((m) => m.isCustom && m.id !== id);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCustom));
    } catch {
      // ignore
    }
    const nextAll = [...BUILTIN_BEAT_MAPS, ...nextCustom];
    setMaps(nextAll);
    if (activeMapId === id) {
      setActiveMapId(BUILTIN_BEAT_MAPS[0].id);
      setPhase("idle");
      stopLoop();
    }
  };

  const progressPct = Math.min(100, Math.max(0, (elapsedMs / totalDurationMs) * 100));
  const playerWon = playerScore >= rivalScore;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-300 hover:bg-white/10 hover:text-white transition"
          >
            <ArrowLeftIcon />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <BeatIcon className="h-5 w-5 text-cyan-300" />
              <h1 className="text-2xl font-extrabold tracking-tight text-white">
                BeatForge
              </h1>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
                1v1 {t("Ritm Dueli", "Rhythm Duel")}
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              {t(
                "D / F / J / K düymələri və ya toxunma ilə oyna, öz beat xəritəni yarat.",
                "Play with D / F / J / K keys or tap lanes — forge your own beat map."
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              soundOn
                ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                : "border-white/10 bg-white/[0.03] text-neutral-500"
            }`}
          >
            <VolumeIcon className="h-4 w-4" />
            {soundOn ? t("Səs Açıq", "Sound On") : t("Səs Bağlı", "Muted")}
          </button>

          <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.04] p-1">
            <button
              type="button"
              onClick={() => setTab("play")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === "play" ? "bg-cyan-400 text-neutral-950" : "text-neutral-400 hover:text-white"
              }`}
            >
              {t("Duel", "Play Duel")}
            </button>
            <button
              type="button"
              onClick={() => {
                stopLoop();
                setPhase("idle");
                setTab("editor");
              }}
              className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === "editor" ? "bg-cyan-400 text-neutral-950" : "text-neutral-400 hover:text-white"
              }`}
            >
              <PlusIcon className="h-3.5 w-3.5" />
              {t("Xəritə Yarat", "Map Editor")}
            </button>
          </div>
        </div>
      </div>

      {tab === "editor" ? (
        <div className="rounded-3xl border border-white/10 bg-[#0d1018] p-6 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap items-end gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  {t("Xəritə adı", "Map Name")}
                </label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="rounded-xl border border-white/10 bg-black/40 px-3.5 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  BPM
                </label>
                <select
                  value={editBpm}
                  onChange={(e) => setEditBpm(Number(e.target.value))}
                  className="rounded-xl border border-white/10 bg-black/60 px-3.5 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value={104}>104 BPM ({t("Rahat", "Chill")})</option>
                  <option value={124}>124 BPM ({t("Normal", "Standard")})</option>
                  <option value={144}>144 BPM ({t("Ekstrem", "Extreme")})</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditGrid(new Set())}
                className="rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-neutral-300 hover:bg-white/10 cursor-pointer"
              >
                {t("Təmizlə", "Clear")}
              </button>
              <button
                type="button"
                onClick={saveCustomMap}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-neutral-950 hover:bg-cyan-300 cursor-pointer"
              >
                <PlayIcon className="h-3.5 w-3.5" />
                {t("Yadda saxla & Oyna", "Save & Play")}
              </button>
            </div>
          </div>

          <p className="text-xs text-neutral-400">
            {t(
              "32 ritm addımı üzərində notları klikləyərək yerləşdir (səs eşidəcəksən).",
              "Click cells across 32 eighth-note steps to place beats (with live note preview)."
            )}
          </p>

          <div className="overflow-x-auto pb-2">
            <div className="min-w-[780px] space-y-2">
              {[0, 1, 2, 3].map((lane) => (
                <div key={lane} className="flex items-center gap-1.5">
                  <span
                    className={`w-8 shrink-0 text-center text-xs font-extrabold ${LANE_COLORS[lane].text}`}
                  >
                    {LANE_KEYS[lane]}
                  </span>
                  <div
                    className="grid flex-1 gap-1"
                    style={{ gridTemplateColumns: "repeat(32, minmax(0, 1fr))" }}
                  >
                    {Array.from({ length: 32 }).map((_, step) => {
                      const active = editGrid.has(`${step}-${lane}`);
                      const downbeat = step % 4 === 0;
                      return (
                        <button
                          key={step}
                          type="button"
                          onClick={() => toggleEditorCell(step, lane)}
                          className={`h-8 rounded transition cursor-pointer ${
                            active
                              ? `${LANE_COLORS[lane].bg} shadow-md ${LANE_COLORS[lane].glow}`
                              : downbeat
                              ? "bg-white/12 hover:bg-white/20"
                              : "bg-white/[0.04] hover:bg-white/12"
                          }`}
                          title={`Step ${step + 1} • ${LANE_KEYS[lane]}`}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {editorMsg && (
            <p className="text-xs font-semibold text-cyan-300">{editorMsg}</p>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Map selector */}
          <div className="flex flex-wrap items-center gap-2">
            {maps.map((m) => (
              <div key={m.id} className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    stopLoop();
                    setPhase("idle");
                    setActiveMapId(m.id);
                    setPlayerScore(0);
                    setRivalScore(0);
                    setCombo(0);
                    setElapsedMs(0);
                  }}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    activeMap.id === m.id
                      ? "border-cyan-400 bg-cyan-500/20 text-white"
                      : "border-white/10 bg-white/[0.03] text-neutral-400 hover:text-white"
                  }`}
                >
                  {m.name}
                  <span className="ml-2 text-[10px] opacity-70">{m.bpm} BPM</span>
                </button>
                {m.isCustom && (
                  <button
                    type="button"
                    onClick={() => deleteCustomMap(m.id)}
                    className="rounded-lg border border-white/10 p-2 text-neutral-500 hover:text-rose-400 cursor-pointer"
                    aria-label="Delete"
                  >
                    <TrashIcon className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* 1v1 Score Duel Header */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                  {t("Sən", "You")}
                </p>
                <p className="text-2xl font-extrabold text-white">{playerScore}</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-neutral-400">Combo</p>
                <p className="text-xl font-black text-cyan-300">{combo}x</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d1018] p-4 flex flex-col justify-center">
              <div className="flex items-center justify-between text-[11px] text-neutral-400 mb-2">
                <span>{activeMap.name}</span>
                <span>{Math.round(progressPct)}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-400 transition-all duration-75"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-2 text-center text-xs font-extrabold tracking-widest h-4">
                {lastJudgment && (
                  <span
                    className={
                      lastJudgment === "PERFECT"
                        ? "text-cyan-300"
                        : lastJudgment === "GOOD"
                        ? "text-amber-300"
                        : "text-rose-400"
                    }
                  >
                    {lastJudgment}!
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-fuchsia-400/30 bg-fuchsia-500/10 p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-fuchsia-300">
                  {t("Rəqib Bot", "Rival Bot")}
                </p>
                <p className="text-2xl font-extrabold text-white">{rivalScore}</p>
              </div>
              <TrophyIcon className="h-6 w-6 text-fuchsia-300/80" />
            </div>
          </div>

          {/* 4-Lane Playfield */}
          <div className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#090b12] shadow-2xl">
            <div className="relative h-[430px] grid grid-cols-4">
              {/* Vertical lanes */}
              {[0, 1, 2, 3].map((lane) => (
                <div
                  key={lane}
                  className={`relative border-r last:border-r-0 border-white/10 transition-colors ${
                    laneFlash[lane] ? "bg-white/12" : "bg-transparent"
                  }`}
                />
              ))}

              {/* Hit Line */}
              <div
                className="pointer-events-none absolute inset-x-0 h-1 bg-white/30 shadow-[0_0_16px_rgba(34,211,238,0.8)]"
                style={{ top: `${HIT_LINE_PCT}%` }}
              />

              {/* Falling notes */}
              {phase === "playing" &&
                runtimeNotesRef.current.map((rn) => {
                  if (rn.judged && rn.judged !== "miss") return null;
                  const timeUntilHit = rn.timeMs - elapsedMs;
                  if (timeUntilHit > FALL_WINDOW_MS || timeUntilHit < -260) return null;
                  const yPct = HIT_LINE_PCT * (1 - timeUntilHit / FALL_WINDOW_MS);
                  const col = LANE_COLORS[rn.lane];
                  return (
                    <div
                      key={rn.id}
                      className={`pointer-events-none absolute w-[21%] h-5 rounded-lg border ${col.bg} ${col.border} shadow-lg ${col.glow}`}
                      style={{
                        left: `${rn.lane * 25 + 2}%`,
                        top: `${yPct}%`,
                        opacity: rn.judged === "miss" ? 0.3 : 1,
                      }}
                    />
                  );
                })}

              {/* Overlay for idle / finished */}
              {phase !== "playing" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#07080d]/85 backdrop-blur-sm p-6 text-center z-10">
                  {phase === "finished" ? (
                    <div className="space-y-4 animate-pop-in">
                      <span
                        className={`inline-block rounded-full px-4 py-1 text-xs font-extrabold uppercase tracking-wider ${
                          playerWon
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                            : "bg-rose-500/20 text-rose-300 border border-rose-400/40"
                        }`}
                      >
                        {playerWon ? t("QƏLƏBƏ!", "VICTORY!") : t("MƏĞLUBİYYƏT", "RIVAL WINS")}
                      </span>
                      <h2 className="text-3xl font-extrabold text-white">
                        {playerScore} <span className="text-neutral-500 text-lg">vs</span> {rivalScore}
                      </h2>
                      <div className="flex justify-center gap-4 text-xs">
                        <span className="text-cyan-300">PERFECT: {stats.perfect}</span>
                        <span className="text-amber-300">GOOD: {stats.good}</span>
                        <span className="text-rose-400">MISS: {stats.miss}</span>
                        <span className="text-white">MAX: {maxCombo}x</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => startGame()}
                        className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-neutral-950 hover:bg-cyan-300 cursor-pointer"
                      >
                        <RefreshIcon className="h-4 w-4" />
                        {t("Yenidən Duel Et", "Rematch")}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <h2 className="text-2xl font-extrabold text-white">
                        {activeMap.name}
                      </h2>
                      <p className="text-xs text-neutral-400 max-w-sm">
                        {t(
                          "Notlar ağ xəttə çatanda D, F, J, K düymələrini bas (və ya aşağıdakı panellərə toxun).",
                          "Hit D, F, J, K (or tap the pads below) right as notes cross the glowing line."
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={() => startGame()}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-7 py-3 text-sm font-bold text-neutral-950 shadow-lg hover:opacity-95 cursor-pointer"
                      >
                        <PlayIcon className="h-4 w-4" />
                        {t("Dueli Başlat", "Start Duel")}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom tactile pads */}
            <div className="grid grid-cols-4 border-t border-white/10 bg-[#0d1018]">
              {LANE_KEYS.map((key, idx) => (
                <button
                  key={key}
                  type="button"
                  onMouseDown={() => hitLane(idx as 0 | 1 | 2 | 3)}
                  onTouchStart={(e) => {
                    e.preventDefault();
                    hitLane(idx as 0 | 1 | 2 | 3);
                  }}
                  className={`py-4 text-center border-r last:border-r-0 border-white/10 font-extrabold text-sm transition select-none cursor-pointer ${
                    laneFlash[idx]
                      ? `${LANE_COLORS[idx].bg} text-neutral-950`
                      : `text-neutral-300 hover:bg-white/[0.06]`
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
