import { checkOrigin, createSession, json, normalizeUsername, pbkdf2, safeEqual, withCookie } from "../_auth.js";
import { error, readJson } from "../_lib.js";

const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 5;

export async function onRequestPost({ env, request }) {
  if (!checkOrigin(request)) return error("Permintaan ditolak.", 403);

  try {
    const body = await readJson(request);
    const username = normalizeUsername(body?.username);
    const password = String(body?.password || "");

    if (!username || !password) return error("Username dan password wajib diisi.", 400);

    const user = await env.DB.prepare(
      `SELECT id, username, display_name, password_hash, password_salt,
              failed_attempts, locked_until
         FROM users WHERE username = ?`
    )
      .bind(username)
      .first();

    if (!user) return error("Username atau password salah.", 401);

    if (user.locked_until && new Date(user.locked_until).getTime() > Date.now()) {
      return error(`Terlalu banyak percobaan. Coba lagi dalam ${LOCK_MINUTES} menit.`, 429);
    }

    const hash = await pbkdf2(password, user.password_salt);
    if (!safeEqual(hash, user.password_hash)) {
      const attempts = (user.failed_attempts || 0) + 1;
      if (attempts >= MAX_ATTEMPTS) {
        const lockedUntil = new Date(Date.now() + LOCK_MINUTES * 60 * 1000).toISOString();
        await env.DB.prepare("UPDATE users SET failed_attempts = 0, locked_until = ? WHERE id = ?")
          .bind(lockedUntil, user.id)
          .run();
        return error(`Terlalu banyak percobaan. Coba lagi dalam ${LOCK_MINUTES} menit.`, 429);
      }
      await env.DB.prepare("UPDATE users SET failed_attempts = ? WHERE id = ?").bind(attempts, user.id).run();
      return error("Username atau password salah.", 401);
    }

    await env.DB.prepare("UPDATE users SET failed_attempts = 0, locked_until = NULL WHERE id = ?")
      .bind(user.id)
      .run();

    const session = await createSession(env, request, user.id);
    return withCookie(json({ user: { username: user.display_name } }), session.cookie);
  } catch (err) {
    if (String(err?.message || "").includes("Body JSON")) {
      return error("Body JSON tidak valid.", 400);
    }
    return error("Gagal masuk.", 500);
  }
}
