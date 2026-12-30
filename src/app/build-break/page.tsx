"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import {
  ArrowLeftIcon,
  BuildIcon,
  ClockIcon,
  PlayIcon,
  RefreshIcon,
  TrashIcon,
  TrophyIcon,
} from "@/components/Icons";

type PartType = "wood" | "stone" | "steel" | "tnt" | "spring";
type AmmoType = "normal" | "heavy" | "cluster";

interface BlockBody {
  id: number;
  type: PartType;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  destroyed: boolean;
}

interface Projectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  mass: number;
  type: AmmoType;
  bounces: number;
  life: number;
  splitDone?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

const W = 900;
const H = 460;
const GROUND_Y = 408;
const MAX_PARTS = 10;
const CANNON_X = 128;
const CANNON_Y = 342;
const BUILD_ZONE = { minX: 430, maxX: 840, minY: 110, maxY: GROUND_Y };
const CORE_POS = { x: 650, y: GROUND_Y - 22, r: 20 };

const PART_SPEC: Record<
  PartType,
  { w: number; h: number; hp: number; color: string; border: string; labelAz: string; labelEn: string }
> = {
  wood: {
    w: 96,
    h: 22,
    hp: 48,
    color: "#b45309",
    border: "#fbbf24",
    labelAz: "Taxta Tir",
    labelEn: "Wood Beam",
  },
  stone: {
    w: 44,
    h: 48,
    hp: 95,
    color: "#64748b",
    border: "#cbd5e1",
    labelAz: "Daş Blok",
    labelEn: "Stone Block",
  },
  steel: {
    w: 24,
    h: 92,
    hp: 155,
    color: "#334155",
    border: "#38bdf8",
    labelAz: "Polad Divar",
    labelEn: "Steel Wall",
  },
  tnt: {
    w: 42,
    h: 42,
    hp: 25,
    color: "#dc2626",
    border: "#fdba74",
    labelAz: "TNT Çəllək",
    labelEn: "TNT Barrel",
  },
  spring: {
    w: 64,
    h: 20,
    hp: 110,
    color: "#10b981",
    border: "#6ee7b7",
    labelAz: "Yay Panel",
    labelEn: "Spring Pad",
  },
};

const PRESETS: Record<string, { type: PartType; x: number; y: number }[]> = {
  tower: [
    { type: "stone", x: 560, y: GROUND_Y - 24 },
    { type: "stone", x: 740, y: GROUND_Y - 24 },
    { type: "steel", x: 515, y: GROUND_Y - 46 },
    { type: "wood", x: 650, y: GROUND_Y - 60 },
    { type: "stone", x: 590, y: GROUND_Y - 95 },
    { type: "stone", x: 710, y: GROUND_Y - 95 },
    { type: "wood", x: 650, y: GROUND_Y - 130 },
    { type: "tnt", x: 560, y: GROUND_Y - 150 },
    { type: "steel", x: 782, y: GROUND_Y - 46 },
    { type: "spring", x: 472, y: GROUND_Y - 12 },
  ],
  bridge: [
    { type: "steel", x: 550, y: GROUND_Y - 46 },
    { type: "steel", x: 750, y: GROUND_Y - 46 },
    { type: "wood", x: 602, y: GROUND_Y - 102 },
    { type: "wood", x: 698, y: GROUND_Y - 102 },
    { type: "stone", x: 650, y: GROUND_Y - 138 },
    { type: "tnt", x: 590, y: GROUND_Y - 138 },
    { type: "tnt", x: 710, y: GROUND_Y - 138 },
    { type: "wood", x: 650, y: GROUND_Y - 174 },
  ],
  trap: [
    { type: "spring", x: 486, y: GROUND_Y - 12 },
    { type: "steel", x: 545, y: GROUND_Y - 46 },
    { type: "tnt", x: 585, y: GROUND_Y - 22 },
    { type: "tnt", x: 715, y: GROUND_Y - 22 },
    { type: "wood", x: 650, y: GROUND_Y - 58 },
    { type: "stone", x: 585, y: GROUND_Y - 92 },
    { type: "stone", x: 715, y: GROUND_Y - 92 },
    { type: "wood", x: 650, y: GROUND_Y - 128 },
    { type: "tnt", x: 650, y: GROUND_Y - 160 },
  ],
};

