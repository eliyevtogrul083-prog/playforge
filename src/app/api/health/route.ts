import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    platform: process.env.NEXT_PUBLIC_APP_NAME || "PlayForge",
    games: [
      { id: "riftbreak", name: "RIFTBREAK 3D", route: "/riftbreak" },
      { id: "mindclash", name: "MindClash", route: "/mindclash" },
      { id: "beatforge", name: "BeatForge", route: "/beatforge" },
      { id: "build-break", name: "Build & Break", route: "/build-break" },
    ],
    timestamp: new Date().toISOString(),
  });
}
