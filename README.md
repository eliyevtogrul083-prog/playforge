# PlayForge

4 viral web oyun konseptini birləşdirən **Next.js 16 (App Router + TypeScript + Three.js + Tailwind CSS v4)** platforması (AZ / EN dil dəstəyi ilə):

0. **RIFTBREAK** (`/riftbreak`) — **3D FPS Hero Shooter (Three.js WebGL)**: 5 unikal qəhrəman (`VEX`, `KRONOS`, `TITAN`, `VOLT`, `LYRA`), fərqli 3D silah modelləri, işlək `Q / E / X` bacarıqları, dəyişən Rift qravitasiya dalğaları, headshot sistemi, mini-radar və AI rəqib botlar.
1. **MindClash** (`/mindclash`) — 6 oyunçulu sosial dəlil və aldatma arenası (90 saniyəlik raundlar, dəlil lövhəsi, sual-cavab, səsvermə və öz detektiv ssenarini yaratma).
2. **BeatForge** (`/beatforge`) — 1v1 canlı ritm dueli (Web Audio beat sintezi, D/F/J/K + toxunma, kombo/dəqiqlik sistemi və 32-addımlı Beat-Map redaktoru).
3. **Build & Break** (`/build-break`) — 2 dəqiqəlik fizika icad və dağıtma arenası (60 san tikinti / 10 hissə limiti, 60 san top atışı, TNT zəncirvari partlayışları, yay panel və nüvə hədəfi).

## Lokal işə salma

```bash
npm install
npm run dev
```

Brauzerdə açın: `http://localhost:3000`

## Fayl strukturu

- `src/lib/i18n.tsx` — AZ / EN dil sistemi (`localStorage` yaddaşlı)
- `src/components/Navbar.tsx` — əsas naviqasiya və dil dəyişdiricisi
- `src/components/Icons.tsx` — xüsusi SVG ikon dəsti
- `src/app/page.tsx` — PlayForge əsas hub səhifəsi
- `src/app/mindclash/page.tsx` & `src/lib/mindclash-data.ts` — MindClash oyunu və ssenari yaradıcısı
- `src/app/beatforge/page.tsx` & `src/lib/beatforge-data.ts` — BeatForge ritm dueli və xəritə redaktoru
- `src/app/build-break/page.tsx` — Build & Break 2D fizika arenası
- `src/app/api/health/route.ts` — API status endpointi (`/api/health`)

## Növbəti addımlar (Online Multiplayer üçün)

- **Real-time otaqlar**: PartyKit / Pusher / Supabase Realtime və ya Ably ilə 6 oyunçulu canlı MindClash və 1v1 BeatForge duelləri.
- **Verilənlər bazası**: Supabase və ya Neon Postgres ilə istifadəçi profilləri, liderlər cədvəli və paylaşılan UGC ssenariləri / beat xəritələri.
- **Audio & Clip paylaşımı**: BeatForge-a lisenziyalı musiqi / səs yükləmə və qısa paylaşım linkləri.
