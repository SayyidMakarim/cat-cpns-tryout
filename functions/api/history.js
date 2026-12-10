import {
  error,
  getPlayer,
  json,
  mapAttempt,
  normalizeCode,
  readJson,
  sanitizeEntry,
  touchPlayer,
} from "./_lib.js";

function codeFromRequest(request) {
  const url = new URL(request.url);
  return normalizeCode(url.searchParams.get("code"));
}

async function requirePlayer(env, code) {
  if (!code) return { error: error("Kode sinkronisasi wajib diisi.") };
  const player = await getPlayer(env, code);
  if (!player) return { error: error("Kode sinkronisasi tidak ditemukan.", 404) };
  await touchPlayer(env, player.id);
  return { player };
}

export async function onRequestGet({ env, request }) {
  try {
    const { player, error: playerError } = await requirePlayer(env, codeFromRequest(request));
    if (playerError) return playerError;

    const { results } = await env.DB.prepare(
      `SELECT id, date, kind, name, duration_minutes, used_seconds,
              total_questions, score, passed, result_json
       FROM attempts
       WHERE player_id = ?
       ORDER BY date DESC
       LIMIT 100`
    )
      .bind(player.id)
      .all();

    return json({
      code: player.sync_code,
      entries: (results || []).map(mapAttempt),
    });
  } catch {
    return error("Gagal memuat riwayat.", 500);
  }
}

export async function onRequestPost({ env, request }) {
  try {
    const body = await readJson(request);
    const code = normalizeCode(body?.code);
    const { player, error: playerError } = await requirePlayer(env, code);
    if (playerError) return playerError;

    const entry = sanitizeEntry(body?.entry);

    const selectOne = env.DB.prepare(
      `SELECT id, date, kind, name, duration_minutes, used_seconds,
              total_questions, score, passed, result_json
       FROM attempts WHERE id = ? AND player_id = ?`
    );

    let saved = await selectOne.bind(entry.id, player.id).first();
    if (!saved) {
      const clash = await env.DB.prepare("SELECT id FROM attempts WHERE id = ?")
        .bind(entry.id)
        .first();
      if (clash) entry.id = crypto.randomUUID();

      try {
        await env.DB.prepare(
          `INSERT INTO attempts
             (id, player_id, date, kind, name, duration_minutes, used_seconds,
              total_questions, score, passed, result_json, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`
        )
          .bind(
            entry.id,
            player.id,
            entry.date,
            entry.kind,
            entry.name,
            entry.durationMinutes,
            entry.usedSeconds,
            entry.totalQuestions,
            entry.score,
            entry.pass,
            entry.resultJson
          )
          .run();
      } catch (err) {
        if (!String(err?.message || err).toUpperCase().includes("UNIQUE")) throw err;
      }

      saved = await selectOne.bind(entry.id, player.id).first();
    }

    if (!saved) return error("Gagal menyimpan tryout.", 500);
    return json({ entry: mapAttempt(saved) });
  } catch (err) {
    return error(err?.message || "Gagal menyimpan riwayat.", 400);
  }
}

export async function onRequestDelete({ env, request }) {
  try {
    const { player, error: playerError } = await requirePlayer(env, codeFromRequest(request));
    if (playerError) return playerError;

    const result = await env.DB.prepare("DELETE FROM attempts WHERE player_id = ?")
      .bind(player.id)
      .run();

    return json({ ok: true, deleted: result?.meta?.changes ?? 0 });
  } catch {
    return error("Gagal menghapus riwayat.", 500);
  }
}
