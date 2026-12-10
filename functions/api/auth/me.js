import { getSession } from "../_auth.js";
import { json } from "../_lib.js";

export async function onRequestGet({ env, request }) {
  try {
    const user = await getSession(env, request);
    if (!user) return json({ user: null });
    return json({ user: { username: user.displayName } });
  } catch {
    return json({ user: null });
  }
}
