import { useEffect, useMemo, useRef, useState } from "react";
import { SKD_META, SKD_QUESTIONS } from "./data/skd";
import { SKB_PACKS } from "./data/skb";
import { calcSkdScore, calcSkbScore, clearState, formatTime, loadHistory, loadState, saveHistory, saveState } from "./lib/engine";
import {
  attachCloudPlayer,
  clearSavedSyncCode,
  createCloudPlayer,
  deleteCloudHistory,
  detectCloud,
  getCloudHistory,
  getSavedSyncCode,
  saveCloudEntry,
  saveSyncCode,
} from "./lib/cloud";
import { deleteAccountHistory, getAccountHistory, getMe, logout, saveAccountEntry } from "./lib/auth";
import { SKD_MODE_OPTIONS, SKD_SIZE_OPTIONS, SKD_TARGETS, buildSkdPack, getSkdPlan } from "./lib/skdPack";
import AuthPanel from "./components/AuthPanel";

const MODES = {
  HOME: "home",
  EXAM: "exam",
  RESULT: "result",
  HISTORY: "history",
};

function pickPack(mode, packId, skdMode = "FULL", skdSize = "full", shuffleOrder = false) {
  if (mode === "SKD") {
    return buildSkdPack(skdMode, skdSize, { shuffle: shuffleOrder });
  }
  const p = SKB_PACKS.find((x) => x.id === packId) || SKB_PACKS[0];
  return {
    kind: "SKB",
    id: p.id,
    name: p.name,
    bidang: p.bidang,
    durationMinutes: p.durationMinutes,
    sections: [{ key: "SKB", name: `SKB - ${p.bidang}`, pass: p.pass }],
    questions: p.questions,
    passPercent: p.pass,
    passInfo: `Nilai minimal ${p.pass}%`,
    description: p.description,
  };
}

