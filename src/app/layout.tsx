import type { Metadata } from "next";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "PlayForge — RIFTBREAK 3D, MindClash, BeatForge & Build & Break",
  description:
    "Four fast, creative, competitive web game arenas in one platform: 3D hero shooter, social deduction, rhythm dueling, and 2-minute physics building.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az">
      <body className="min-h-screen bg-[#07080d] text-[#f4f6fb] antialiased selection:bg-cyan-500/30 selection:text-white">
        <I18nProvider>
          <div className="relative min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1">{children}</div>
          </div>
        </I18nProvider>
      </body>
    </html>
  );
}
