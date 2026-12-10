import {
  checkOrigin,
  createSession,
  generateRecoveryCode,
  json,
  normalizeRecoveryCode,
  normalizeUsername,
  pbkdf2,
  randomToken,
  validatePassword,
  validateUsername,
  withCookie,
} from "../_auth.js";
import { error, readJson } from "../_lib.js";

export async function onRequestPost({ env, request }) {
  if (!checkOrigin(request)) return error("Permintaan ditolak.", 403);

  try {
    const body = await readJson(request);
    const username = normalizeUsername(body?.username);
    const displayName = String(body?.username || "").trim().slice(0, 20);
    const password = String(body?.password || "");

    if (!validateUsername(username)) {
      return error("Username 3-20 karakter, hanya huruf, angka, atau garis bawah.", 400);
    }
    if (!validatePassword(password)) {
      return error("Password minimal 8 karakter.", 400);
    }

    const exists = await env.DB.prepare("SELECT id FROM users WHERE username = ?").bind(username).first();
    if (exists) return error("Username sudah dipakai. Coba username lain.", 409);

    const playerId = crypto.randomUUID();
    const syncCode = `USER-${randomToken(9)}`;
    await env.DB.prepare("INSERT INTO players (id, sync_code) VALUES (?, ?)").bind(playerId, syncCode).run();

    const passwordSalt = randomToken(16);
    const passwordHash = await pbkdf2(password, passwordSalt);
    const recoveryCode = generateRecoveryCode();
    const recoverySalt = randomToken(16);
    const recoveryHash = await pbkdf2(normalizeRecoveryCode(recoveryCode), recoverySalt);

    const userId = crypto.randomUUID();
    try {
      await env.DB.prepare(
        `INSERT INTO users
           (id, username, display_name, player_id, password_hash, password_salt,
            recovery_hash, recovery_salt)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(userId, username, displayName || username, playerId, passwordHash, passwordSalt, recoveryHash, recoverySalt)
        .run();
    } catch (err) {
      await env.DB.prepare("DELETE FROM players WHERE id = ?").bind(playerId).run();
      if (String(err?.message || err).toUpperCase().includes("UNIQUE")) {
        return error("Username sudah dipakai. Coba username lain.", 409);
      }
      throw err;
    }

    const session = await createSession(env, request, userId);
    return withCookie(
      json({
        user: { username: displayName || username },
        recoveryCode,
        recoveryHint: "Simpan kode ini. Tanpa kode pemulihan, password yang lupa tidak bisa direset.",
      }),
      session.cookie
    );
  } catch (err) {
    console.error("register failed:", err);
    if (String(err?.message || "").includes("Body JSON")) {
      return error("Body JSON tidak valid.", 400);
    }
    return error("Gagal membuat akun.", 500);
  }
}
