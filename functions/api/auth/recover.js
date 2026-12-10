import {
  checkOrigin,
  json,
  normalizeRecoveryCode,
  normalizeUsername,
  pbkdf2,
  randomToken,
  safeEqual,
  validatePassword,
} from "../_auth.js";
import { error, readJson } from "../_lib.js";

export async function onRequestPost({ env, request }) {
  if (!checkOrigin(request)) return error("Permintaan ditolak.", 403);

  try {
    const body = await readJson(request);
    const username = normalizeUsername(body?.username);
    const code = normalizeRecoveryCode(body?.recoveryCode);
    const newPassword = String(body?.newPassword || "");

    if (!username || !code) return error("Username dan kode pemulihan wajib diisi.", 400);
    if (!validatePassword(newPassword)) return error("Password baru minimal 8 karakter.", 400);

    const user = await env.DB.prepare(
      "SELECT id, recovery_hash, recovery_salt FROM users WHERE username = ?"
    )
      .bind(username)
      .first();
    if (!user) return error("Username atau kode pemulihan salah.", 401);

    const hash = await pbkdf2(code, user.recovery_salt);
    if (!safeEqual(hash, user.recovery_hash)) {
      return error("Username atau kode pemulihan salah.", 401);
    }

    const salt = randomToken(16);
    const passwordHash = await pbkdf2(newPassword, salt);
    await env.DB.prepare(
      "UPDATE users SET password_hash = ?, password_salt = ?, failed_attempts = 0, locked_until = NULL WHERE id = ?"
    )
      .bind(passwordHash, salt, user.id)
      .run();
    await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id).run();

    return json({ ok: true });
  } catch (err) {
    if (String(err?.message || "").includes("Body JSON")) {
      return error("Body JSON tidak valid.", 400);
    }
    return error("Gagal mereset password.", 500);
  }
}
