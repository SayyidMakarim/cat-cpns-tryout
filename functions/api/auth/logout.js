import { clearCookieHeader, getCookie, COOKIE_NAME, json, sha256Hex, withCookie } from "../_auth.js";

export async function onRequestPost({ env, request }) {
  try {
    const token = getCookie(request, COOKIE_NAME);
    if (token) {
      const hash = await sha256Hex(token);
      await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(hash).run();
    }
    return withCookie(json({ ok: true }), clearCookieHeader(request));
  } catch {
    return withCookie(json({ ok: false }), clearCookieHeader(request));
  }
}
