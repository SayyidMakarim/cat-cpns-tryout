export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function calcSkdScore(questions, answers, sectionsMeta) {
  const bySection = {};
  for (const sec of sectionsMeta) {
    bySection[sec.key] = { correct: 0, wrong: 0, blank: 0, score: 0, total: 0, pass: sec.pass, name: sec.name };
  }
  for (const q of questions) {
    const sec = bySection[q.section];
    if (!sec) continue;
    sec.total += 1;
    const ans = answers[q.id];
    if (ans === undefined || ans === null || ans === "") {
      sec.blank += 1;
      continue;
    }
    if (q.section === "TKP") {
      const opt = q.options.find((o) => o.key === ans);
      const sc = opt?.score ?? 0;
      sec.score += sc;
      if (sc >= 4) sec.correct += 1; else sec.wrong += 1; // "baik" vs "kurang"
    } else {
      if (ans === q.answer) {
        sec.correct += 1;
        sec.score += 5;
      } else {
        sec.wrong += 1;
        sec.score += 0;
      }
    }
  }
  const totalScore = Object.values(bySection).reduce((s, v) => s + v.score, 0);
  const pass = Object.entries(bySection).every(([k, v]) => v.score >= (sectionsMeta.find((s) => s.key === k)?.pass ?? 0));
  return { bySection, totalScore, pass };
}

export function calcSkbScore(questions, answers, passPercent = 60) {
  let correct = 0;
  let wrong = 0;
  let blank = 0;
  for (const q of questions) {
    const ans = answers[q.id];
    if (!ans) { blank++; continue; }
    if (ans === q.answer) correct++; else wrong++;
  }
  const total = questions.length;
  const score = total === 0 ? 0 : Math.round((correct / total) * 100);
  return { correct, wrong, blank, total, score, pass: score >= passPercent, passPercent };
}

export function loadHistory() {
  try { return JSON.parse(localStorage.getItem("cat_history") || "[]"); } catch { return []; }
}
export function saveHistory(entry) {
  const h = loadHistory();
  h.unshift(entry);
  localStorage.setItem("cat_history", JSON.stringify(h.slice(0, 50)));
}

export const STORAGE_KEY = "cat_tryout_state_v1";
export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
export function loadState() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch { return null; }
}
export function clearState() {
  localStorage.removeItem(STORAGE_KEY);
}