let nextBlockId = 1;

function makeBlock(type: PartType, x: number, y: number): BlockBody {
  const s = PART_SPEC[type];
  return {
    id: nextBlockId++,
    type,
    x,
    y,
    w: s.w,
    h: s.h,
    vx: 0,
    vy: 0,
    hp: s.hp,
    maxHp: s.hp,
    destroyed: false,
  };
}

export default function BuildBreakPage() {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [mode, setMode] = useState<"build" | "break" | "done">("build");
  const [selectedPart, setSelectedPart] = useState<PartType>("wood");
  const [ammo, setAmmo] = useState<AmmoType>("normal");
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [partsCount, setPartsCount] = useState<number>(0);
  const [shotsLeft, setShotsLeft] = useState<number>(6);
  const [destructionPct, setDestructionPct] = useState<number>(0);
  const [coreDestroyed, setCoreDestroyed] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [statusMsg, setStatusMsg] = useState<string>("");

  // Mutable simulation refs (smooth 60fps without React re-renders)
  const blocksRef = useRef<BlockBody[]>(PRESETS.tower.map((p) => makeBlock(p.type, p.x, p.y)));
  const projectilesRef = useRef<Projectile[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const modeRef = useRef<"build" | "break" | "done">("build");
  const coreHitRef = useRef<boolean>(false);
  const shakeRef = useRef<number>(0);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const dragCurrentRef = useRef<{ x: number; y: number } | null>(null);
  const hoverPosRef = useRef<{ x: number; y: number } | null>(null);
  const initialHpRef = useRef<number>(0);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const recalcStats = useCallback(() => {
    const blocks = blocksRef.current;
    setPartsCount(blocks.length);
    if (blocks.length === 0) {
      setDestructionPct(0);
      return;
    }
    const totalMax = initialHpRef.current || blocks.reduce((acc, b) => acc + b.maxHp, 0);
    const remaining = blocks.reduce((acc, b) => acc + (b.destroyed ? 0 : Math.max(0, b.hp)), 0);
    const pct = totalMax > 0 ? Math.min(100, Math.round(((totalMax - remaining) / totalMax) * 100)) : 0;
    setDestructionPct(pct);
    const broken = blocks.filter((b) => b.destroyed).length;
    setScore(pct * 10 + broken * 80 + (coreHitRef.current ? 500 : 0));
  }, []);

  useEffect(() => {
    initialHpRef.current = blocksRef.current.reduce((acc, b) => acc + b.maxHp, 0);
    setPartsCount(blocksRef.current.length);
  }, []);

  // Countdown timer for 60s build / 60s break
  useEffect(() => {
    if (mode === "done") return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (mode === "build") {
            setMode("break");
            initialHpRef.current = blocksRef.current.reduce((acc, b) => acc + b.maxHp, 0);
            return 60;
          }
          setMode("done");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode]);

  const spawnBurst = useCallback((x: number, y: number, color: string, count = 14, power = 6) => {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = (0.4 + Math.random() * 0.9) * power;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 2,
        color,
        size: 3 + Math.random() * 4,
        life: 0,
        maxLife: 24 + Math.floor(Math.random() * 20),
      });
    }
  }, []);

  const detonateTnt = useCallback(
    (initialSource: BlockBody) => {
      const queue: BlockBody[] = [initialSource];
      const visited = new Set<number>([initialSource.id]);
      const radius = 135;

      while (queue.length > 0) {
        const source = queue.shift()!;
        shakeRef.current = 14;
        spawnBurst(source.x, source.y, "#f97316", 24, 10);
        spawnBurst(source.x, source.y, "#fde047", 12, 7);

        for (const other of blocksRef.current) {
          if (other.id === source.id || other.destroyed) continue;
          const dx = other.x - source.x;
          const dy = other.y - source.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            const factor = 1 - dist / radius;
            other.hp -= 85 * factor;
            const nx = dist > 1 ? dx / dist : 0;
            const ny = dist > 1 ? dy / dist : -1;
            other.vx += nx * 9 * factor;
            other.vy += ny * 9 * factor - 3 * factor;
            if (other.hp <= 0) {
              other.destroyed = true;
              spawnBurst(other.x, other.y, PART_SPEC[other.type].color, 10, 5);
              if (other.type === "tnt" && !visited.has(other.id)) {
                visited.add(other.id);
                queue.push(other);
              }
            }
          }
        }

        // Check core hit from blast
        const cDist = Math.hypot(CORE_POS.x - source.x, CORE_POS.y - source.y);
        if (cDist < radius * 0.78 && !coreHitRef.current) {
          coreHitRef.current = true;
          setCoreDestroyed(true);
          spawnBurst(CORE_POS.x, CORE_POS.y, "#22d3ee", 30, 9);
        }
      }
    },
    [spawnBurst]
  );

  // Main simulation + draw loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const loop = () => {
      // Update physics in break mode
      if (modeRef.current === "break" || modeRef.current === "done") {
        // Projectiles
        const newProjectiles: Projectile[] = [];
        for (const p of projectilesRef.current) {
          p.life++;
          p.vy += 0.34;
          p.x += p.vx;
          p.y += p.vy;

          // Split cluster bomb near peak descent
          if (p.type === "cluster" && !p.splitDone && p.vy > 1.5 && p.life > 18) {
            p.splitDone = true;
            spawnBurst(p.x, p.y, "#38bdf8", 12, 4);
            newProjectiles.push(
              { ...p, r: 9, mass: 1.1, vx: p.vx + 2.2, vy: p.vy - 1.5, type: "normal", splitDone: true },
              { ...p, r: 9, mass: 1.1, vx: p.vx - 2.2, vy: p.vy - 1.8, type: "normal", splitDone: true }
            );
          }

          // Ground bounce
          if (p.y + p.r >= GROUND_Y) {
            p.y = GROUND_Y - p.r;
            p.vy *= -0.45;
            p.vx *= 0.78;
            p.bounces++;
          }

          // Wall bounce
          if (p.x + p.r > W) {
            p.x = W - p.r;
            p.vx *= -0.4;
          }

          // Core direct hit
          if (!coreHitRef.current) {
            const cDist = Math.hypot(p.x - CORE_POS.x, p.y - CORE_POS.y);
            if (cDist <= p.r + CORE_POS.r) {
              coreHitRef.current = true;
              setCoreDestroyed(true);
              shakeRef.current = 12;
              spawnBurst(CORE_POS.x, CORE_POS.y, "#22d3ee", 32, 9);
              recalcStats();
            }
          }

          // Collide with blocks
          for (const b of blocksRef.current) {
            if (b.destroyed) continue;
            const halfW = b.w / 2;
            const halfH = b.h / 2;
            const closestX = Math.max(b.x - halfW, Math.min(p.x, b.x + halfW));
            const closestY = Math.max(b.y - halfH, Math.min(p.y, b.y + halfH));
            const dx = p.x - closestX;
            const dy = p.y - closestY;
            const dist = Math.hypot(dx, dy);

            if (dist < p.r) {
              if (b.type === "spring") {
                p.vy = -Math.max(12, Math.abs(p.vy) * 1.15);
                p.vx *= 1.05;
                p.y = b.y - halfH - p.r - 1;
                spawnBurst(b.x, b.y, "#34d399", 8, 4);
                shakeRef.current = 5;
                continue;
              }

              const impactSpeed = Math.hypot(p.vx, p.vy);
              const damage = impactSpeed * 5.2 * p.mass;
              b.hp -= damage;
              b.vx += p.vx * 0.25 * p.mass;
              b.vy += p.vy * 0.16 * p.mass - 1.2;

              // Reflect projectile softly
              if (Math.abs(dx) > Math.abs(dy)) {
                p.vx *= -0.45;
              } else {
                p.vy *= -0.45;
              }
              p.vx *= 0.72;
              p.vy *= 0.8;

              shakeRef.current = Math.max(shakeRef.current, Math.min(10, impactSpeed * 0.6));
              spawnBurst(closestX, closestY, PART_SPEC[b.type].border, 8, 4);

              if (b.hp <= 0) {
                b.destroyed = true;
                spawnBurst(b.x, b.y, PART_SPEC[b.type].color, 16, 6);
                if (b.type === "tnt") {
                  detonateTnt(b);
                }
              }
              recalcStats();
            }
          }

          if (p.life < 260 && p.x > -40 && p.x < W + 40 && p.bounces < 6) {
            newProjectiles.push(p);
          }
        }
        projectilesRef.current = newProjectiles;

        // Simple block gravity + settling
        for (const b of blocksRef.current) {
          if (b.destroyed) continue;
          b.vy += 0.28;
          b.x += b.vx;
          b.y += b.vy;
          b.vx *= 0.88;

          if (b.y + b.h / 2 >= GROUND_Y) {
            if (b.vy > 4.5) {
              b.hp -= b.vy * 3;
              if (b.hp <= 0) {
                b.destroyed = true;
                spawnBurst(b.x, b.y, PART_SPEC[b.type].color, 12, 5);
                if (b.type === "tnt") detonateTnt(b);
                recalcStats();
              }
            }
            b.y = GROUND_Y - b.h / 2;
            b.vy *= -0.18;
          }
          if (b.x - b.w / 2 < BUILD_ZONE.minX - 60) {
            b.x = BUILD_ZONE.minX - 60 + b.w / 2;
            b.vx *= -0.3;
          }
          if (b.x + b.w / 2 > W - 12) {
            b.x = W - 12 - b.w / 2;
            b.vx *= -0.3;
          }

          // Block-to-block vertical stacking
          for (const other of blocksRef.current) {
            if (other.id === b.id || other.destroyed) continue;
            const overlapX = b.w / 2 + other.w / 2 - Math.abs(b.x - other.x);
            const overlapY = b.h / 2 + other.h / 2 - Math.abs(b.y - other.y);
            if (overlapX > 2 && overlapY > 0 && b.y < other.y && overlapY < 24) {
              b.y -= overlapY * 0.8;
              b.vy = Math.min(0, b.vy);
              b.vx *= 0.82;
            }
          }
        }
      }

      // Update particles
      particlesRef.current = particlesRef.current.filter((pt) => {
        pt.life++;
        pt.vy += 0.22;
        pt.x += pt.vx;
        pt.y += pt.vy;
        return pt.life < pt.maxLife;
      });

      // Draw
      ctx.save();
      if (shakeRef.current > 0.2) {
        const sx = (Math.random() - 0.5) * shakeRef.current;
        const sy = (Math.random() - 0.5) * shakeRef.current;
        ctx.translate(sx, sy);
        shakeRef.current *= 0.86;
      }

      // Sky gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#0b1020");
      bg.addColorStop(1, "#141826");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle grid
      ctx.strokeStyle = "rgba(255,255,255,0.035)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 36) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, GROUND_Y);
        ctx.stroke();
      }
      for (let y = 0; y < GROUND_Y; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Build zone indicator
      if (modeRef.current === "build") {
        ctx.save();
        ctx.setLineDash([7, 7]);
        ctx.strokeStyle = "rgba(251,191,36,0.45)";
        ctx.fillStyle = "rgba(251,191,36,0.04)";
        ctx.fillRect(
          BUILD_ZONE.minX,
          BUILD_ZONE.minY,
          BUILD_ZONE.maxX - BUILD_ZONE.minX,
          BUILD_ZONE.maxY - BUILD_ZONE.minY
        );
        ctx.strokeRect(
          BUILD_ZONE.minX,
          BUILD_ZONE.minY,
          BUILD_ZONE.maxX - BUILD_ZONE.minX,
          BUILD_ZONE.maxY - BUILD_ZONE.minY
        );
        ctx.fillStyle = "rgba(253,230,138,0.65)";
        ctx.font = "bold 12px system-ui, sans-serif";
        ctx.fillText("BUILD ZONE", BUILD_ZONE.minX + 12, BUILD_ZONE.minY + 22);
        ctx.restore();
      }

      // Ground
      ctx.fillStyle = "#1f2937";
      ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(0, GROUND_Y, W, 3);

      // Cannon base on left
      ctx.fillStyle = "#334155";
      ctx.beginPath();
      ctx.arc(CANNON_X, GROUND_Y - 18, 22, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#475569";
      ctx.fillRect(CANNON_X - 24, GROUND_Y - 18, 48, 18);

      // Aiming trajectory arc
      if (modeRef.current === "break" && dragStartRef.current && dragCurrentRef.current) {
        const dx = dragStartRef.current.x - dragCurrentRef.current.x;
        const dy = dragStartRef.current.y - dragCurrentRef.current.y;
        const vx = Math.max(4, Math.min(24, dx * 0.16));
        const vy = Math.max(-22, Math.min(2, dy * 0.16));

        ctx.strokeStyle = "rgba(251,191,36,0.7)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(CANNON_X, CANNON_Y);
        ctx.lineTo(CANNON_X - vx * 4, CANNON_Y - vy * 4);
        ctx.stroke();

        // Dotted predicted path
        for (let step = 1; step <= 18; step++) {
          const tStep = step * 3;
          const px = CANNON_X + vx * tStep;
          const py = CANNON_Y + vy * tStep + 0.5 * 0.34 * tStep * tStep;
          if (py > GROUND_Y) break;
          ctx.fillStyle = `rgba(251,191,36,${0.9 - step * 0.04})`;
          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Cannon barrel orb
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.arc(CANNON_X, CANNON_Y, 10, 0, Math.PI * 2);
      ctx.fill();

      // Core Crystal
      if (!coreHitRef.current) {
        ctx.save();
        ctx.shadowColor = "#22d3ee";
        ctx.shadowBlur = 22;
        ctx.fillStyle = "#22d3ee";
        ctx.beginPath();
        ctx.arc(CORE_POS.x, CORE_POS.y, CORE_POS.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ecfeff";
        ctx.beginPath();
        ctx.arc(CORE_POS.x - 5, CORE_POS.y - 5, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.strokeStyle = "rgba(34,211,238,0.35)";
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(CORE_POS.x, CORE_POS.y, CORE_POS.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw Blocks
      for (const b of blocksRef.current) {
        if (b.destroyed) continue;
        const spec = PART_SPEC[b.type];
        const hpRatio = Math.max(0.25, b.hp / b.maxHp);
        ctx.save();
        ctx.globalAlpha = 0.55 + hpRatio * 0.45;
        ctx.fillStyle = spec.color;
        ctx.strokeStyle = spec.border;
        ctx.lineWidth = 2;
        ctx.fillRect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h);
        ctx.strokeRect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h);

        if (b.type === "tnt") {
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 11px system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("TNT", b.x, b.y);
        } else if (b.type === "spring") {
          ctx.fillStyle = "#064e3b";
          ctx.font = "bold 10px system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("▲ ▲ ▲", b.x, b.y);
        }

        // Subtle crack overlay when damaged
        if (hpRatio < 0.7) {
          ctx.strokeStyle = "rgba(0,0,0,0.65)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(b.x - b.w * 0.25, b.y - b.h * 0.3);
          ctx.lineTo(b.x + 2, b.y);
          ctx.lineTo(b.x + b.w * 0.22, b.y + b.h * 0.32);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Placement ghost preview in build mode
      if (modeRef.current === "build" && hoverPosRef.current) {
        const { x, y } = hoverPosRef.current;
        const spec = PART_SPEC[selectedPart];
        const inside =
          x >= BUILD_ZONE.minX &&
          x <= BUILD_ZONE.maxX &&
          y >= BUILD_ZONE.minY &&
          y <= BUILD_ZONE.maxY;
        if (inside) {
          ctx.save();
          ctx.globalAlpha = 0.45;
          ctx.fillStyle = spec.color;
          ctx.strokeStyle = spec.border;
          ctx.fillRect(x - spec.w / 2, y - spec.h / 2, spec.w, spec.h);
          ctx.strokeRect(x - spec.w / 2, y - spec.h / 2, spec.w, spec.h);
          ctx.restore();
        }
      }

      // Projectiles
      for (const p of projectilesRef.current) {
        ctx.save();
        ctx.fillStyle =
          p.type === "heavy" ? "#f97316" : p.type === "cluster" ? "#38bdf8" : "#f8fafc";
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Particles
      for (const pt of particlesRef.current) {
        const alpha = 1 - pt.life / pt.maxLife;
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = alpha;
        ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [detonateTnt, recalcStats, selectedPart, spawnBurst]);

  const toCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * W,
      y: ((e.clientY - rect.top) / rect.height) * H,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pos = toCanvasCoords(e);

    if (mode === "build") {
      if (blocksRef.current.length >= MAX_PARTS) {
        setStatusMsg(t("Maksimum 10 hissə istifadə olundu!", "Max 10 parts placed!"));
        return;
      }
      if (
        pos.x < BUILD_ZONE.minX ||
        pos.x > BUILD_ZONE.maxX ||
        pos.y < BUILD_ZONE.minY ||
        pos.y > BUILD_ZONE.maxY
      ) {
        setStatusMsg(
          t("Hissəni sarı tikinti zonasının içinə qoyun.", "Place parts inside the dashed build zone.")
        );
        return;
      }
      const spec = PART_SPEC[selectedPart];
      const clampedY = Math.min(pos.y, GROUND_Y - spec.h / 2);
      blocksRef.current.push(makeBlock(selectedPart, pos.x, clampedY));
      initialHpRef.current = blocksRef.current.reduce((acc, b) => acc + b.maxHp, 0);
      setStatusMsg("");
      recalcStats();
      return;
    }

    if (mode === "break") {
      if (shotsLeft <= 0) return;
      dragStartRef.current = pos;
      dragCurrentRef.current = pos;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pos = toCanvasCoords(e);
    hoverPosRef.current = pos;
    if (dragStartRef.current) {
      dragCurrentRef.current = pos;
    }
  };

  const handlePointerUp = () => {
    if (mode === "break" && dragStartRef.current && dragCurrentRef.current) {
      const dx = dragStartRef.current.x - dragCurrentRef.current.x;
      const dy = dragStartRef.current.y - dragCurrentRef.current.y;
      const mag = Math.hypot(dx, dy);

      if (mag > 14 && shotsLeft > 0) {
        const vx = Math.max(4, Math.min(24, dx * 0.16));
        const vy = Math.max(-22, Math.min(2, dy * 0.16));
        const radius = ammo === "heavy" ? 18 : ammo === "cluster" ? 13 : 13;
        const mass = ammo === "heavy" ? 2.1 : 1.25;

        projectilesRef.current.push({
          x: CANNON_X,
          y: CANNON_Y,
          vx,
          vy,
          r: radius,
          mass,
          type: ammo,
          bounces: 0,
          life: 0,
        });
        spawnBurst(CANNON_X, CANNON_Y, "#fbbf24", 10, 4);
        setShotsLeft((s) => s - 1);
      }
      dragStartRef.current = null;
      dragCurrentRef.current = null;
    }
  };

  const loadPreset = (name: keyof typeof PRESETS) => {
    blocksRef.current = PRESETS[name].map((p) => makeBlock(p.type, p.x, p.y));
    projectilesRef.current = [];
    particlesRef.current = [];
    coreHitRef.current = false;
    setCoreDestroyed(false);
    setShotsLeft(6);
    setDestructionPct(0);
    setScore(0);
    setMode("build");
    setTimeLeft(60);
    initialHpRef.current = blocksRef.current.reduce((acc, b) => acc + b.maxHp, 0);
    recalcStats();
  };

  const startBreakPhase = () => {
    if (blocksRef.current.length === 0) {
      setStatusMsg(t("Əvvəl ən azı 1 hissə qoyun və ya şablon seçin.", "Place at least 1 part or pick a preset."));
      return;
    }
    initialHpRef.current = blocksRef.current.reduce((acc, b) => acc + b.maxHp, 0);
    setShotsLeft(6);
    setMode("break");
    setTimeLeft(60);
    setStatusMsg(
      t(
        "Ekranda istənilən yerdən sola/aşağı dartıb burax — top atəşi aç!",
        "Drag back anywhere on the canvas and release to launch!"
      )
    );
  };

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
              <BuildIcon className="h-5 w-5 text-amber-400" />
              <h1 className="text-2xl font-extrabold tracking-tight text-white">
                Build & Break
              </h1>
              <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                {t("2 Dəqiqəlik Fizika", "2-Min Physics")}
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              {t(
                "60 saniyədə 10 hissə ilə qur, sonra 60 saniyədə top gülələri ilə dağıt!",
                "Build with 10 parts in 60s, then smash everything in 60s!"
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-bold text-white">
            <ClockIcon className="h-4 w-4 text-amber-300" />
            {timeLeft}s
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-bold">
            <TrophyIcon className="h-4 w-4 text-cyan-300" />
            <span className="text-white">{score}</span>
            <span className="text-neutral-500">pts</span>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-bold text-amber-300">
            {destructionPct}% {t("dağılma", "broken")}
          </div>
        </div>
      </div>

      {/* Mode Switch / Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0d1018] p-4">
        {mode === "build" ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              {(Object.keys(PART_SPEC) as PartType[]).map((type) => {
                const s = PART_SPEC[type];
                const active = selectedPart === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedPart(type)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? "border-amber-400 bg-amber-500/20 text-white"
                        : "border-white/10 bg-white/[0.03] text-neutral-300 hover:bg-white/10"
                    }`}
                  >
                    <span
                      className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm"
                      style={{ backgroundColor: s.color }}
                    />
                    {t(s.labelAz, s.labelEn)}
                  </button>
                );
              })}
              <span className="ml-2 text-xs font-bold text-neutral-400">
                {partsCount}/{MAX_PARTS}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => loadPreset("tower")}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-semibold text-neutral-300 hover:text-white cursor-pointer"
              >
                {t("Qala", "Tower")}
              </button>
              <button
                type="button"
                onClick={() => loadPreset("bridge")}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-semibold text-neutral-300 hover:text-white cursor-pointer"
              >
                {t("Körpü", "Bridge")}
              </button>
              <button
                type="button"
                onClick={() => loadPreset("trap")}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-semibold text-neutral-300 hover:text-white cursor-pointer"
              >
                {t("TNT Tələ", "TNT Trap")}
              </button>
              <button
                type="button"
                onClick={() => {
                  blocksRef.current.pop();
                  recalcStats();
                }}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] text-neutral-300 hover:text-white cursor-pointer"
              >
                {t("Geri al", "Undo")}
              </button>
              <button
                type="button"
                onClick={() => {
                  blocksRef.current = [];
                  recalcStats();
                }}
                className="rounded-lg border border-white/10 p-1.5 text-neutral-400 hover:text-rose-400 cursor-pointer"
                aria-label="Clear"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={startBreakPhase}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-neutral-950 hover:bg-amber-300 cursor-pointer"
              >
                <PlayIcon className="h-3.5 w-3.5" />
                {t("Dağıtmağa Keç!", "Start Breaking!")}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "normal", label: t("Standart Top", "Standard Ball") },
                  { id: "heavy", label: t("Ağır Qaya", "Heavy Boulder") },
                  { id: "cluster", label: t("Bölünən Bomba", "Cluster Shot") },
                ] as { id: AmmoType; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAmmo(item.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                    ammo === item.id
                      ? "border-amber-400 bg-amber-500/20 text-white"
                      : "border-white/10 bg-white/[0.03] text-neutral-300 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <span className="ml-2 text-xs font-bold text-amber-300">
                {t("Atış:", "Shots:")} {shotsLeft}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {coreDestroyed && (
                <span className="rounded-full bg-cyan-500/20 border border-cyan-400/40 px-3 py-1 text-xs font-bold text-cyan-200">
                  {t("NÜVƏ DAĞIDILDI (+500)", "CORE HIT (+500)")}
                </span>
              )}
              <button
                type="button"
                onClick={() => loadPreset("tower")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-bold text-white hover:bg-white/10 cursor-pointer"
              >
                <RefreshIcon className="h-3.5 w-3.5" />
                {t("Yeni Raund", "New Round")}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Canvas Arena */}
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0b1020] shadow-2xl">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="block w-full h-auto touch-none select-none cursor-crosshair"
        />
      </div>

      {statusMsg && (
        <p className="mt-3 text-center text-xs font-semibold text-amber-300">
          {statusMsg}
        </p>
      )}
    </main>
  );
}
