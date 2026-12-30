export interface BeatNote {
  id: string;
  lane: 0 | 1 | 2 | 3; // D, F, J, K
  step: number; // eighth-note step index (0..31+)
}

export interface BeatMap {
  id: string;
  name: string;
  bpm: number;
  steps: number; // total eighth-note steps
  difficulty: "easy" | "medium" | "hard";
  notes: BeatNote[];
  isCustom?: boolean;
}

function buildNotes(pattern: [number, 0 | 1 | 2 | 3][]): BeatNote[] {
  return pattern.map(([step, lane], idx) => ({
    id: `n-${idx}-${step}-${lane}`,
    step,
    lane,
  }));
}

export const BUILTIN_BEAT_MAPS: BeatMap[] = [
  {
    id: "neon-pulse",
    name: "Neon Pulse",
    bpm: 120,
    steps: 48,
    difficulty: "easy",
    notes: buildNotes([
      [0, 0], [2, 1], [4, 2], [6, 3],
      [8, 0], [10, 2], [12, 1], [14, 3],
      [16, 0], [16, 3], [18, 1], [20, 2], [22, 1],
      [24, 0], [26, 1], [28, 2], [28, 3], [30, 1],
      [32, 0], [34, 2], [36, 1], [38, 3],
      [40, 2], [42, 0], [44, 3], [46, 1],
    ]),
  },
  {
    id: "hyper-drift",
    name: "Hyper Drift",
    bpm: 136,
    steps: 56,
    difficulty: "medium",
    notes: buildNotes([
      [0, 0], [1, 1], [2, 2], [4, 3], [6, 2], [7, 1],
      [8, 0], [10, 3], [11, 2], [12, 1], [14, 0], [14, 3],
      [16, 1], [17, 2], [18, 3], [20, 0], [22, 2], [23, 3],
      [24, 1], [26, 0], [28, 2], [29, 1], [30, 3],
      [32, 0], [32, 2], [34, 1], [34, 3], [36, 0], [38, 2],
      [40, 3], [41, 2], [42, 1], [43, 0], [44, 2], [46, 1],
      [48, 0], [49, 1], [50, 2], [51, 3], [52, 0], [52, 3], [54, 1], [54, 2],
    ]),
  },
  {
    id: "bass-drop",
    name: "Bass Drop",
    bpm: 148,
    steps: 64,
    difficulty: "hard",
    notes: buildNotes([
      [0, 0], [1, 2], [2, 1], [3, 3], [4, 0], [4, 3], [6, 2], [7, 1],
      [8, 0], [9, 1], [10, 2], [11, 3], [12, 1], [13, 2], [14, 0], [15, 3],
      [16, 0], [16, 1], [18, 2], [18, 3], [20, 0], [21, 2], [22, 3], [23, 1],
      [24, 0], [26, 1], [27, 2], [28, 3], [29, 0], [30, 2], [31, 1],
      [32, 3], [33, 2], [34, 1], [35, 0], [36, 2], [37, 3], [38, 0], [39, 1],
      [40, 0], [40, 3], [42, 1], [42, 2], [44, 0], [45, 1], [46, 2], [47, 3],
      [48, 2], [49, 0], [50, 3], [51, 1], [52, 2], [53, 3], [54, 0], [55, 1],
      [56, 0], [56, 2], [58, 1], [58, 3], [60, 0], [60, 3], [62, 1], [62, 2],
    ]),
  },
];

export const LANE_KEYS = ["D", "F", "J", "K"] as const;
export const LANE_COLORS = [
  { bg: "bg-cyan-400", border: "border-cyan-300", glow: "shadow-cyan-400/60", text: "text-cyan-300", freq: 261.63 },
  { bg: "bg-sky-400", border: "border-sky-300", glow: "shadow-sky-400/60", text: "text-sky-300", freq: 329.63 },
  { bg: "bg-fuchsia-400", border: "border-fuchsia-300", glow: "shadow-fuchsia-400/60", text: "text-fuchsia-300", freq: 392.0 },
  { bg: "bg-amber-400", border: "border-amber-300", glow: "shadow-amber-400/60", text: "text-amber-300", freq: 523.25 },
] as const;

export function stepDurationMs(bpm: number): number {
  // Each step is an eighth note
  return (60000 / bpm) / 2;
}
