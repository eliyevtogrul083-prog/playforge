"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { GlobeIcon, SparkLogoIcon } from "@/components/Icons";

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useI18n();

  const navItems = [
    { href: "/", label: t("Ana Səhifə", "Hub"), accent: "text-white" },
    { href: "/riftbreak", label: "RIFTBREAK 3D", accent: "text-rose-300" },
    { href: "/mindclash", label: "MindClash", accent: "text-violet-300" },
    { href: "/beatforge", label: "BeatForge", accent: "text-cyan-300" },
    { href: "/build-break", label: "Build & Break", accent: "text-amber-300" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07080d]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-cyan-400 to-amber-400 text-neutral-950 shadow-lg shadow-violet-500/20 transition group-hover:scale-105">
            <SparkLogoIcon className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-white">
              Play<span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">Forge</span>
            </span>
            <span className="hidden sm:block text-[10px] font-medium uppercase tracking-widest text-neutral-500">
              {t("4-ü 1-də Oyun Arenası", "4-in-1 Viral Arena")}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-white/12 text-white shadow-sm"
                    : "text-neutral-400 hover:bg-white/[0.06] hover:text-neutral-100"
                }`}
              >
                <span className={active ? item.accent : ""}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t("Dili dəyiş", "Switch language")}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-neutral-200 transition hover:border-white/30 hover:bg-white/10 cursor-pointer"
          >
            <GlobeIcon className="h-3.5 w-3.5 text-cyan-300" />
            <span className={lang === "az" ? "text-white" : "text-neutral-500"}>AZ</span>
            <span className="text-neutral-600">/</span>
            <span className={lang === "en" ? "text-white" : "text-neutral-500"}>EN</span>
          </button>
        </div>
      </div>

      {/* Mobile horizontal game bar */}
      <div className="flex md:hidden items-center gap-1.5 overflow-x-auto border-t border-white/5 px-4 py-2">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                active
                  ? "bg-white/15 text-white"
                  : "bg-white/[0.03] text-neutral-400 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
