import { error, generateCode, json } from "../_lib.js";

export async function onRequestPost({ env }) {
  try {
    for (let i = 0; i < 6; i += 1) {
      const code = generateCode();
      try {
        await env.DB.prepare("INSERT INTO players (id, sync_code) VALUES (?, ?)")
          .bind(crypto.randomUUID(), code)
          .run();
        return json({ code });
      } catch (err) {
        if (!String(err?.message || err).toUpperCase().includes("UNIQUE")) throw err;
      }
    }
    return error("Gagal membuat kode unik. Coba lagi.", 500);
  } catch {
    return error("Gagal membuat kode sinkronisasi.", 500);
  }
}
