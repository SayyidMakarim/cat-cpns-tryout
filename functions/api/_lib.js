const CODE_PREFIX = "CPNS";
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export function error(message, status = 400) {
  return json({ error: message }, status);
}

export function normalizeCode(value) {
  const compact = String(value || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  if (!compact.startsWith(CODE_PREFIX)) return "";
  const body = compact.slice(CODE_PREFIX.length);
  if (!/^[A-Z0-9]{12}$/.test(body)) return "";
  return `${CODE_PREFIX}-${body.slice(0, 4)}-${body.slice(4, 8)}-${body.slice(8, 12)}`;
}

export function generateCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  let body = "";
  for (const byte of bytes) body += CODE_ALPHABET[byte % CODE_ALPHABET.length];
  return `${CODE_PREFIX}-${body.slice(0, 4)}-${body.slice(4, 8)}-${body.slice(8, 12)}`;
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    throw new Error("Body JSON tidak valid.");
  }
}

export async function getPlayer(env, code) {
  return env.DB.prepare(
    "SELECT id, sync_code, created_at, last_seen_at FROM players WHERE sync_code = ?"
  )
    .bind(code)
    .first();
}

export async function touchPlayer(env, playerId) {
  await env.DB.prepare("UPDATE players SET last_seen_at = datetime('now') WHERE id = ?")
    .bind(playerId)
    .run();
}

export function sanitizeEntry(input) {
  if (!input || typeof input !== "object") throw new Error("Data tryout tidak valid.");

  const kind = input.kind === "SKD" || input.kind === "SKB" ? input.kind : "";
  if (!kind) throw new Error("Jenis tryout tidak valid.");

  const name = String(input.name || "Tryout").trim().slice(0, 200) || "Tryout";

  const parsedDate = new Date(input.date);
  const date = Number.isNaN(parsedDate.getTime())
    ? new Date().toISOString()
    : parsedDate.toISOString();

  const int = (value, min, max, fallback = 0) => {
    const n = Math.round(Number(value));
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  };

  const result = input.result && typeof input.result === "object" ? input.result : null;
  if (!result) throw new Error("Hasil tryout tidak valid.");

  let resultJson;
  try {
    resultJson = JSON.stringify(result);
  } catch {
    throw new Error("Hasil tryout tidak bisa disimpan.");
  }
  if (resultJson.length > 200_000) throw new Error("Hasil tryout terlalu besar.");

  const rawScore = result.totalScore ?? result.score ?? input.score ?? 0;
  const score = int(rawScore, 0, 100_000, 0);

  const id =
    typeof input.id === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(input.id)
      ? input.id
      : crypto.randomUUID();

  return {
    id,
    date,
    kind,
    name,
    durationMinutes: int(input.durationMinutes, 0, 600, 0),
    usedSeconds: int(input.usedSeconds, 0, 86_400, 0),
    totalQuestions: int(input.totalQuestions, 0, 1_000, 0),
    score,
    pass: result.pass === true ? 1 : 0,
    resultJson,
  };
}

export function mapAttempt(row) {
  let result = {};
  try {
    result = JSON.parse(row.result_json);
  } catch {
    result = {};
  }
  return {
    id: row.id,
    date: row.date,
    kind: row.kind,
    name: row.name,
    durationMinutes: row.duration_minutes,
    usedSeconds: row.used_seconds,
    totalQuestions: row.total_questions,
    score: row.score,
    pass: Boolean(row.passed),
    result,
  };
}