function Badge({ children, tone = "slate" }) {
  const tones = {
    slate: "bg-slate-100 text-slate-700",
    green: "bg-emerald-100 text-emerald-700",
    red: "bg-rose-100 text-rose-700",
    amber: "bg-amber-100 text-amber-800",
    blue: "bg-sky-100 text-sky-700",
  };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone] || tones.slate}`}>{children}</span>;
}

function IntroScreen({ name, setName, onStart }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a1322] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-sky-500/30 blur-3xl" />
        <div className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col px-5 py-8">
        <header className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-500/20 font-black text-sky-300 ring-1 ring-sky-400/40">CAT</div>
          <div>
            <div className="font-bold leading-tight">Simulasi CAT CPNS</div>
            <div className="text-xs text-slate-400">SKD + SKB • latihan mandiri</div>
          </div>
        </header>

        <main className="flex flex-1 items-center py-10">
          <div className="grid w-full gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-200 ring-1 ring-white/15">
                Gratis • tanpa pendaftaran
              </span>
              <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
                Latihan SKD &amp; SKB
                <span className="block text-sky-400">ala CAT BKN.</span>
              </h1>
              <p className="mt-4 max-w-md text-sm text-slate-300 sm:text-base">
                Timer hitung mundur, navigasi nomor soal, tandai ragu-ragu, penilaian otomatis, dan pembahasan jawaban.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-slate-200">
                <span className="rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15">110 soal SKD</span>
                <span className="rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15">100 menit</span>
                <span className="rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15">SKD + SKB</span>
              </div>
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); onStart(); }}
              className="rounded-2xl bg-white p-6 text-slate-800 shadow-2xl shadow-sky-950/40 sm:p-7"
            >
              <h2 className="text-xl font-bold text-slate-900">Mulai latihan</h2>
              <p className="mt-1 text-sm text-slate-600">Tulis nama kamu dulu, biar hasil tryout gampang dikenali.</p>

              <label htmlFor="intro-name" className="mt-5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Nama kamu <span className="font-normal normal-case text-slate-400">(opsional)</span>
              </label>
              <input
                id="intro-name"
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
                placeholder="Contoh: Budi"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />

              <button type="submit" className="mt-4 w-full rounded-lg bg-sky-700 px-5 py-3 font-semibold text-white hover:bg-sky-800">
                Mulai Latihan
              </button>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Nama disimpan di perangkat ini dan dipakai untuk menandai hasil serta riwayat tryout. Soal latihan disusun sesuai kisi-kisi, bukan reproduksi soal ujian BKN.
              </p>
            </form>
          </div>
        </main>

        <footer className="text-xs text-slate-500">
          © 2026 Simulasi CAT CPNS • Bukan aplikasi resmi BKN
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  const [mode, setMode] = useState(MODES.HOME);
  const [examKind, setExamKind] = useState("SKD"); // SKD | SKB
  const [skbPackId, setSkbPackId] = useState(SKB_PACKS[0].id);
  const [skdMode, setSkdMode] = useState("FULL"); // FULL | TWK | TIU | TKP
  const [skdSize, setSkdSize] = useState("full"); // quick | medium | full
  const [shuffleOrder, setShuffleOrder] = useState(false);
  const [pack, setPack] = useState(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(loadHistory());
  const [cloudReady, setCloudReady] = useState(false);
  const [cloudChecked, setCloudChecked] = useState(false);
  const [syncCode, setSyncCode] = useState("");
  const [syncInput, setSyncInput] = useState("");
  const [syncBusy, setSyncBusy] = useState(false);
  const [syncError, setSyncError] = useState("");
  const [syncNotice, setSyncNotice] = useState("");
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState("login");
  const [playerName, setPlayerName] = useState(() => {
    try {
      return localStorage.getItem("cat_player_name") || "";
    } catch {
      return "";
    }
  });
  const [resumeState, setResumeState] = useState(null);
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return localStorage.getItem("cat_intro_done") !== "1";
    } catch {
      return true;
    }
  });
  const tickRef = useRef(null);
  const syncBusyRef = useRef(false);

  // Selalu buka di beranda. Tryout yang belum selesai ditawarkan lewat tombol "Lanjutkan".
  useEffect(() => {
    const s = loadState();
    if (s && s.mode === MODES.EXAM && s.pack) setResumeState(s);
  }, []);

  // Simpan nama peserta di perangkat.
  useEffect(() => {
    try {
      const nama = playerName.trim();
      if (nama) localStorage.setItem("cat_player_name", nama);
      else localStorage.removeItem("cat_player_name");
    } catch {
      /* localStorage bisa diblokir */
    }
  }, [playerName]);

  // Deteksi Cloudflare D1, cek sesi login, lalu pulihkan kode sinkronisasi tersimpan.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const available = await detectCloud();
      if (cancelled) return;
      setCloudReady(available);
      setCloudChecked(true);
      if (!available) return;

      const me = await getMe().catch(() => null);
      if (cancelled) return;
      if (me) {
        setUser(me);
        const entries = await getAccountHistory().catch(() => null);
        if (cancelled) return;
        setHistory(entries && entries.length ? entries : loadHistory());
        return;
      }

      const saved = getSavedSyncCode();
      if (!saved) return;

      try {
        await attachCloudPlayer(saved);
        const entries = await getCloudHistory(saved);
        if (cancelled) return;
        setSyncCode(saved);
        setHistory(entries);
      } catch {
        clearSavedSyncCode();
        if (!cancelled) setHistory(loadHistory());
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // timer
  useEffect(() => {
    if (mode !== MODES.EXAM) return;
    tickRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(tickRef.current);
          // auto submit
          setTimeout(() => handleSubmit(true), 0);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(tickRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  // persist
  useEffect(() => {
    if (mode === MODES.EXAM && pack) {
      saveState({ mode, pack, idx, answers, marked, timeLeft });
    }
  }, [mode, pack, idx, answers, marked, timeLeft]);

  const current = pack?.questions[idx];
  const total = pack?.questions.length || 0;

  const answeredCount = useMemo(() => Object.keys(answers).filter((k) => answers[k]).length, [answers]);
  const skdPlan = useMemo(() => getSkdPlan(skdMode, skdSize), [skdMode, skdSize]);
  const skdPreviewPass = useMemo(
    () =>
      Object.entries(skdPlan.counts)
        .map(([key, count]) => {
          const meta = SKD_META.sections.find((s) => s.key === key);
          const pass = Math.max(1, Math.round((meta.pass * count) / SKD_TARGETS[key]));
          return `${key} ${pass}`;
        })
        .join(" · "),
    [skdPlan]
  );

  function startExam(kind = examKind) {
    const p = pickPack(kind, skbPackId, skdMode, skdSize, shuffleOrder);
    clearState();
    setResumeState(null);
    setPack(p);
    setIdx(0);
    setAnswers({});
    setMarked({});
    setTimeLeft(p.durationMinutes * 60);
    setResult(null);
    setMode(MODES.EXAM);
  }

  function continueExam() {
    if (!resumeState?.pack) return;
    const s = resumeState;
    setPack(s.pack);
    setIdx(s.idx || 0);
    setAnswers(s.answers || {});
    setMarked(s.marked || {});
    setTimeLeft(s.timeLeft ?? s.pack.durationMinutes * 60);
    setExamKind(s.pack.kind);
    setResult(null);
    setResumeState(null);
    setMode(MODES.EXAM);
  }

  function discardResume() {
    clearState();
    setResumeState(null);
  }

  function enterApp() {
    try {
      localStorage.setItem("cat_intro_done", "1");
    } catch {
      /* localStorage bisa diblokir */
    }
    setShowIntro(false);
    setMode(MODES.HOME);
    window.scrollTo(0, 0);
  }

  function selectOption(qid, key) {
    setAnswers((a) => ({ ...a, [qid]: key }));
  }
  function toggleMark(qid) {
    setMarked((m) => ({ ...m, [qid]: !m[qid] }));
  }
  function jump(i) {
    if (i >= 0 && i < total) setIdx(i);
  }

  async function ensureCloudPlayer() {
    if (syncCode) return syncCode;
    if (!cloudReady || syncBusyRef.current) return "";
    syncBusyRef.current = true;
    try {
      const data = await createCloudPlayer();
      saveSyncCode(data.code);
      setSyncCode(data.code);
      // Unggah riwayat lokal yang sudah ada ke cloud.
      const local = loadHistory();
      for (const e of [...local].reverse()) {
        try {
          await saveCloudEntry(data.code, e);
        } catch {
          /* lewati entri yang gagal */
        }
      }
      return data.code;
    } catch (err) {
      setSyncError(`Sinkronisasi otomatis gagal: ${err.message}`);
      return "";
    } finally {
      syncBusyRef.current = false;
    }
  }

  async function handleSubmit(auto = false) {
    if (!pack) return;
    if (!auto) {
      const unanswered = total - answeredCount;
      const ok = window.confirm(`Kumpulkan jawaban sekarang?${unanswered > 0 ? `\nMasih ada ${unanswered} soal belum dijawab.` : ""}`);
      if (!ok) return;
    }
    clearInterval(tickRef.current);
    let res;
    if (pack.kind === "SKD") {
      res = calcSkdScore(pack.questions, answers, pack.sections);
    } else {
      res = calcSkbScore(pack.questions, answers, pack.passPercent ?? 60);
    }
    const entry = {
      id: `${Date.now()}`,
      date: new Date().toISOString(),
      kind: pack.kind,
      name: pack.name,
      playerName: playerName.trim(),
      durationMinutes: pack.durationMinutes,
      usedSeconds: pack.durationMinutes * 60 - timeLeft,
      result: res,
      totalQuestions: pack.questions.length,
    };
    saveHistory(entry);
    setResult(entry);
    clearState();
    setResumeState(null);
    setMode(MODES.RESULT);

    if (user) {
      try {
        await saveAccountEntry(entry);
        const entries = await getAccountHistory();
        setHistory(entries);
        setSyncError("");
        setSyncNotice("Tryout tersimpan ke akun.");
      } catch (err) {
        setSyncError(`Gagal menyimpan ke akun: ${err.message}`);
        setHistory(loadHistory());
      }
    } else if (syncCode) {
      try {
        await saveCloudEntry(syncCode, entry);
        const entries = await getCloudHistory(syncCode);
        setHistory(entries);
        setSyncError("");
      } catch (err) {
        setSyncError(`Gagal sinkron: ${err.message}`);
        setHistory(loadHistory());
      }
    } else {
      const code = await ensureCloudPlayer();
      if (code) {
        try {
          await saveCloudEntry(code, entry);
          const entries = await getCloudHistory(code);
          setHistory(entries);
          setSyncError("");
        } catch (err) {
          setSyncError(`Gagal sinkron: ${err.message}`);
          setHistory(loadHistory());
        }
      } else {
        setHistory(loadHistory());
      }
    }
  }

  function resetAll() {
    clearState();
    setResumeState(null);
    setPack(null);
    setAnswers({});
    setMarked({});
    setIdx(0);
    setResult(null);
    setMode(MODES.HOME);
  }

  async function startCloudSync() {
    setSyncBusy(true);
    setSyncError("");
    setSyncNotice("");
    try {
      const data = await createCloudPlayer();
      const code = data.code;
      saveSyncCode(code);
      setSyncCode(code);

      // Unggah riwayat lokal yang sudah ada ke cloud.
      const local = loadHistory();
      for (const entry of [...local].reverse()) {
        try {
          await saveCloudEntry(code, entry);
        } catch {
          /* lewati entri yang gagal */
        }
      }

      const entries = await getCloudHistory(code);
      setHistory(entries);
      setSyncNotice("Kode dibuat. Simpan kode ini untuk membuka riwayat di perangkat lain.");
    } catch (err) {
      setSyncError(err.message || "Gagal membuat kode sinkronisasi.");
    } finally {
      setSyncBusy(false);
    }
  }

  async function connectCloudSync() {
    const raw = syncInput.trim();
    if (!raw) {
      setSyncError("Masukkan kode sinkronisasi terlebih dahulu.");
      return;
    }
    setSyncBusy(true);
    setSyncError("");
    setSyncNotice("");
    try {
      const data = await attachCloudPlayer(raw);
      saveSyncCode(data.code);
      setSyncCode(data.code);
      setSyncInput("");
      const entries = await getCloudHistory(data.code);
      setHistory(entries);
      setSyncNotice("Terhubung ke riwayat cloud.");
    } catch (err) {
      setSyncError(err.message || "Kode tidak bisa dihubungkan.");
    } finally {
      setSyncBusy(false);
    }
  }

  function disconnectCloud() {
    clearSavedSyncCode();
    setSyncCode("");
    setSyncInput("");
    setSyncError("");
    setSyncNotice("");
    setHistory(loadHistory());
  }

  async function copySyncCode() {
    try {
      await navigator.clipboard.writeText(syncCode);
      setSyncNotice("Kode disalin ke clipboard.");
      setSyncError("");
    } catch {
      setSyncError("Gagal menyalin otomatis. Salin kode secara manual.");
    }
  }

  async function handleAuthenticated(nextUser) {
    setAuthOpen(false);
    setUser(nextUser);
    setSyncError("");
    setSyncNotice("");

    // Gabungkan riwayat kode sinkronisasi lama, dan riwayat perangkat bila akun masih kosong.
    try {
      const existing = await getAccountHistory().catch(() => []);
      const saved = getSavedSyncCode();
      let cloudEntries = [];
      if (saved) {
        try {
          cloudEntries = await getCloudHistory(saved);
        } catch {
          cloudEntries = [];
        }
      }
      const device = existing.length === 0 ? loadHistory() : [];
      const all = [...cloudEntries].reverse().concat([...device].reverse());
      for (const item of all) {
        try {
          await saveAccountEntry(item);
        } catch {
          /* lewati entri yang gagal */
        }
      }
      if (saved) {
        clearSavedSyncCode();
        setSyncCode("");
      }
      const entries = await getAccountHistory();
      setHistory(entries.length ? entries : loadHistory());
      setSyncNotice(
        all.length > 0
          ? "Akun terhubung. Riwayat lama sudah dipindahkan ke akun ini."
          : "Akun terhubung. Tryout berikutnya otomatis tersimpan."
      );
    } catch (err) {
      setHistory(loadHistory());
      setSyncError(`Gagal memuat riwayat akun: ${err.message}`);
    }
  }

  async function handleLogout() {
    try {
      await logout();
    } catch {
      /* tetap keluar di sisi aplikasi */
    }
    setUser(null);
    setSyncCode("");
    setSyncError("");
    setSyncNotice("Kamu sudah keluar. Riwayat perangkat tetap tersimpan.");
    setHistory(loadHistory());
  }

  async function clearHistory() {
    if (user) {
      try {
        await deleteAccountHistory();
      } catch (err) {
        setSyncError(`Gagal menghapus riwayat akun: ${err.message}`);
        return;
      }
    } else if (syncCode) {
      try {
        await deleteCloudHistory(syncCode);
      } catch (err) {
        setSyncError(`Gagal menghapus riwayat cloud: ${err.message}`);
        return;
      }
    }
    localStorage.removeItem("cat_history");
    setHistory([]);
    setSyncNotice("Riwayat dihapus.");
  }

  async function openHistory() {
    setMode(MODES.HISTORY);
    if (user) {
      try {
        setHistory(await getAccountHistory());
      } catch {
        setHistory(loadHistory());
      }
    } else {
      setHistory(loadHistory());
    }
  }

  function sectionStats() {
    if (!pack) return [];
    const map = {};
    for (const s of pack.sections) map[s.key] = { key: s.key, name: s.name, total: 0, answered: 0 };
    for (const q of pack.questions) {
      if (!map[q.section]) map[q.section] = { key: q.section, name: q.section, total: 0, answered: 0 };
      map[q.section].total++;
      if (answers[q.id]) map[q.section].answered++;
    }
    return Object.values(map);
  }

  if (showIntro) {
    return <IntroScreen name={playerName} setName={setPlayerName} onStart={enterApp} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="bg-[#0f3f66] text-white shadow">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/15 grid place-items-center font-bold">CAT</div>
            <div>
              <div className="text-lg font-bold leading-tight">Simulasi CAT CPNS</div>
              <div className="text-xs text-sky-100">
                SKD + SKB • {SKD_QUESTIONS.length} soal SKD • {SKD_META.durationMinutes} menit
              </div>
            </div>
          </div>
          <nav className="flex flex-wrap gap-2 text-sm">
            <button onClick={() => setMode(MODES.HOME)} className={`px-3 py-1.5 rounded ${mode===MODES.HOME? 'bg-white text-[#0f3f66]':'bg-white/10 hover:bg-white/20'}`}>Beranda</button>
            <button onClick={openHistory} className={`px-3 py-1.5 rounded ${mode===MODES.HISTORY? 'bg-white text-[#0f3f66]':'bg-white/10 hover:bg-white/20'}`}>Riwayat</button>
            {cloudReady && (user ? (
              <span className="flex items-center gap-2 rounded bg-white/10 px-3 py-1.5">
                <span className="max-w-[140px] truncate font-semibold">{user.username}</span>
                <button onClick={handleLogout} className="text-xs underline decoration-white/50 hover:decoration-white">Keluar</button>
              </span>
            ) : (
              <button onClick={() => { setAuthTab("login"); setAuthOpen(true); }} className="px-3 py-1.5 rounded bg-sky-500 hover:bg-sky-400 font-semibold">Masuk</button>
            ))}
            {mode===MODES.EXAM && <button onClick={() => handleSubmit(false)} className="px-3 py-1.5 rounded bg-emerald-500 hover:bg-emerald-600 text-white font-semibold">Kumpulkan</button>}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {mode === MODES.HOME && (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              {resumeState && (
                <section className="rounded-xl border border-amber-300 bg-amber-50 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-bold text-amber-900">Ada tryout yang belum selesai</h2>
                      <p className="mt-1 text-sm text-amber-800">
                        {resumeState.pack.name} · soal {(resumeState.idx || 0) + 1}/{resumeState.pack.questions.length} · sisa waktu {formatTime(resumeState.timeLeft ?? 0)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={continueExam} className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700">Lanjutkan</button>
                      <button onClick={discardResume} className="rounded-lg border border-amber-300 bg-white px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100">Mulai baru</button>
                    </div>
                  </div>
                </section>
              )}

              <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                {playerName.trim() && (
                  <div className="mb-1 text-sm font-semibold text-sky-700">Halo, {playerName.trim()}! Siap latihan?</div>
                )}
                <h1 className="text-2xl font-bold text-slate-900">Tryout Simulasi CAT CPNS</h1>
                <p className="mt-2 text-slate-600">Latihan SKD (TWK, TIU, TKP) dan SKB dengan tampilan ala CAT: timer, navigasi nomor soal, penandaan ragu-ragu, dan penilaian otomatis.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge tone="blue">SKD + SKB</Badge>
                  <Badge tone="green">Penilaian otomatis</Badge>
                  <Badge tone="amber">Timer & navigasi soal</Badge>
                  <Badge tone="slate">{SKD_QUESTIONS.length} soal SKD • {SKD_META.durationMinutes} menit</Badge>
                </div>
              </section>

              <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h2 className="text-lg font-bold mb-4">Mulai Simulasi</h2>
                <div className="mb-4">
                  <label htmlFor="player-name" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Nama peserta (opsional)</label>
                  <input
                    id="player-name"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    maxLength={40}
                    placeholder="Contoh: Budi"
                    className="mt-1 w-full max-w-sm rounded border border-slate-300 px-3 py-2 text-sm"
                  />
                  <p className="mt-1 text-xs text-slate-500">Nama dipakai untuk menandai hasil dan riwayat tryout kamu.</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className={`rounded-lg border p-4 ${examKind==='SKD'?'border-sky-500 ring-2 ring-sky-100':'border-slate-200'}`}>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="radio" name="kind" checked={examKind==='SKD'} onChange={()=>setExamKind('SKD')} className="mt-1"/>
                      <div>
                        <div className="font-semibold">SKD (Seleksi Kompetensi Dasar)</div>
                        <div className="text-sm text-slate-600 mt-1">TWK, TIU, dan TKP. Bisa dikerjakan lengkap atau per bagian.</div>
                        <div className="text-xs text-slate-500 mt-1">Komposisi resmi 110 soal / 100 menit (30 TWK · 35 TIU · 45 TKP).</div>
                      </div>
                    </label>
                  </div>
                  <div className={`rounded-lg border p-4 ${examKind==='SKB'?'border-sky-500 ring-2 ring-sky-100':'border-slate-200'}`}>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="radio" name="kind" checked={examKind==='SKB'} onChange={()=>setExamKind('SKB')} className="mt-1"/>
                      <div className="w-full">
                        <div className="font-semibold">SKB (Seleksi Kompetensi Bidang)</div>
                        <div className="text-sm text-slate-600 mt-1">Pilih paket bidang:</div>
                        <select value={skbPackId} onChange={(e)=>setSkbPackId(e.target.value)} className="mt-2 w-full rounded border border-slate-300 px-3 py-2 text-sm">
                          {SKB_PACKS.map(p => <option key={p.id} value={p.id}>{p.name} ({p.questions.length} soal)</option>)}
                        </select>
                        <div className="text-xs text-slate-500 mt-1">Durasi & ambang batas bisa diatur per paket.</div>
                      </div>
                    </label>
                  </div>
                </div>

                {examKind === 'SKD' && (
                  <div className="mt-4 rounded-lg border border-sky-100 bg-sky-50/60 p-4">
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Pilih bagian</div>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {SKD_MODE_OPTIONS.map((opt) => {
                        const active = skdMode === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSkdMode(opt.id)}
                            className={`rounded-lg border px-3 py-2 text-left text-sm transition ${active ? 'border-sky-500 bg-white ring-2 ring-sky-100' : 'border-slate-200 bg-white/70 hover:bg-white'}`}
                          >
                            <span className="block font-semibold text-slate-800">{opt.label}</span>
                            <span className="block text-[11px] text-slate-500">{opt.hint}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Jumlah soal</div>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {SKD_SIZE_OPTIONS.map((opt) => {
                        const active = skdSize === opt.id;
                        const total = getSkdPlan(skdMode, opt.id).total;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSkdSize(opt.id)}
                            className={`rounded-lg border px-3 py-2 text-sm transition ${active ? 'border-sky-500 bg-white ring-2 ring-sky-100' : 'border-slate-200 bg-white/70 hover:bg-white'}`}
                          >
                            <span className="block font-semibold text-slate-800">{opt.label}</span>
                            <span className="block text-[11px] text-slate-500">{total} soal</span>
                          </button>
                        );
                      })}
                    </div>

                    <label className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                      <input type="checkbox" checked={shuffleOrder} onChange={(e) => setShuffleOrder(e.target.checked)} />
                      Acak urutan soal di setiap bagian
                    </label>

                    <p className="mt-3 text-xs text-slate-600">
                      <b>{skdPlan.total} soal</b> · <b>{skdPlan.durationMinutes} menit</b> · ambang batas {skdPreviewPass}
                      {skdMode === 'FULL' && skdSize === 'full' ? ' (passing grade resmi).' : ' (diskalakan sesuai jumlah soal).'}
                    </p>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-3">
                  <button onClick={()=>startExam(examKind)} className="rounded-lg bg-sky-700 px-5 py-2.5 text-white font-semibold hover:bg-sky-800">Mulai Tryout</button>
                  <button onClick={resetAll} className="rounded-lg border border-slate-300 px-5 py-2.5 text-slate-700 hover:bg-slate-50">Reset sesi</button>
                </div>
                <p className="mt-4 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded p-3">
                  SKD lengkap berisi <b>{SKD_QUESTIONS.length} soal</b> (30 TWK, 35 TIU, 45 TKP) dalam <b>{SKD_META.durationMinutes} menit</b>.
                  Mode <b>per bagian</b> dan <b>jumlah soal lebih sedikit</b> berguna untuk latihan cepat; ambang batasnya diskalakan.
                  Soal disusun sebagai latihan sesuai kisi-kisi, <b>bukan reproduksi soal ujian BKN</b>.
                </p>
              </section>
            </div>

            <div className="space-y-6">
              <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                <h3 className="font-bold mb-3">Fitur</h3>
                <ul className="text-sm text-slate-700 space-y-2 list-disc pl-5">
                  <li>Timer hitung mundur otomatis</li>
                  <li>Navigasi nomor soal + status (terjawab/ragu-ragu/belum)</li>
                  <li>Penilaian otomatis SKD (TWK/TIU/TKP) & SKB</li>
                  <li>Ringkasan hasil & review pembahasan</li>
                  <li>Riwayat lokal + sinkronisasi Cloudflare D1 (opsional)</li>
                  <li>Struktur data siap disambung API/Cloudflare D1</li>
                </ul>
              </section>

              <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold">Akun & Riwayat Cloud</h3>
                  {user && <Badge tone="green">Masuk</Badge>}
                </div>
                {!cloudChecked ? (
                  <p className="text-sm text-slate-600">Memeriksa koneksi Cloudflare...</p>
                ) : !cloudReady ? (
                  <p className="text-sm text-slate-600">
                    Cloud tidak aktif di host ini. Riwayat tetap disimpan di perangkat.
                  </p>
                ) : user ? (
                  <div className="space-y-3">
                    <p className="text-sm text-slate-600">
                      Masuk sebagai <b>{user.username}</b>. Setiap tryout langsung tersimpan ke akun, otomatis
                      di semua perangkat.
                    </p>
                    <button
                      onClick={handleLogout}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Keluar dari akun
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-sm text-slate-600">
                      Masuk agar riwayat otomatis tersimpan ke akun dan bisa dibuka dari perangkat lain.
                      Tanpa akun, riwayat tetap tersimpan di perangkat ini.
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => { setAuthTab("login"); setAuthOpen(true); }}
                        className="flex-1 rounded-lg bg-sky-700 px-3 py-2 text-sm font-semibold text-white hover:bg-sky-800"
                      >
                        Masuk
                      </button>
                      <button
                        onClick={() => { setAuthTab("register"); setAuthOpen(true); }}
                        className="flex-1 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-800 hover:bg-sky-100"
                      >
                        Daftar
                      </button>
                    </div>
                    <details className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <summary className="cursor-pointer text-xs font-semibold text-slate-600">
                        Pakai kode sinkronisasi lama
                      </summary>
                      <div className="mt-3 space-y-2">
                        {syncCode ? (
                          <>
                            <div className="break-all rounded bg-white border border-slate-200 px-3 py-2 font-mono text-sm font-bold tracking-wide text-slate-900">
                              {syncCode}
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={copySyncCode}
                                className="rounded-lg bg-sky-700 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-800"
                              >
                                Salin kode
                              </button>
                              <button
                                onClick={disconnectCloud}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-700 hover:bg-slate-50"
                              >
                                Putuskan
                              </button>
                            </div>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={startCloudSync}
                              disabled={syncBusy}
                              className="w-full rounded-lg border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-sky-800 hover:bg-sky-50 disabled:opacity-50"
                            >
                              {syncBusy ? "Memproses..." : "Buat kode sinkronisasi"}
                            </button>
                            <div className="text-center text-xs text-slate-400">atau buka di perangkat lain</div>
                            <input
                              value={syncInput}
                              onChange={(e) => setSyncInput(e.target.value.toUpperCase())}
                              placeholder="CPNS-ABCD-EFGH-JKLM"
                              className="w-full rounded border border-slate-300 px-3 py-2 font-mono text-sm uppercase"
                            />
                            <button
                              onClick={connectCloudSync}
                              disabled={syncBusy || !syncInput.trim()}
                              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                            >
                              Hubungkan kode
                            </button>
                          </>
                        )}
                      </div>
                    </details>
                  </div>
                )}
                {syncError && (
                  <p className="mt-3 rounded border border-rose-200 bg-rose-50 p-2 text-xs text-rose-700">{syncError}</p>
                )}
                {syncNotice && (
                  <p className="mt-3 rounded border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-700">{syncNotice}</p>
                )}
              </section>

              <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                <h3 className="font-bold mb-2">Deploy</h3>
                <p className="text-sm text-slate-600">Frontend React+Vite berjalan di Cloudflare Pages. Riwayat cloud memakai Cloudflare D1 melalui Pages Functions di folder functions/api.</p>
              </section>
            </div>
          </div>
        )}

        {mode === MODES.EXAM && pack && current && (
          <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
            <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-800 text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm text-slate-300">{pack.name}</div>
                  <div className="font-semibold">Soal No. {idx + 1} <span className="text-slate-300 font-normal">/ {total}</span></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`px-3 py-1.5 rounded font-mono font-bold ${timeLeft < 300 ? 'bg-rose-600' : 'bg-emerald-600'}`}>Sisa Waktu: {formatTime(timeLeft)}</div>
                </div>
              </div>

              <div className="p-5">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge tone="blue">{current.section}</Badge>
                  {marked[current.id] && <Badge tone="amber">Ragu-ragu</Badge>}
                  {answers[current.id] && <Badge tone="green">Terjawab</Badge>}
                </div>
                <div className="text-base leading-relaxed text-slate-900 whitespace-pre-wrap">{current.question}</div>

                <div className="mt-5 space-y-3">
                  {current.options.map((opt) => {
                    const selected = answers[current.id] === opt.key;
                    return (
                      <label key={opt.key} className={`flex gap-3 items-start rounded-lg border p-3 cursor-pointer transition ${selected ? 'border-sky-500 bg-sky-50' : 'border-slate-200 hover:bg-slate-50'}`}>
                        <input type="radio" name={`q-${current.id}`} checked={selected} onChange={() => selectOption(current.id, opt.key)} className="mt-1" />
                        <div>
                          <span className="font-semibold mr-2">{opt.key}.</span>
                          <span>{opt.text}</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="px-5 py-4 border-t bg-slate-50 flex flex-wrap gap-2 justify-between">
                <div className="flex gap-2">
                  <button onClick={() => jump(idx - 1)} disabled={idx===0} className="px-4 py-2 rounded border border-slate-300 bg-white disabled:opacity-50">Sebelumnya</button>
                  <button onClick={() => toggleMark(current.id)} className={`px-4 py-2 rounded border ${marked[current.id] ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-white border-slate-300'}`}>{marked[current.id] ? 'Tandai: Ragu-ragu' : 'Tandai Ragu-ragu'}</button>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setAnswers(a => { const n={...a}; delete n[current.id]; return n; }); }} className="px-4 py-2 rounded border border-slate-300 bg-white">Hapus Jawaban</button>
                  <button onClick={() => jump(idx + 1)} disabled={idx===total-1} className="px-4 py-2 rounded bg-sky-700 text-white disabled:opacity-50">Berikutnya</button>
                </div>
              </div>
            </section>

            <aside className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 h-fit sticky top-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold">Navigasi Soal</h3>
                <span className="text-xs text-slate-500">{answeredCount}/{total} terjawab</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {pack.questions.map((q, i) => {
                  const ans = !!answers[q.id];
                  const mark = !!marked[q.id];
                  const active = i === idx;
                  let cls = "bg-slate-100 text-slate-700 border-slate-200";
                  if (ans) cls = "bg-emerald-600 text-white border-emerald-600";
                  if (mark) cls = "bg-amber-400 text-slate-900 border-amber-400";
                  if (active) cls += " ring-2 ring-sky-500 ring-offset-1";
                  return (
                    <button key={q.id} onClick={() => jump(i)} className={`h-9 rounded border text-sm font-semibold ${cls}`} title={`${q.section} - ${i+1}`}>
                      {i + 1}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-emerald-600 inline-block"></span>Sudah dijawab</div>
                <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-amber-400 inline-block"></span>Ragu-ragu</div>
                <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-slate-100 border inline-block"></span>Belum dijawab</div>
              </div>
              <div className="mt-4 border-t pt-4 space-y-2">
                {sectionStats().map(s => (
                  <div key={s.key} className="flex justify-between text-sm">
                    <span className="text-slate-600">{s.key}</span>
                    <span className="font-medium">{s.answered}/{s.total}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => handleSubmit(false)} className="mt-4 w-full rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5">Kumpulkan Jawaban</button>
            </aside>
          </div>
        )}

        {mode === MODES.RESULT && result && (
          <div className="space-y-6">
            <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">Hasil Tryout</h2>
                  <p className="text-slate-600">{result.name}</p>
                  {result.playerName && <p className="mt-1 text-sm font-semibold text-sky-700">Peserta: {result.playerName}</p>}
                  <p className="text-sm text-slate-500 mt-1">Dikerjakan: {new Date(result.date).toLocaleString('id-ID')} · Durasi pakai: {formatTime(result.usedSeconds)}</p>
                </div>
                <div>
                  {result.kind === 'SKD' ? (
                    <div className={`px-4 py-2 rounded-lg font-bold ${result.result.pass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                      {result.result.pass ? 'LULUS PASSING GRADE' : 'BELUM LULUS PASSING GRADE'}
                    </div>
                  ) : (
                    <div className={`px-4 py-2 rounded-lg font-bold ${result.result.pass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                      {result.result.pass ? `LULUS (>= ${result.result.passPercent}%)` : `BELUM LULUS (< ${result.result.passPercent}%)`}
                    </div>
                  )}
                </div>
              </div>

              {pack?.partial && (
                <p className="mt-5 rounded border border-sky-200 bg-sky-50 p-3 text-xs text-sky-800">
                  Ini latihan sebagian ({pack.plan?.total} soal). Ambang batas tiap bagian sudah diskalakan dari passing grade resmi,
                  jadi hasilnya bukan simulasi SKD penuh.
                </p>
              )}

              {result.kind === 'SKD' ? (
                <div className="mt-6 grid gap-4 md:grid-cols-4">
                  {Object.entries(result.result.bySection).map(([k,v]) => (
                    <div key={k} className="rounded-lg border border-slate-200 p-4 bg-slate-50">
                      <div className="text-sm text-slate-500 font-semibold">{k}</div>
                      <div className="text-3xl font-bold mt-1">{v.score}</div>
                      <div className="text-xs text-slate-500 mt-1">Ambang batas: {v.pass}</div>
                      <div className={`mt-2 text-sm font-semibold ${v.score >= v.pass ? 'text-emerald-700' : 'text-rose-700'}`}>{v.score >= v.pass ? 'Lulus' : 'Belum'}</div>
                      <div className="text-xs text-slate-500 mt-2">B:{v.correct} S:{v.wrong} K:{v.blank}</div>
                    </div>
                  ))}
                  <div className="rounded-lg border border-sky-200 p-4 bg-sky-50">
                    <div className="text-sm text-sky-700 font-semibold">TOTAL SKD</div>
                    <div className="text-3xl font-bold mt-1 text-sky-900">{result.result.totalScore}</div>
                    <div className="text-xs text-slate-500 mt-1">Maks: {total * 5}</div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 grid gap-4 md:grid-cols-4">
                  <div className="rounded-lg border border-slate-200 p-4 bg-slate-50"><div className="text-sm text-slate-500">Skor</div><div className="text-3xl font-bold">{result.result.score}</div></div>
                  <div className="rounded-lg border border-slate-200 p-4 bg-slate-50"><div className="text-sm text-slate-500">Benar</div><div className="text-3xl font-bold text-emerald-700">{result.result.correct}</div></div>
                  <div className="rounded-lg border border-slate-200 p-4 bg-slate-50"><div className="text-sm text-slate-500">Salah</div><div className="text-3xl font-bold text-rose-700">{result.result.wrong}</div></div>
                  <div className="rounded-lg border border-slate-200 p-4 bg-slate-50"><div className="text-sm text-slate-500">Kosong</div><div className="text-3xl font-bold">{result.result.blank}</div></div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => startExam(result.kind)} className="rounded-lg bg-sky-700 px-5 py-2.5 text-white font-semibold hover:bg-sky-800">Ulangi Tryout</button>
                <button onClick={resetAll} className="rounded-lg border border-slate-300 px-5 py-2.5 hover:bg-slate-50">Kembali ke Beranda</button>
              </div>
            </section>

            <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold mb-4">Review Jawaban & Pembahasan</h3>
              <div className="space-y-4">
                {pack?.questions.map((q, i) => {
                  const user = answers[q.id];
                  const isTkp = q.section === 'TKP';
                  const correct = isTkp ? null : q.answer;
                  const ok = isTkp ? ( (q.options.find(o=>o.key===user)?.score ?? 0) >= 4 ) : user === correct;
                  return (
                    <div key={q.id} className="border border-slate-200 rounded-lg p-4">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-sm font-semibold text-slate-500">No. {i+1}</span>
                        <Badge tone="blue">{q.section}</Badge>
                        {user ? <Badge tone={ok ? 'green':'red'}>{isTkp ? `Skor ${q.options.find(o=>o.key===user)?.score ?? 0}` : (ok ? 'Benar' : 'Salah')}</Badge> : <Badge tone="amber">Kosong</Badge>}
                      </div>
                      <div className="font-medium text-slate-900 mb-2">{q.question}</div>
                      <div className="text-sm text-slate-700 space-y-1">
                        {q.options.map(o => {
                          const isUser = user === o.key;
                          const isAns = !isTkp && correct === o.key;
                          return (
                            <div key={o.key} className={`px-2 py-1 rounded ${isAns ? 'bg-emerald-50 text-emerald-800 font-semibold' : ''} ${isUser && !isAns ? 'bg-rose-50 text-rose-800' : ''}`}>
                              <span className="font-semibold mr-2">{o.key}.</span>{o.text}
                              {isAns ? <span className="ml-2 text-xs">(Kunci)</span> : ''}
                              {isUser ? <span className="ml-2 text-xs">(Jawaban kamu)</span> : ''}
                              {isTkp && typeof o.score === 'number' ? <span className="ml-2 text-xs text-slate-500">[skor {o.score}]</span> : ''}
                            </div>
                          );
                        })}
                      </div>
                      {q.explanation && <div className="mt-3 text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded p-3"><span className="font-semibold">Pembahasan: </span>{q.explanation}</div>}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {mode === MODES.HISTORY && (
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold">Riwayat Tryout</h2>
                {user ? (
                  <p className="text-xs text-slate-500 mt-1">Tersimpan di akun {user.username}</p>
                ) : syncCode ? (
                  <p className="text-xs text-slate-500 mt-1">Tersinkron dengan kode {syncCode}</p>
                ) : null}
              </div>
              <button onClick={clearHistory} className="text-sm text-rose-600 hover:underline">Hapus riwayat</button>
            </div>
            {history.length === 0 ? (
              <p className="text-slate-600">Belum ada riwayat.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700">
                      <th className="text-left p-3">Waktu</th>
                      <th className="text-left p-3">Jenis</th>
                      <th className="text-left p-3">Paket</th>
                      <th className="text-left p-3">Skor</th>
                      <th className="text-left p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map(h => (
                      <tr key={h.id} className="border-t">
                        <td className="p-3">{new Date(h.date).toLocaleString('id-ID')}</td>
                        <td className="p-3">{h.kind}</td>
                        <td className="p-3">{h.name}</td>
                        <td className="p-3 font-semibold">{h.kind==='SKD' ? h.result.totalScore : h.result.score}</td>
                        <td className="p-3">{h.result.pass ? <span className="text-emerald-700 font-semibold">Lulus</span> : <span className="text-rose-700 font-semibold">Belum</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>

      {authOpen && (
        <AuthPanel
          initialTab={authTab}
          onClose={() => setAuthOpen(false)}
          onAuthenticated={handleAuthenticated}
        />
      )}

      <footer className="py-6 text-center text-xs text-slate-500">
        © 2026 Simulasi CAT CPNS • Bukan aplikasi resmi BKN • Soal latihan sesuai kisi-kisi.
      </footer>
    </div>
  );
}
