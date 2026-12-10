import { error, getPlayer, json, normalizeCode, readJson, touchPlayer } from "../_lib.js";

export async function onRequestPost({ env, request }) {
  try {
    const body = await readJson(request);
    const code = normalizeCode(body?.code);
    if (!code) return error("Format kode tidak valid. Contoh: CPNS-ABCD-EFGH-JKLM.");

    const player = await getPlayer(env, code);
    if (!player) return error("Kode sinkronisasi tidak ditemukan.", 404);

    await touchPlayer(env, player.id);
    return json({ code: player.sync_code, createdAt: player.created_at });
  } catch (err) {
    return error(err?.message || "Gagal menghubungkan kode.", 400);
  }
}
