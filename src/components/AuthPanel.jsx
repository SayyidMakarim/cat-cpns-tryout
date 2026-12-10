import { useState } from "react";
import { login, recoverPassword, register } from "../lib/auth";

const TABS = [
  { id: "login", label: "Masuk" },
  { id: "register", label: "Daftar" },
  { id: "recover", label: "Lupa password" },
];

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100";

export default function AuthPanel({ onClose, onAuthenticated, initialTab = "login" }) {
  const [tab, setTab] = useState(initialTab);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [recoveryCode, setRecoveryCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [issuedRecovery, setIssuedRecovery] = useState("");
  const [copied, setCopied] = useState(false);

  function switchTab(next) {
    setTab(next);
    setError("");
    setPassword("");
    setConfirm("");
    setNewPassword("");
    setCopied(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;
    setError("");

    const chosenPassword = tab === "recover" ? newPassword : password;
    if (chosenPassword.length < 8) {
      setError("Password minimal 8 karakter.");
      return;
    }
    if (tab !== "login" && chosenPassword !== confirm) {
      setError("Konfirmasi password tidak sama.");
      return;
    }

    setBusy(true);
    try {
      if (tab === "login") {
        const data = await login(username, password);
        onAuthenticated(data?.user || { username });
      } else if (tab === "register") {
        const data = await register(username, password);
        setIssuedRecovery(data?.recoveryCode || "");
      } else {
        await recoverPassword(username, recoveryCode, newPassword);
        setError("");
        setTab("login");
        setPassword("");
        setConfirm("");
        setNewPassword("");
        setRecoveryCode("");
        setError("Password berhasil direset. Silakan masuk dengan password baru.");
      }
    } catch (err) {
      setError(err.message || "Terjadi kesalahan.");
    } finally {
      setBusy(false);
    }
  }

  async function copyRecovery() {
    try {
      await navigator.clipboard.writeText(issuedRecovery);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (issuedRecovery) {
    return (
      <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 sm:items-center">
        <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
          <h2 className="text-xl font-bold text-slate-900">Simpan kode pemulihan</h2>
          <p className="mt-2 text-sm text-slate-600">
            Akun <b>{username}</b> berhasil dibuat. Kode ini satu-satunya cara mereset password jika
            kamu lupa. Tidak bisa ditampilkan lagi.
          </p>
          <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-3 text-center font-mono text-lg font-bold tracking-widest text-amber-900 selection:all">
            {issuedRecovery}
          </div>
          <button
            onClick={copyRecovery}
            className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            {copied ? "Tersalin" : "Salin kode"}
          </button>
          <button
            onClick={() => onAuthenticated({ username })}
            className="mt-3 w-full rounded-lg bg-sky-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-sky-800"
          >
            Saya sudah menyimpan kodenya
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 sm:items-center">
      <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-bold text-slate-900">
            {tab === "login" ? "Masuk ke akun" : tab === "register" ? "Buat akun" : "Reset password"}
          </h2>
          <button onClick={onClose} className="rounded p-1 text-slate-500 hover:bg-slate-100" aria-label="Tutup">
            ✕
          </button>
        </div>

        <div className="flex gap-1 border-b border-slate-200 px-3 pt-3">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => switchTab(t.id)}
              className={`rounded-t px-3 py-2 text-sm font-semibold ${
                tab === t.id ? "bg-sky-50 text-sky-800" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5">
          <Field label="Username">
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              placeholder="contoh: sayyid_01"
              className={inputClass}
            />
          </Field>

          {tab === "recover" ? (
            <>
              <Field label="Kode pemulihan">
                <input
                  value={recoveryCode}
                  onChange={(e) => setRecoveryCode(e.target.value.toUpperCase())}
                  placeholder="ABCD-EFGH-JKLM"
                  className={`${inputClass} font-mono tracking-wider`}
                />
              </Field>
              <Field label="Password baru">
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  className={inputClass}
                />
              </Field>
              <Field label="Ulangi password baru">
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  autoComplete="new-password"
                  className={inputClass}
                />
              </Field>
            </>
          ) : (
            <>
              <Field label="Password">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={tab === "login" ? "current-password" : "new-password"}
                  className={inputClass}
                />
              </Field>
              {tab === "register" && (
                <Field label="Ulangi password">
                  <input
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    autoComplete="new-password"
                    className={inputClass}
                  />
                </Field>
              )}
            </>
          )}

          {error && (
            <p
              className={`rounded border p-2 text-xs ${
                error.startsWith("Password berhasil")
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-rose-200 bg-rose-50 text-rose-700"
              }`}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-lg bg-sky-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 disabled:opacity-50"
          >
            {busy
              ? "Memproses..."
              : tab === "login"
                ? "Masuk"
                : tab === "register"
                  ? "Daftar"
                  : "Reset password"}
          </button>

          <p className="text-center text-xs text-slate-500">
            {tab === "login"
              ? "Belum punya akun? Pilih tab Daftar."
              : tab === "register"
                ? "Tanpa email. Cukup username dan password."
                : "Masukkan kode pemulihan yang kamu simpan saat mendaftar."}
          </p>
        </form>
      </div>
    </div>
  );
}
