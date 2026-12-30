"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { getHero, HEROES, HeroId } from "@/lib/riftbreak-data";
import { RiftbreakEngine, RiftHudState } from "@/components/RiftbreakEngine";
import {
  ArrowLeftIcon,
  CrosshairIcon,
  PlayIcon,
  RefreshIcon,
  TrophyIcon,
  VolumeIcon,
} from "@/components/Icons";

const INITIAL_HUD: RiftHudState = {
  hp: 120,
  maxHp: 120,
  shield: 50,
  maxShield: 50,
  ammo: 27,
  magSize: 27,
  reloading: false,
  kills: 0,
  deaths: 0,
  headshots: 0,
  score: 0,
  streak: 0,
  qCd: 0,
  qMax: 9,
  eCd: 0,
  eMax: 12,
  xCd: 0,
  xMax: 28,
  pointerLocked: false,
  riftActive: false,
  riftTimer: 30,
  activeBuff: "",
  hitFlash: 0,
  damageFlash: 0,
  killFeed: [],
  radarBlips: [],
};

export default function RiftbreakPage() {
  const { t } = useI18n();
  const [phase, setPhase] = useState<"select" | "playing">("select");
  const [heroId, setHeroId] = useState<HeroId>("kronos");
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [hud, setHud] = useState<RiftHudState>(INITIAL_HUD);
  const [restartNonce, setRestartNonce] = useState<number>(0);

  const selectedHero = getHero(heroId);

  const startMatch = (id: HeroId) => {
    setHeroId(id);
    setRestartNonce((n) => n + 1);
    setPhase("playing");
  };

  if (phase === "playing") {
    return (
      <main className="relative h-[calc(100vh-65px)] w-full overflow-hidden bg-[#070d1e]">
        <RiftbreakEngine
          heroId={heroId}
          soundOn={soundOn}
          onHudUpdate={setHud}
          restartNonce={restartNonce}
        />

        {/* Red damage vignette */}
        {hud.damageFlash > 0.05 && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle, transparent 48%, rgba(244,63,94,${hud.damageFlash * 0.55}) 100%)`,
            }}
          />
        )}

        {/* Rift low-gravity border glow */}
        {hud.riftActive && (
          <div className="pointer-events-none absolute inset-0 ring-4 ring-inset ring-fuchsia-500/45 shadow-[inset_0_0_90px_rgba(168,85,247,0.3)]" />
        )}

        {/* Top Bar: Rift Timer + Score + Controls */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4">
          {/* Mini Radar */}
          <div className="relative h-24 w-24 rounded-2xl border border-white/15 bg-black/55 backdrop-blur-md overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-14 w-14 rounded-full border border-white/10" />
            </div>
            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]" />
            {hud.radarBlips.map((b, i) => {
              const px = Math.max(8, Math.min(92, 50 + b.x * 42));
              const pz = Math.max(8, Math.min(92, 50 + b.z * 42));
              return (
                <span
                  key={i}
                  className={`absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                    b.scanned ? "bg-amber-300 shadow-[0_0_8px_#fbbf24]" : "bg-rose-500"
                  }`}
                  style={{ left: `${px}%`, top: `${pz}%` }}
                />
              );
            })}
            <span className="absolute bottom-1 left-2 text-[9px] font-bold tracking-widest text-neutral-400">
              RADAR
            </span>
          </div>

          {/* Center Rift Wave Pill */}
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={`rounded-full border px-4 py-1.5 text-xs font-extrabold tracking-wider backdrop-blur-md ${
                hud.riftActive
                  ? "border-fuchsia-400 bg-fuchsia-500/30 text-fuchsia-100 animate-pulse"
                  : "border-white/15 bg-black/55 text-cyan-200"
              }`}
            >
              {hud.riftActive
                ? t(`RIFT AKTİV • AŞAĞI QRAVİTASİYA (${hud.riftTimer}s)`, `RIFT ACTIVE • LOW GRAVITY (${hud.riftTimer}s)`)
                : t(`Növbəti Rift: ${hud.riftTimer}s`, `Next Rift: ${hud.riftTimer}s`)}
            </div>
            {hud.activeBuff && (
              <span className="rounded-full bg-white/10 px-3 py-0.5 text-[10px] font-bold tracking-widest text-amber-200 backdrop-blur-sm">
                {hud.activeBuff}
              </span>
            )}
          </div>

          {/* Right Kill Feed + Score */}
          <div className="flex flex-col items-end gap-2">
            <div className="pointer-events-auto flex items-center gap-2 rounded-xl border border-white/15 bg-black/55 px-3 py-1.5 text-xs font-bold backdrop-blur-md">
              <TrophyIcon className="h-3.5 w-3.5 text-amber-300" />
              <span className="text-white">{hud.score}</span>
              <span className="text-neutral-500">|</span>
              <span className="text-emerald-300">{hud.kills} K</span>
              <span className="text-rose-300">{hud.deaths} D</span>
              <span className="text-amber-300">{hud.headshots} HS</span>
            </div>

            <div className="flex flex-col items-end gap-1">
              {hud.killFeed.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-lg border px-2.5 py-1 text-[10px] font-bold backdrop-blur-md ${
                    item.headshot
                      ? "border-amber-400/50 bg-amber-500/20 text-amber-200"
                      : "border-white/10 bg-black/50 text-neutral-200"
                  }`}
                >
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Crosshair + Hitmarker */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative flex items-center justify-center">
            <div className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]" />
            <div className="absolute -top-3 h-2 w-0.5 bg-white/80" />
            <div className="absolute -bottom-3 h-2 w-0.5 bg-white/80" />
            <div className="absolute -left-3 h-0.5 w-2 bg-white/80" />
            <div className="absolute -right-3 h-0.5 w-2 bg-white/80" />
            {hud.hitFlash > 0 && (
              <div
                className={`absolute h-7 w-7 rotate-45 border-2 ${
                  hud.hitFlash === 2 ? "border-amber-300 scale-125" : "border-white"
                } opacity-95`}
              />
            )}
          </div>
        </div>

        {/* Bottom HUD: Health/Shield + Abilities + Ammo */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-4 sm:p-5">
          {/* HP / Shield */}
          <div className="w-56 rounded-2xl border border-white/15 bg-black/60 p-3.5 backdrop-blur-md">
            <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
              <span className={selectedHero.accentClass}>{selectedHero.name}</span>
              <span className="text-cyan-300">
                {hud.shield} {t("QALXAN", "SHIELD")}
              </span>
            </div>
            <div className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all duration-100"
                style={{ width: `${(hud.shield / Math.max(1, hud.maxShield)) * 100}%` }}
              />
            </div>
            <div className="flex items-baseline justify-between mb-1">
              <span className="text-2xl font-black text-white leading-none">{hud.hp}</span>
              <span className="text-[11px] text-neutral-400">/ {hud.maxHp} HP</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full transition-all duration-100 ${
                  hud.hp < hud.maxHp * 0.35 ? "bg-rose-500" : "bg-emerald-400"
                }`}
                style={{ width: `${(hud.hp / Math.max(1, hud.maxHp)) * 100}%` }}
              />
            </div>
          </div>

          {/* Abilities Q / E / X */}
          <div className="flex items-center gap-2.5">
            {(
              [
                { spec: selectedHero.abilities.q, cd: hud.qCd, max: hud.qMax },
                { spec: selectedHero.abilities.e, cd: hud.eCd, max: hud.eMax },
                { spec: selectedHero.abilities.x, cd: hud.xCd, max: hud.xMax },
              ] as const
            ).map(({ spec, cd }) => {
              const ready = cd <= 0.05;
              return (
                <div
                  key={spec.key}
                  className={`relative flex w-24 flex-col items-center rounded-2xl border p-2.5 backdrop-blur-md ${
                    ready
                      ? `${selectedHero.borderClass} bg-black/65 shadow-lg`
                      : "border-white/10 bg-black/55 opacity-70"
                  }`}
                >
                  <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-black text-white">
                    {spec.key}
                  </span>
                  <span className="mt-1 text-[10px] font-bold text-neutral-100 truncate max-w-full">
                    {t(spec.name.az, spec.name.en)}
                  </span>
                  <span
                    className={`mt-0.5 text-[10px] font-extrabold ${
                      ready ? selectedHero.accentClass : "text-neutral-400"
                    }`}
                  >
                    {ready ? t("HAZIR", "READY") : `${Math.ceil(cd)}s`}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Ammo Counter */}
          <div className="min-w-[140px] rounded-2xl border border-white/15 bg-black/60 p-3.5 text-right backdrop-blur-md">
            <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
              {t(selectedHero.weapon.name.az, selectedHero.weapon.name.en)}
            </p>
            <p className="text-3xl font-black text-white leading-tight">
              {hud.reloading ? (
                <span className="text-lg text-amber-300">{t("DOLDURULUR...", "RELOAD...")}</span>
              ) : (
                <>
                  {hud.ammo}
                  <span className="text-base font-semibold text-neutral-500"> / {hud.magSize}</span>
                </>
              )}
            </p>
            <p className="text-[10px] text-neutral-500">R • {t("Doldur", "Reload")}</p>
          </div>
        </div>

        {/* Click-to-Lock / Pause Overlay */}
        {!hud.pointerLocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#060913]/65 backdrop-blur-[3px] z-20 p-6 text-center">
            <div className="max-w-md rounded-3xl border border-white/15 bg-[#0c1120]/95 p-7 shadow-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-cyan-200">
                <CrosshairIcon className="h-4 w-4" />
                RIFTBREAK • {selectedHero.name}
              </div>
              <h2 className="text-2xl font-extrabold text-white">
                {t("Döyüşə Qoşulmaq Üçün Ekrana Kliklə", "Click Arena to Aim & Fire")}
              </h2>
              <p className="text-xs leading-relaxed text-neutral-400">
                <strong className="text-neutral-200">WASD</strong> {t("Hərəkət", "Move")} •{" "}
                <strong className="text-neutral-200">Mouse</strong> {t("Nişan", "Aim")} •{" "}
                <strong className="text-neutral-200">Space</strong> {t("Tullan", "Jump")} •{" "}
                <strong className="text-neutral-200">Shift</strong> {t("Sürət", "Sprint")} •{" "}
                <strong className="text-neutral-200">Q / E / X</strong> {t("Bacarıqlar", "Abilities")} •{" "}
                <strong className="text-neutral-200">ESC</strong> {t("Fasilə", "Pause")}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setPhase("select")}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-neutral-200 hover:bg-white/10 cursor-pointer"
                >
                  {t("Karakteri Dəyiş", "Change Hero")}
                </button>
                <button
                  type="button"
                  onClick={() => setSoundOn((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-bold text-neutral-200 hover:bg-white/10 cursor-pointer"
                >
                  <VolumeIcon className="h-4 w-4" />
                  {soundOn ? "ON" : "OFF"}
                </button>
                <button
                  type="button"
                  onClick={() => setRestartNonce((n) => n + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-bold text-neutral-200 hover:bg-white/10 cursor-pointer"
                >
                  <RefreshIcon className="h-4 w-4" />
                  {t("Yenilə", "Reset")}
                </button>
              </div>
              <p className="text-[11px] text-neutral-500">
                {t(
                  "Arxa fondakı arenaya klikləyərək mouse kilidini aktivləşdirin.",
                  "Click anywhere on the 3D arena behind this box to lock your cursor."
                )}
              </p>
            </div>
          </div>
        )}
      </main>
    );
  }

  return (
    <main className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-300 hover:bg-white/10 hover:text-white transition"
          >
            <ArrowLeftIcon />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <CrosshairIcon className="h-5 w-5 text-rose-400" />
              <h1 className="text-3xl font-black tracking-tight text-white">
                RIFTBREAK
              </h1>
              <span className="rounded-full border border-rose-400/35 bg-rose-500/15 px-3 py-0.5 text-[11px] font-bold text-rose-200">
                3D Hero Shooter • WebGL
              </span>
            </div>
            <p className="text-sm text-neutral-400 mt-1">
              {t(
                "5 unikal qəhrəman, xüsusi 3D silahlar, dəyişən Rift arenası və işlək Q / E / X bacarıqları.",
                "5 unique heroes, custom 3D weapons, shifting Rift arena, and full Q / E / X abilities."
              )}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => startMatch(heroId)}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 via-purple-500 to-cyan-400 px-7 py-3.5 text-sm font-black text-white shadow-xl shadow-purple-500/25 transition hover:scale-[1.02] cursor-pointer"
        >
          <PlayIcon className="h-4 w-4" />
          {t(`${selectedHero.name} ilə Döyüşə Gir`, `Deploy as ${selectedHero.name}`)}
        </button>
      </div>

      {/* Hero Selection Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5 mb-8">
        {HEROES.map((hero) => {
          const active = hero.id === heroId;
          return (
            <button
              key={hero.id}
              type="button"
              onClick={() => setHeroId(hero.id)}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border p-5 text-left transition duration-200 cursor-pointer ${
                active
                  ? `${hero.borderClass} bg-[#111525] shadow-xl -translate-y-1`
                  : "border-white/10 bg-[#0d1018]/90 hover:border-white/25 hover:-translate-y-0.5"
              }`}
            >
              <div
                className={`pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full bg-gradient-to-br ${hero.bgGradient} blur-2xl`}
              />
              <div className="relative flex items-center justify-between mb-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-2xl text-base font-black text-neutral-950 shadow-lg"
                  style={{ backgroundColor: hero.accent }}
                >
                  {hero.name.slice(0, 2)}
                </span>
                {active && (
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {t("SEÇİLDİ", "ACTIVE")}
                  </span>
                )}
              </div>

              <h2 className="relative text-xl font-black text-white">{hero.name}</h2>
              <p className={`relative text-[11px] font-bold ${hero.accentClass}`}>
                {t(hero.role.az, hero.role.en)}
              </p>
              <p className="relative mt-2 text-xs text-neutral-400 leading-relaxed flex-1">
                {t(hero.tagline.az, hero.tagline.en)}
              </p>

              {/* Stat bars */}
              <div className="relative mt-4 space-y-1.5 text-[10px]">
                {[
                  { label: t("Hücum", "ATK"), val: hero.stats.attack },
                  { label: t("Müdafiə", "DEF"), val: hero.stats.defense },
                  { label: t("Sürət", "MOB"), val: hero.stats.mobility },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-2">
                    <span className="w-10 text-neutral-500 font-semibold">{s.label}</span>
                    <div className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${s.val}%`, backgroundColor: hero.accent }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Hero Deep-Dive Panel */}
      <div className="rounded-3xl border border-white/10 bg-[#0d1018] p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-4 space-y-3">
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-extrabold text-neutral-950"
              style={{ backgroundColor: selectedHero.accent }}
            >
              {t(selectedHero.role.az, selectedHero.role.en)}
            </span>
            <h3 className="text-3xl font-black text-white">{selectedHero.name}</h3>
            <p className="text-sm text-neutral-300 leading-relaxed">
              {t(selectedHero.tagline.az, selectedHero.tagline.en)}
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs text-neutral-300">
              <span className="rounded-xl border border-white/10 bg-black/40 px-3 py-1.5 font-semibold">
                HP: <strong className="text-white">{selectedHero.maxHp}</strong>
              </span>
              <span className="rounded-xl border border-white/10 bg-black/40 px-3 py-1.5 font-semibold">
                {t("Qalxan:", "Shield:")}{" "}
                <strong className="text-cyan-300">{selectedHero.maxShield}</strong>
              </span>
              <span className="rounded-xl border border-white/10 bg-black/40 px-3 py-1.5 font-semibold">
                {t("Silah:", "Weapon:")}{" "}
                <strong className="text-white">
                  {t(selectedHero.weapon.name.az, selectedHero.weapon.name.en)}
                </strong>
              </span>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[selectedHero.abilities.q, selectedHero.abilities.e, selectedHero.abilities.x].map(
              (ab) => (
                <div
                  key={ab.key}
                  className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black text-neutral-950"
                      style={{ backgroundColor: selectedHero.accent }}
                    >
                      {ab.key}
                    </span>
                    <span className="text-[11px] font-bold text-neutral-500">
                      {ab.cooldownSec}s CD
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold text-white">
                    {t(ab.name.az, ab.name.en)}
                  </h4>
                  <p className="text-xs leading-relaxed text-neutral-400">
                    {t(ab.description.az, ab.description.en)}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
