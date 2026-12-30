"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import {
  ArrowRightIcon,
  BeatIcon,
  BuildIcon,
  ClockIcon,
  CrosshairIcon,
  MindIcon,
  SparkLogoIcon,
  TrophyIcon,
  UsersIcon,
} from "@/components/Icons";

export default function HomePage() {
  const { t } = useI18n();

  const games = [
    {
      id: "mindclash",
      href: "/mindclash",
      title: "MindClash",
      badge: t("Sosial Dəlil • 90 san", "Social Deduction • 90s"),
      subtitle: t(
        "Canlı Sosial Dəlil və Aldatma Arenası",
        "Live Social Deduction & Deception Arena"
      ),
      description: t(
        "6 oyunçu eyni sirli səhnəyə baxır. Aralarındakı yalançını ifadələrdəki kiçik ziddiyyətlərlə tut və ya öz detektiv ssenarini yarat!",
        "6 players inspect the same mystery scene. Catch the liars by spotting subtle contradictions in their alibis — or build your own detective scenario!"
      ),
      features: [
        t("6 oyunçulu sirli otaq simulyasiyası", "6-player mystery room"),
        t("Səhnə + dəlil lövhəsi + səsvermə", "Clue board + voting"),
        t("Öz ssenarini yarat (UGC)", "Create custom scenarios"),
      ],
      duration: "90s",
      mode: t("1–2 Yalançı", "1–2 Liars"),
      accentBorder: "hover:border-violet-400/50",
      accentGlow: "from-violet-600/25 via-rose-500/10 to-transparent",
      iconBg: "from-violet-500 to-rose-500",
      badgeColor: "border-violet-400/30 bg-violet-500/10 text-violet-200",
      btnColor: "bg-violet-500 hover:bg-violet-400 text-white",
      icon: MindIcon,
      preview: (
        <div className="grid grid-cols-3 gap-2">
          {["A", "B", "C", "D", "E", "F"].map((letter, idx) => (
            <div
              key={letter}
              className={`flex flex-col items-center justify-center rounded-lg border p-2 text-xs font-semibold ${
                idx === 2
                  ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                  : "border-white/10 bg-black/30 text-neutral-300"
              }`}
            >
              <span className="h-5 w-5 rounded-full bg-white/10 flex items-center justify-center text-[10px] mb-1">
                {letter}
              </span>
              <span className="text-[10px] opacity-80">
                {idx === 2 ? t("Şübhəli", "Suspect") : t("Dəlil", "Alibi")}
              </span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "beatforge",
      href: "/beatforge",
      title: "BeatForge",
      badge: t("Musiqi + Ritm • 15–30 san", "Music + Rhythm • 15–30s"),
      subtitle: t(
        "Musiqi, Reaksiya və Xəritə Yaradıcılığı",
        "Rhythm Duels & Beat-Map Creator"
      ),
      description: t(
        "Canlı 4-xətli ritm duelində rəqibi keç! Web Audio beat generatoru ilə dərhal oyna və öz çətin beat xəritəni qurub test et.",
        "Beat your rival in a live 4-lane rhythm duel! Play instantly with built-in synthesized beats and build your own custom beat-map."
      ),
      features: [
        t("1v1 canlı bot rəqib dueli", "1v1 live rival duel"),
        t("D/F/J/K + toxunma dəstəyi", "D/F/J/K + touch support"),
        t("İnteraktiv Beat-Map redaktoru", "Interactive beat-map editor"),
      ],
      duration: "15s",
      mode: t("1v1 Duel", "1v1 Duel"),
      accentBorder: "hover:border-cyan-400/50",
      accentGlow: "from-cyan-500/25 via-fuchsia-500/10 to-transparent",
      iconBg: "from-cyan-400 to-fuchsia-500",
      badgeColor: "border-cyan-400/30 bg-cyan-500/10 text-cyan-200",
      btnColor: "bg-cyan-400 hover:bg-cyan-300 text-neutral-950",
      icon: BeatIcon,
      preview: (
        <div className="flex items-end justify-between gap-2 h-20 rounded-lg border border-white/10 bg-black/40 p-3">
          {[35, 72, 48, 95, 60, 84, 42, 68].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-cyan-500 via-sky-300 to-fuchsia-400 transition-all"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      ),
    },
    {
      id: "build-break",
      href: "/build-break",
      title: "Build & Break",
      badge: t("Fizika Arena • 2 dəq", "Physics Arena • 2 min"),
      subtitle: t(
        "2 Dəqiqəlik İcad və Dağıtma Platforması",
        "2-Minute Physics Invention & Destruction"
      ),
      description: t(
        "60 saniyədə 10 hissə ilə qala, körpü və ya qalxan qur. Sonrakı 60 saniyədə gülə ataraq rəqib qurğusunu dağıt və ya nüvəni qoru!",
        "Use 10 parts in 60 seconds to build a tower, bridge, or shield. Then launch wrecking balls for 60 seconds to smash structures apart!"
      ),
      features: [
        t("10 hissə limiti ilə taktiki inşaat", "10-part tactical building"),
        t("Taxta, Daş, Polad, Yay, TNT", "Wood, Stone, Steel, Spring, TNT"),
        t("Canlı 2D fizika + dağılma %", "Live 2D physics + damage %"),
      ],
      duration: "120s",
      mode: t("Fizika Sandbox", "Physics Sandbox"),
      accentBorder: "hover:border-amber-400/50",
      accentGlow: "from-amber-500/25 via-orange-500/10 to-transparent",
      iconBg: "from-amber-400 to-orange-500",
      badgeColor: "border-amber-400/30 bg-amber-500/10 text-amber-200",
      btnColor: "bg-amber-400 hover:bg-amber-300 text-neutral-950",
      icon: BuildIcon,
      preview: (
        <div className="relative h-20 rounded-lg border border-white/10 bg-black/40 overflow-hidden flex items-end justify-center gap-1 pb-2">
          <div className="h-12 w-4 rounded-sm bg-amber-600/80 border border-amber-300/40" />
          <div className="flex flex-col items-center gap-1">
            <div className="h-3 w-16 rounded-sm bg-stone-400/80 border border-stone-200/30" />
            <div className="flex gap-1 items-end">
              <div className="h-8 w-5 rounded-sm bg-stone-500/80" />
              <div className="h-5 w-5 rounded-full bg-cyan-400/90 shadow-lg shadow-cyan-400/50" />
              <div className="h-8 w-5 rounded-sm bg-red-500/90 border border-orange-300/50" />
            </div>
          </div>
          <div className="h-12 w-4 rounded-sm bg-amber-600/80 border border-amber-300/40" />
        </div>
      ),
    },
  ];

  return (
    <main className="relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="bg-grid-pattern absolute inset-0 opacity-60" />
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute top-1/3 right-1/6 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-80 w-[36rem] rounded-full bg-amber-500/10 blur-[120px]" />
      </div>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-12 sm:px-6 sm:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-neutral-200 backdrop-blur-sm">
            <SparkLogoIcon className="h-3.5 w-3.5 text-cyan-300" />
            {t(
              "4 viral oyun konsepti • 3D FPS + Sosial + Ritm + Fizika",
              "4 viral game concepts • 3D FPS + Social + Rhythm + Physics"
            )}
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.08]">
            {t("Oyna. Yarat. ", "Play. Forge. ")}
            <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
              {t("Trendə Çıx.", "Go Viral.")}
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-neutral-400 sm:text-lg">
            {t(
              "PlayForge — sürətli, yaradıcı və kənardan izləməsi həyəcanlı oyunların arenasıdır. Bahalı cihaz lazım deyil: deduksiya qur, ritm xəritəsi yarat və ya 2 dəqiqəlik fizika döyüşünə gir.",
              "PlayForge is the arena for fast, creative, shareable web games. No expensive hardware needed: crack social mysteries, forge rhythm maps, or clash in 2-minute physics battles."
            )}
          </p>

          {/* Compact stats strip */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm">
            <div className="flex items-center gap-2 text-neutral-200">
              <ClockIcon className="h-4 w-4 text-cyan-300" />
              <span>{t("15–120 san raundlar", "15–120s rounds")}</span>
            </div>
            <div className="h-4 w-px bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2 text-neutral-200">
              <UsersIcon className="h-4 w-4 text-violet-300" />
              <span>{t("İstifadəçi yaradıcılığı (UGC)", "User-Generated Content")}</span>
            </div>
            <div className="h-4 w-px bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2 text-neutral-200">
              <TrophyIcon className="h-4 w-4 text-amber-300" />
              <span>{t("Clip & paylaşma dostu", "Built for clips & sharing")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured 3D Flagship Banner: RIFTBREAK */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <div className="group relative overflow-hidden rounded-3xl border border-rose-400/35 bg-gradient-to-br from-[#190a24] via-[#0e1428] to-[#081b29] p-6 sm:p-10 shadow-2xl shadow-purple-950/30">
          <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-rose-500/20 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-cyan-500/15 blur-[90px]" />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 px-3 py-1 text-xs font-extrabold text-rose-200">
                  <CrosshairIcon className="h-3.5 w-3.5" />
                  {t("YENİ • 3D FPS HERO SHOOTER", "NEW • 3D FPS HERO SHOOTER")}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                  Three.js WebGL
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                RIFT<span className="bg-gradient-to-r from-rose-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">BREAK</span>
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
                {t(
                  "Yüksək qrafikalı 3D sci-fi arena! 5 unikal qəhrəman (VEX, KRONOS, TITAN, VOLT, LYRA), hər birinin öz 3D silahı və işlək Q / E / X bacarıqları, dəyişən Rift qravitasiya dalğaları və headshot sistemi.",
                  "High-craft 3D sci-fi arena! 5 unique heroes (VEX, KRONOS, TITAN, VOLT, LYRA), custom 3D weapons, working Q / E / X abilities, dynamic Rift low-gravity shifts, and 2x headshot crits."
                )}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {["VEX", "KRONOS", "TITAN", "VOLT", "LYRA"].map((name, i) => {
                  const colors = [
                    "bg-purple-500/20 text-purple-200 border-purple-400/30",
                    "bg-cyan-500/20 text-cyan-200 border-cyan-400/30",
                    "bg-amber-500/20 text-amber-200 border-amber-400/30",
                    "bg-emerald-500/20 text-emerald-200 border-emerald-400/30",
                    "bg-rose-500/20 text-rose-200 border-rose-400/30",
                  ];
                  return (
                    <span
                      key={name}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-extrabold ${colors[i]}`}
                    >
                      {name}
                    </span>
                  );
                })}
              </div>

              <div className="pt-2">
                <Link
                  href="/riftbreak"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 via-purple-500 to-cyan-400 px-7 py-3.5 text-sm font-black text-white shadow-xl transition hover:scale-[1.02]"
                >
                  {t("3D Arenaya Gir", "Play 3D Arena")}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl border border-white/10 bg-black/45 p-4">
                <p className="text-neutral-400">{t("Qəhrəmanlar", "Heroes")}</p>
                <p className="mt-1 text-2xl font-black text-white">5</p>
                <p className="mt-0.5 text-[11px] text-cyan-300">
                  {t("Hər birinin 3 özəl gücü", "3 abilities each")}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/45 p-4">
                <p className="text-neutral-400">{t("Silah Modelləri", "3D Weapons")}</p>
                <p className="mt-1 text-2xl font-black text-white">5</p>
                <p className="mt-0.5 text-[11px] text-rose-300">
                  Pistol, Pulse, Shotgun, SMG, Railgun
                </p>
              </div>
              <div className="col-span-2 rounded-2xl border border-white/10 bg-black/45 p-4">
                <p className="text-neutral-400">{t("Arena Hadisəsi", "Arena Event")}</p>
                <p className="mt-1 text-sm font-extrabold text-fuchsia-300">
                  {t("Rift Dalğası • Aşağı Qravitasiya & Dəyişən Divarlar", "Rift Wave • Low Gravity & Shifting Monoliths")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Game Arena Cards */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {games.map((game) => {
            const Icon = game.icon;
            return (
              <div
                key={game.id}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d1018]/90 p-6 transition duration-300 hover:-translate-y-1 ${game.accentBorder}`}
              >
                {/* Glow layer */}
                <div
                  className={`pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br ${game.accentGlow} blur-2xl opacity-70 transition group-hover:opacity-100`}
                />

                <div className="relative flex items-start justify-between gap-3 mb-5">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${game.iconBg} text-neutral-950 shadow-lg`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${game.badgeColor}`}
                  >
                    {game.badge}
                  </span>
                </div>

                <div className="relative mb-5">{game.preview}</div>

                <div className="relative flex-1 flex flex-col">
                  <h2 className="text-2xl font-bold tracking-tight text-white">
                    {game.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-neutral-400">
                    {game.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                    {game.description}
                  </p>

                  <ul className="mt-5 space-y-2 text-xs text-neutral-400">
                    {game.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="text-xs text-neutral-400">
                      <span className="font-semibold text-neutral-200">{game.duration}</span>
                      {" • "}
                      <span>{game.mode}</span>
                    </div>

                    <Link
                      href={game.href}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold transition shadow-lg ${game.btnColor}`}
                    >
                      {t("Oyna", "Play")}
                      <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why PlayForge / Roadmap Section */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-violet-300">
                01 • {t("Müşahidə və Psixologiya", "Mind & Bluff")}
              </span>
              <h3 className="mt-2 text-lg font-bold text-white">
                {t("Öz detektiv ssenarilərini yüklə", "Community Detective Cases")}
              </h3>
              <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed">
                {t(
                  "MindClash-da yalnız oyunçu deyilsən — ssenari müəllifisən. Ziddiyyətləri sən gizlət, dostların tapsın.",
                  "In MindClash you aren't just a player — you're the writer. Hide contradictions and watch others crack your case."
                )}
              </p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                02 • {t("Ritm və Edit", "Beat & Sync")}
              </span>
              <h3 className="mt-2 text-lg font-bold text-white">
                {t("Öz beat xəritəni qur və yarış", "Forge Custom Beat Maps")}
              </h3>
              <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed">
                {t(
                  "BeatForge redaktorunda saniyələr içində notları düz, rəqib botla 1v1 yarış və skorunu qoruyub saxla.",
                  "Place notes on the BeatForge grid in seconds, race the rival bot 1v1, and chase 100% perfect combos."
                )}
              </p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                03 • {t("Təmiz Fizika", "Pure Physics")}
              </span>
              <h3 className="mt-2 text-lg font-bold text-white">
                {t("Qur, sonra partlat", "Build It, Then Smash It")}
              </h3>
              <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed">
                {t(
                  "10 hissə ilə güclü müdafiə qur, TNT partlayışlarından qaç və ya top gülələri ilə hər şeyi yerlə bir et.",
                  "Protect the core with 10 smart parts, dodge TNT chain reactions, or demolish preset forts with cannon shots."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-neutral-500">
        PlayForge MVP • Next.js 16 + Vercel •{" "}
        <a href="/api/health" className="text-neutral-400 underline hover:text-white">
          API Status
        </a>
      </footer>
    </main>
  );
}
