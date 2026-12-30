"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import {
  BUILTIN_CASES,
  MindCase,
  Suspect,
} from "@/lib/mindclash-data";
import {
  ArrowLeftIcon,
  CheckIcon,
  ClockIcon,
  MindIcon,
  PlusIcon,
  RefreshIcon,
  TrashIcon,
  TrophyIcon,
} from "@/components/Icons";

const STORAGE_KEY = "playforge_mindclash_cases";

function SceneIllustration({ sceneType }: { sceneType: MindCase["sceneType"] }) {
  if (sceneType === "vault") {
    return (
      <svg viewBox="0 0 600 180" className="w-full h-40 sm:h-48 rounded-2xl border border-white/10 bg-gradient-to-br from-[#120d21] via-[#0b1020] to-[#1a1026]">
        <defs>
          <radialGradient id="spot" cx="50%" cy="20%" r="60%">
            <stop offset="0%" stopColor="rgba(167,139,250,0.45)" />
            <stop offset="100%" stopColor="rgba(10,10,18,0)" />
          </radialGradient>
        </defs>
        <rect width="600" height="180" fill="url(#spot)" />
        {/* Floor perspective */}
        <polygon points="0,145 600,145 600,180 0,180" fill="rgba(255,255,255,0.04)" />
        {/* Display pedestal */}
        <rect x="260" y="96" width="80" height="58" rx="6" fill="#1f1b33" stroke="#7c3aed" strokeWidth="1.5" />
        {/* Broken glass case */}
        <path d="M266 96 L266 56 L334 56 L334 96" fill="rgba(139,92,246,0.12)" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* Missing compass outline */}
        <circle cx="300" cy="76" r="10" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 3" />
        {/* North door */}
        <rect x="64" y="48" width="54" height="98" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
        <text x="91" y="40" textAnchor="middle" fill="#94a3b8" fontSize="10">NORTH</text>
        {/* Footprints */}
        <ellipse cx="135" cy="156" rx="5" ry="2.5" fill="#38bdf8" opacity="0.65" />
        <ellipse cx="160" cy="152" rx="5" ry="2.5" fill="#38bdf8" opacity="0.6" />
        <ellipse cx="190" cy="157" rx="5" ry="2.5" fill="#38bdf8" opacity="0.55" />
        <ellipse cx="222" cy="153" rx="5" ry="2.5" fill="#38bdf8" opacity="0.5" />
        {/* Breaker box */}
        <rect x="470" y="64" width="46" height="54" rx="4" fill="#1e293b" stroke="#fb7185" strokeWidth="1.5" />
        <path d="M494 75 L486 92 L494 92 L490 107 L502 88 L494 88 Z" fill="#fb7185" />
        <text x="493" y="56" textAnchor="middle" fill="#fda4af" fontSize="10">BREAKER</text>
      </svg>
    );
  }

  if (sceneType === "studio") {
    return (
      <svg viewBox="0 0 600 180" className="w-full h-40 sm:h-48 rounded-2xl border border-white/10 bg-gradient-to-br from-[#0e1526] via-[#120d21] to-[#230e1c]">
        <polygon points="0,145 600,145 600,180 0,180" fill="rgba(255,255,255,0.04)" />
        {/* Mixer Desk */}
        <rect x="210" y="102" width="180" height="44" rx="8" fill="#1e1b2e" stroke="#22d3ee" strokeWidth="1.5" />
        {[235, 260, 285, 310, 335, 360].map((x, idx) => (
          <g key={x}>
            <line x1={x} y1="112" x2={x} y2="136" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <circle cx={x} cy={idx % 2 === 0 ? 118 : 130} r="4" fill="#f43f5e" />
          </g>
        ))}
        {/* Cut cable */}
        <path d="M120 148 Q165 110 205 130" fill="none" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
        <path d="M214 134 L224 140" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
        <text x="165" y="102" textAnchor="middle" fill="#fda4af" fontSize="10">CUT CABLE</text>
        {/* Mic stand */}
        <line x1="90" y1="68" x2="90" y2="148" stroke="#94a3b8" strokeWidth="3" />
        <circle cx="90" cy="60" r="10" fill="#334155" stroke="#22d3ee" strokeWidth="1.5" />
        {/* PC Screen */}
        <rect x="440" y="54" width="90" height="58" rx="6" fill="#0f172a" stroke="#f43f5e" strokeWidth="1.5" />
        <text x="485" y="84" textAnchor="middle" fill="#fb7185" fontSize="10" fontWeight="bold">DELETED</text>
        <text x="485" y="98" textAnchor="middle" fill="#94a3b8" fontSize="9">20:14</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 600 180" className="w-full h-40 sm:h-48 rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a1324] via-[#13112b] to-[#1f1224]">
      <polygon points="0,145 600,145 600,180 0,180" fill="rgba(255,255,255,0.04)" />
      {/* Wind lines */}
      <path d="M510 42 L390 42 M540 58 L410 58 M480 74 L380 74" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <polygon points="384,42 396,37 396,47" fill="#38bdf8" opacity="0.7" />
      <text x="465" y="32" textAnchor="middle" fill="#7dd3fc" fontSize="10">EAST → WEST WIND</text>
      {/* Drone silhouette */}
      <ellipse cx="260" cy="112" rx="34" ry="12" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.5" />
      <line x1="210" y1="100" x2="310" y2="100" stroke="#64748b" strokeWidth="2.5" />
      <ellipse cx="208" cy="96" rx="18" ry="4" fill="#38bdf8" opacity="0.5" />
      <ellipse cx="312" cy="96" rx="18" ry="4" fill="#38bdf8" opacity="0.5" />
      <rect x="248" y="122" width="24" height="10" rx="2" fill="#f59e0b" />
      <text x="260" y="156" textAnchor="middle" fill="#fde68a" fontSize="10">
        {sceneType === "custom" ? "CUSTOM CASE" : "CARD EJECTED 21:06"}
      </text>
    </svg>
  );
}

