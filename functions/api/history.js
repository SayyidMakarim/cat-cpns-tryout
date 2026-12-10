import { getSession } from "./_auth.js";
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

const SELECT_FIELDS = `id, date, kind, name, duration_minutes, used_seconds,
                       total_questions, score, passed, result_json`;

async function resolveIdentity(env, request, codeValue) {
  const user = await getSession(env, request);
  if (user) return { playerId: user.playerId, account: true };

  const code = normalizeCode(codeValue);
  if (!code) return { error: error("Kode sinkronisasi wajib diisi.", 400) };

  const player = await getPlayer(env, code);
  if (!player) return { error: error("Kode sinkronisasi tidak ditemukan.", 404) };

  await touchPlayer(env, player.id);
  return { playerId: player.id, code: player.sync_code, account: false };
}

export async function onRequestGet({ env, request }) {
  try {
    const url = new URL(request.url);
    const identity = await resolveIdentity(env, request, url.searchParams.get("code"));
    if (identity.error) return identity.error;

    const { results } = await env.DB.prepare(
      `SELECT ${SELECT_FIELDS} FROM attempts
        WHERE player_id = ?
        ORDER BY date DESC
        LIMIT 100`
    )
      .bind(identity.playerId)
      .all();

    return json({
      account: identity.account,
      code: identity.code || null,
      entries: (results || []).map(mapAttempt),
    });
  } catch {
    return error("Gagal memuat riwayat.", 500);
  }
}

export async function onRequestPost({ env, request }) {
  try {
    const body = await readJson(request);
    const identity = await resolveIdentity(env, request, body?.code);
    if (identity.error) return identity.error;

    const entry = sanitizeEntry(body?.entry);

    const selectOne = env.DB.prepare(
      `SELECT ${SELECT_FIELDS} FROM attempts WHERE id = ? AND player_id = ?`
    );

    let saved = await selectOne.bind(entry.id, identity.playerId).first();
    if (!saved) {
      const clash = await env.DB.prepare("SELECT id FROM attempts WHERE id = ?").bind(entry.id).first();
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
            identity.playerId,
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

      saved = await selectOne.bind(entry.id, identity.playerId).first();
    }

    if (!saved) return error("Gagal menyimpan tryout.", 500);
    return json({ entry: mapAttempt(saved) });
  } catch (err) {
    if (String(err?.message || "").includes("Body JSON")) {
      return error("Body JSON tidak valid.", 400);
    }
    return error(err?.message || "Gagal menyimpan riwayat.", 400);
  }
}

export async function onRequestDelete({ env, request }) {
  try {
    const url = new URL(request.url);
    const identity = await resolveIdentity(env, request, url.searchParams.get("code"));
    if (identity.error) return identity.error;

    const result = await env.DB.prepare("DELETE FROM attempts WHERE player_id = ?")
      .bind(identity.playerId)
      .run();

    return json({ ok: true, deleted: result?.meta?.changes ?? 0 });
  } catch {
    return error("Gagal menghapus riwayat.", 500);
  }
}
