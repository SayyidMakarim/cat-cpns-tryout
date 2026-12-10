import { json } from "./_lib.js";

export async function onRequestGet({ env }) {
  try {
    await env.DB.prepare("SELECT 1 AS ok").first();
    return json({ ok: true, cloud: true });
  } catch {
    return json({ ok: false, cloud: false, error: "Database D1 belum terhubung." }, 503);
  }
}