export default function MindClashPage() {
  const { t } = useI18n();
  const [tab, setTab] = useState<"play" | "create">("play");
  const [cases, setCases] = useState<MindCase[]>(BUILTIN_CASES);
  const [activeCaseId, setActiveCaseId] = useState<string>(BUILTIN_CASES[0].id);
  const [timeLeft, setTimeLeft] = useState<number>(90);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [activeSuspectId, setActiveSuspectId] = useState<string | null>(null);
  const [askedQuestions, setAskedQuestions] = useState<Record<string, ("time" | "detail")[]>>({});
  const [selectedAccused, setSelectedAccused] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);

  // Creator form state
  const [cTitle, setCTitle] = useState("");
  const [cSummary, setCSummary] = useState("");
  const [cClue, setCClue] = useState("");
  const [cExplanation, setCExplanation] = useState("");
  const [cLiarIndex, setCLiarIndex] = useState<number>(2);
  const [cSuspects, setCSuspects] = useState([
    { name: "Oyunçu 1", role: "Qonaq", statement: "" },
    { name: "Oyunçu 2", role: "Fotoqraf", statement: "" },
    { name: "Oyunçu 3", role: "Texnik", statement: "" },
    { name: "Oyunçu 4", role: "Mühafizəçi", statement: "" },
    { name: "Oyunçu 5", role: "Bələdçi", statement: "" },
    { name: "Oyunçu 6", role: "Köməkçi", statement: "" },
  ]);
  const [creatorMessage, setCreatorMessage] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const custom = JSON.parse(raw) as MindCase[];
        if (Array.isArray(custom) && custom.length > 0) {
          setCases([...BUILTIN_CASES, ...custom]);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const currentCase = cases.find((c) => c.id === activeCaseId) ?? cases[0];

  useEffect(() => {
    if (tab !== "play" || !isRunning || submitted) return;
    if (timeLeft <= 0) {
      setIsRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [tab, isRunning, submitted, timeLeft]);

  const startCase = (caseId: string) => {
    setActiveCaseId(caseId);
    setTimeLeft(90);
    setIsRunning(true);
    setActiveSuspectId(null);
    setAskedQuestions({});
    setSelectedAccused([]);
    setSubmitted(false);
    setTab("play");
  };

  const askQuestion = (suspectId: string, qType: "time" | "detail") => {
    setAskedQuestions((prev) => {
      const list = prev[suspectId] ?? [];
      if (list.includes(qType)) return prev;
      return { ...prev, [suspectId]: [...list, qType] };
    });
  };

  const toggleAccuse = (suspectId: string) => {
    if (submitted) return;
    setSelectedAccused((prev) => {
      if (prev.includes(suspectId)) return prev.filter((id) => id !== suspectId);
      if (prev.length >= currentCase.liarCount) {
        return [...prev.slice(1), suspectId];
      }
      return [...prev, suspectId];
    });
  };

  const actualLiars = currentCase.suspects.filter((s) => s.isLiar).map((s) => s.id);
  const isWin =
    submitted &&
    selectedAccused.length === actualLiars.length &&
    selectedAccused.every((id) => actualLiars.includes(id));

  const submitVote = () => {
    if (selectedAccused.length !== currentCase.liarCount) return;
    setSubmitted(true);
    setIsRunning(false);
    const won =
      selectedAccused.length === actualLiars.length &&
      selectedAccused.every((id) => actualLiars.includes(id));
    if (won) {
      setScore((s) => s + 100 + timeLeft * 2);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  const saveCustomCase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cTitle.trim() || !cSummary.trim() || !cClue.trim()) {
      setCreatorMessage(
        t("Zəhmət olmasa başlıq, səhnə və dəlili doldurun.", "Please fill title, summary, and clue.")
      );
      return;
    }

    const palette = [
      "from-violet-500 to-fuchsia-500",
      "from-sky-500 to-blue-600",
      "from-rose-500 to-orange-500",
      "from-emerald-500 to-teal-500",
      "from-amber-500 to-yellow-500",
      "from-indigo-500 to-purple-600",
    ];

    const newCase: MindCase = {
      id: `custom-${Date.now()}`,
      title: { az: cTitle.trim(), en: cTitle.trim() },
      difficulty: "medium",
      sceneType: "custom",
      liarCount: 1,
      summary: { az: cSummary.trim(), en: cSummary.trim() },
      clues: [
        {
          id: "cc1",
          tag: { az: "Əsas Dəlil", en: "Key Clue" },
          title: { az: "Səhnə Tapıntısı", en: "Scene Finding" },
          detail: { az: cClue.trim(), en: cClue.trim() },
        },
      ],
      suspects: cSuspects.map((s, idx) => ({
        id: `cs-${idx}`,
        name: s.name.trim() || `Suspect ${idx + 1}`,
        role: { az: s.role.trim() || "Oyunçu", en: s.role.trim() || "Player" },
        avatarColor: palette[idx % palette.length],
        initials: (s.name.trim() || `S${idx + 1}`).slice(0, 2).toUpperCase(),
        statement: {
          az: s.statement.trim() || "Mən heç nə görmədim, yerimdə idim.",
          en: s.statement.trim() || "I didn't see anything, I stayed put.",
        },
        questionTime: {
          az: "Hadisə anında ətrafımda heç kim yox idi.",
          en: "Nobody was standing right next to me at the time.",
        },
        questionDetail: {
          az: idx === cLiarIndex ? "Əlimdəki əşya... şey, sadəcə təsadüfdür." : "Dəlil mənimlə əlaqəli deyil.",
          en: idx === cLiarIndex ? "Wait, that detail? Just a coincidence." : "That clue has nothing to do with me.",
        },
        isLiar: idx === cLiarIndex,
      })),
      solutionExplanation: {
        az: cExplanation.trim() || `${cSuspects[cLiarIndex].name} yalançı idi!`,
        en: cExplanation.trim() || `${cSuspects[cLiarIndex].name} was the liar!`,
      },
      isCustom: true,
    };

    const nextCustom = [...cases.filter((c) => c.isCustom), newCase];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCustom));
    } catch {
      // ignore
    }
    setCases([...BUILTIN_CASES, ...nextCustom]);
    setCTitle("");
    setCSummary("");
    setCClue("");
    setCExplanation("");
    setCreatorMessage(t("Ssenari yadda saxlanıldı! İndi oynaya bilərsiniz.", "Case saved! Launching now."));
    window.setTimeout(() => startCase(newCase.id), 450);
  };

  const deleteCustomCase = (id: string) => {
    const remainingCustom = cases.filter((c) => c.isCustom && c.id !== id);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(remainingCustom));
    } catch {
      // ignore
    }
    const nextAll = [...BUILTIN_CASES, ...remainingCustom];
    setCases(nextAll);
    if (activeCaseId === id) {
      startCase(BUILTIN_CASES[0].id);
    }
  };

  const activeSuspect: Suspect | undefined = currentCase.suspects.find(
    (s) => s.id === activeSuspectId
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header Bar */}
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
              <MindIcon className="h-5 w-5 text-violet-400" />
              <h1 className="text-2xl font-extrabold tracking-tight text-white">
                MindClash
              </h1>
              <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-violet-200">
                {t("Canlı Sosial Dəlil", "Social Deduction")}
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              {t(
                "Ziddiyyətləri tut, 90 saniyəyə yalançını tap və ya öz ssenarini yarat.",
                "Spot the contradictions, catch the liar in 90s, or forge your own case."
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold">
            <TrophyIcon className="h-4 w-4 text-amber-300" />
            <span className="text-white">{score}</span>
            <span className="text-neutral-500">pts</span>
            <span className="mx-1 h-3 w-px bg-white/15" />
            <span className="text-emerald-300">{streak}x</span>
          </div>

          <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.04] p-1">
            <button
              type="button"
              onClick={() => setTab("play")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === "play" ? "bg-violet-500 text-white" : "text-neutral-400 hover:text-white"
              }`}
            >
              {t("Oyna", "Play")}
            </button>
            <button
              type="button"
              onClick={() => setTab("create")}
              className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === "create" ? "bg-violet-500 text-white" : "text-neutral-400 hover:text-white"
              }`}
            >
              <PlusIcon className="h-3.5 w-3.5" />
              {t("Ssenari Yarat", "Create Case")}
            </button>
          </div>
        </div>
      </div>

      {tab === "create" ? (
        <form
          onSubmit={saveCustomCase}
          className="rounded-3xl border border-white/10 bg-[#0d1018] p-6 sm:p-8 space-y-6"
        >
          <div>
            <h2 className="text-xl font-bold text-white">
              {t("Yeni Detektiv Ssenarisi", "Create Custom Detective Case")}
            </h2>
            <p className="text-sm text-neutral-400 mt-1">
              {t(
                "Öz tapmacanı yarat — brauzerində yadda saxlanılır və dərhal oynanıla bilər.",
                "Build your own mystery — saved in your browser and playable instantly."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                {t("Ssenari Başlığı", "Case Title")}
              </label>
              <input
                value={cTitle}
                onChange={(e) => setCTitle(e.target.value)}
                placeholder={t("Məs: Məktəb Laboratoriyasındakı Sirr", "e.g. Secret in the Lab")}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-violet-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                {t("Əsas Dəlil", "Key Clue")}
              </label>
              <input
                value={cClue}
                onChange={(e) => setCClue(e.target.value)}
                placeholder={t("Məs: Qapı tutacağında sarı boya izi var", "e.g. Yellow paint found on the handle")}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-violet-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              {t("Hadisənin Qısa İzahı", "Incident Summary")}
            </label>
            <textarea
              rows={2}
              value={cSummary}
              onChange={(e) => setCSummary(e.target.value)}
              placeholder={t("Nə baş verdi? Neçə dəqiqə keçdi?", "What happened? Set the scene...")}
              className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-violet-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-3">
              {t("6 Oyunçu və İfadələri (1 yalançını işarələ)", "6 Suspects & Alibis (Pick 1 Liar)")}
            </label>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {cSuspects.map((s, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl border p-4 space-y-2 transition ${
                    cLiarIndex === idx
                      ? "border-rose-400/50 bg-rose-500/10"
                      : "border-white/10 bg-black/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      value={s.name}
                      onChange={(e) => {
                        const copy = [...cSuspects];
                        copy[idx] = { ...copy[idx], name: e.target.value };
                        setCSuspects(copy);
                      }}
                      className="w-28 rounded-lg border border-white/10 bg-black/40 px-2 py-1 text-xs font-semibold text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setCLiarIndex(idx)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold cursor-pointer ${
                        cLiarIndex === idx
                          ? "bg-rose-500 text-white"
                          : "bg-white/10 text-neutral-400 hover:text-white"
                      }`}
                    >
                      {cLiarIndex === idx ? t("YALANÇI", "LIAR") : t("Seç", "Set Liar")}
                    </button>
                  </div>
                  <input
                    value={s.role}
                    onChange={(e) => {
                      const copy = [...cSuspects];
                      copy[idx] = { ...copy[idx], role: e.target.value };
                      setCSuspects(copy);
                    }}
                    placeholder={t("Rol", "Role")}
                    className="w-full rounded-lg border border-white/10 bg-black/40 px-2.5 py-1 text-xs text-neutral-300 focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={s.statement}
                    onChange={(e) => {
                      const copy = [...cSuspects];
                      copy[idx] = { ...copy[idx], statement: e.target.value };
                      setCSuspects(copy);
                    }}
                    placeholder={t("İfadəsi...", "Alibi statement...")}
                    className="w-full rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 text-xs text-white placeholder:text-neutral-600 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              {t("Açıqlama (oyun bitəndə göstərilir)", "Reveal Explanation")}
            </label>
            <input
              value={cExplanation}
              onChange={(e) => setCExplanation(e.target.value)}
              placeholder={t("Yalançı niyə tutuldu?", "How did the clue expose the liar?")}
              className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-violet-400 focus:outline-none"
            />
          </div>

          {creatorMessage && (
            <p className="text-xs font-semibold text-violet-300">{creatorMessage}</p>
          )}

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setTab("play")}
              className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-neutral-300 hover:bg-white/10 cursor-pointer"
            >
              {t("Ləğv et", "Cancel")}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-violet-400 transition cursor-pointer"
            >
              {t("Yadda saxla və Oyna", "Save & Play")}
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-6">
          {/* Case Selector Strip */}
          <div className="flex flex-wrap items-center gap-2">
            {cases.map((c) => {
              const active = c.id === currentCase.id;
              return (
                <div key={c.id} className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startCase(c.id)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? "border-violet-400 bg-violet-500/20 text-white"
                        : "border-white/10 bg-white/[0.03] text-neutral-400 hover:text-white"
                    }`}
                  >
                    {t(c.title.az, c.title.en)}
                    <span className="ml-2 text-[10px] opacity-70">
                      ({c.liarCount} {t("yalançı", "liar")})
                    </span>
                  </button>
                  {c.isCustom && (
                    <button
                      type="button"
                      onClick={() => deleteCustomCase(c.id)}
                      className="rounded-lg border border-white/10 p-2 text-neutral-500 hover:text-rose-400 cursor-pointer"
                      aria-label="Delete"
                    >
                      <TrashIcon className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Scene + Clues */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-[#0d1018] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white">
                    {t(currentCase.title.az, currentCase.title.en)}
                  </h2>
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                      timeLeft <= 20
                        ? "border-rose-400/50 bg-rose-500/20 text-rose-200 animate-pulse"
                        : "border-white/15 bg-white/5 text-neutral-200"
                    }`}
                  >
                    <ClockIcon className="h-3.5 w-3.5" />
                    {timeLeft}s
                  </div>
                </div>

                <SceneIllustration sceneType={currentCase.sceneType} />

                <p className="text-sm leading-relaxed text-neutral-300">
                  {t(currentCase.summary.az, currentCase.summary.en)}
                </p>

                <div className="space-y-2.5 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-violet-300">
                    {t("Dəlil Lövhəsi", "Forensic Clue Board")}
                  </h3>
                  {currentCase.clues.map((clue) => (
                    <div
                      key={clue.id}
                      className="rounded-2xl border border-white/10 bg-black/35 p-3.5"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-white">
                          {t(clue.title.az, clue.title.en)}
                        </span>
                        <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold text-violet-200">
                          {t(clue.tag.az, clue.tag.en)}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed">
                        {t(clue.detail.az, clue.detail.en)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: 6 Suspects + Interrogation + Vote */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-[#0d1018] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="text-sm font-bold text-white">
                    {t(
                      `Şübhəlilər (${currentCase.liarCount} yalançını seç)`,
                      `Suspects (Pick ${currentCase.liarCount} liar${currentCase.liarCount > 1 ? "s" : ""})`
                    )}
                  </h3>
                  <button
                    type="button"
                    onClick={() => startCase(currentCase.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-neutral-300 hover:bg-white/10 cursor-pointer"
                  >
                    <RefreshIcon className="h-3.5 w-3.5" />
                    {t("Yenidən", "Reset")}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {currentCase.suspects.map((s) => {
                    const isSelected = selectedAccused.includes(s.id);
                    const isFocused = activeSuspectId === s.id;
                    const revealLiar = submitted && s.isLiar;
                    const wrongPick = submitted && isSelected && !s.isLiar;

                    return (
                      <div
                        key={s.id}
                        onClick={() => setActiveSuspectId(s.id)}
                        className={`rounded-2xl border p-4 transition cursor-pointer ${
                          revealLiar
                            ? "border-rose-400 bg-rose-500/20"
                            : wrongPick
                            ? "border-amber-400/70 bg-amber-500/15"
                            : isSelected
                            ? "border-violet-400 bg-violet-500/15"
                            : isFocused
                            ? "border-white/30 bg-white/[0.06]"
                            : "border-white/10 bg-black/30 hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${s.avatarColor} text-xs font-extrabold text-white shadow`}
                            >
                              {s.initials}
                            </span>
                            <div>
                              <p className="text-sm font-bold text-white leading-tight">
                                {s.name}
                              </p>
                              <p className="text-[11px] text-neutral-400">
                                {t(s.role.az, s.role.en)}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            disabled={submitted}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleAccuse(s.id);
                            }}
                            className={`rounded-lg px-2.5 py-1 text-[10px] font-bold transition cursor-pointer ${
                              revealLiar
                                ? "bg-rose-500 text-white"
                                : isSelected
                                ? "bg-violet-500 text-white"
                                : "border border-white/15 bg-white/5 text-neutral-300 hover:bg-white/15"
                            }`}
                          >
                            {revealLiar
                              ? t("YALANÇI", "LIAR")
                              : isSelected
                              ? t("Seçildi", "Marked")
                              : t("İttiham", "Accuse")}
                          </button>
                        </div>

                        <p className="text-xs leading-relaxed text-neutral-300">
                          “{t(s.statement.az, s.statement.en)}”
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Interrogation drawer */}
                {activeSuspect && (
                  <div className="mt-4 rounded-2xl border border-violet-400/30 bg-violet-500/10 p-4 animate-pop-in">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold text-violet-200">
                        {t("Sual-cavab: ", "Interrogate: ")}
                        {activeSuspect.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => askQuestion(activeSuspect.id, "time")}
                          className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/20 cursor-pointer"
                        >
                          {t("Saat / Yer?", "Time & Spot?")}
                        </button>
                        <button
                          type="button"
                          onClick={() => askQuestion(activeSuspect.id, "detail")}
                          className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/20 cursor-pointer"
                        >
                          {t("Əşya / Detal?", "Gear & Detail?")}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-neutral-200">
                      {(askedQuestions[activeSuspect.id] ?? []).length === 0 ? (
                        <p className="text-neutral-400 italic">
                          {t(
                            "Ziddiyyət tutmaq üçün yuxarıdakı suallardan birinə toxunun.",
                            "Click a question above to probe for contradictions."
                          )}
                        </p>
                      ) : (
                        <>
                          {askedQuestions[activeSuspect.id]?.includes("time") && (
                            <p className="rounded-lg bg-black/30 px-3 py-2">
                              <strong className="text-violet-300">
                                {t("Zaman:", "Time:")}
                              </strong>{" "}
                              {t(activeSuspect.questionTime.az, activeSuspect.questionTime.en)}
                            </p>
                          )}
                          {askedQuestions[activeSuspect.id]?.includes("detail") && (
                            <p className="rounded-lg bg-black/30 px-3 py-2">
                              <strong className="text-cyan-300">
                                {t("Detal:", "Detail:")}
                              </strong>{" "}
                              {t(activeSuspect.questionDetail.az, activeSuspect.questionDetail.en)}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Vote Action / Verdict */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <p className="text-xs text-neutral-400">
                    {t("Seçilib:", "Selected:")}{" "}
                    <span className="font-bold text-white">
                      {selectedAccused.length} / {currentCase.liarCount}
                    </span>
                  </p>

                  {!submitted ? (
                    <button
                      type="button"
                      disabled={selectedAccused.length !== currentCase.liarCount}
                      onClick={submitVote}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-rose-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:opacity-95 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <CheckIcon className="h-4 w-4" />
                      {t("Qərarı Təsdiqlə", "Lock Accusation")}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const idx = cases.findIndex((c) => c.id === currentCase.id);
                        const next = cases[(idx + 1) % cases.length];
                        startCase(next.id);
                      }}
                      className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-neutral-950 hover:bg-neutral-200 cursor-pointer"
                    >
                      {t("Növbəti Ssenari", "Next Case")}
                    </button>
                  )}
                </div>

                {submitted && (
                  <div
                    className={`mt-4 rounded-2xl border p-4 animate-pop-in ${
                      isWin
                        ? "border-emerald-400/50 bg-emerald-500/15"
                        : "border-rose-400/50 bg-rose-500/15"
                    }`}
                  >
                    <p
                      className={`text-base font-extrabold ${
                        isWin ? "text-emerald-300" : "text-rose-300"
                      }`}
                    >
                      {isWin
                        ? t(
                            `Möhtəşəm! Yalançını tutdun (+${100 + timeLeft * 2} xal)`,
                            `Busted! You caught the liar (+${100 + timeLeft * 2} pts)`
                          )
                        : t(
                            "Yalançı yayındı! İzahata bax:",
                            "The liar slipped away! Here's why:"
                          )}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-200">
                      {t(
                        currentCase.solutionExplanation.az,
                        currentCase.solutionExplanation.en
                      )}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
