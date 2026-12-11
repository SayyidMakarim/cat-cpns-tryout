import { SKD_META, SKD_QUESTIONS } from "../data/skd";
import { shuffle } from "./engine";

export const SKD_TARGETS = { TWK: 30, TIU: 35, TKP: 45 };
export const SKD_TOTAL = 110;

export const SKD_MODE_OPTIONS = [
  { id: "FULL", label: "SKD Lengkap", hint: "TWK + TIU + TKP" },
  { id: "TWK", label: "TWK", hint: "Wawasan Kebangsaan" },
  { id: "TIU", label: "TIU", hint: "Intelegensia Umum" },
  { id: "TKP", label: "TKP", hint: "Karakteristik Pribadi" },
];

export const SKD_SIZE_OPTIONS = [
  { id: "quick", label: "Singkat", hint: "±30%", ratio: 0.3 },
  { id: "medium", label: "Sedang", hint: "±60%", ratio: 0.6 },
  { id: "full", label: "Lengkap", hint: "100%", ratio: 1 },
];

export function pickEven(list, count) {
  if (count >= list.length) return [...list];
  const out = [];
  const step = list.length / count;
  for (let i = 0; i < count; i += 1) out.push(list[Math.floor(i * step)]);
  return out;
}

export function getSkdPlan(mode = "FULL", size = "full") {
  const preset = SKD_SIZE_OPTIONS.find((s) => s.id === size) || SKD_SIZE_OPTIONS[2];
  const sectionKeys = mode === "FULL" ? Object.keys(SKD_TARGETS) : [mode];
  const counts = {};
  for (const key of sectionKeys) {
    const target = SKD_TARGETS[key];
    counts[key] = preset.ratio === 1 ? target : Math.max(3, Math.round(target * preset.ratio));
  }
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const durationMinutes = Math.max(5, Math.round((SKD_META.durationMinutes * total) / SKD_TOTAL));
  return { mode, size, ratio: preset.ratio, counts, total, durationMinutes };
}

export function buildSkdPack(mode = "FULL", size = "full", options = {}) {
  const plan = getSkdPlan(mode, size);
  const sections = [];
  const questions = [];

  for (const key of Object.keys(plan.counts)) {
    const meta = SKD_META.sections.find((s) => s.key === key);
    const count = plan.counts[key];
    const pool = SKD_QUESTIONS.filter((q) => q.section === key);
    let picked = pickEven(pool, count);
    if (options.shuffle) picked = shuffle(picked);

    sections.push({
      key: meta.key,
      name: meta.name,
      pass: Math.max(1, Math.round((meta.pass * count) / SKD_TARGETS[key])),
    });
    questions.push(...picked);
  }

  const full = mode === "FULL" && size === "full";
  const label = mode === "FULL" ? "SKD Lengkap" : mode;

  return {
    kind: "SKD",
    id: `skd-${mode}-${size}-${Date.now()}`,
    name: full ? SKD_META.name : `Latihan ${label} — ${plan.total} soal`,
    durationMinutes: plan.durationMinutes,
    sections,
    questions,
    passInfo: sections.map((s) => `${s.key} >= ${s.pass}`).join(" · "),
    partial: !full,
    plan,
  };
}
