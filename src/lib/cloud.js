const SYNC_KEY = "cat_sync_code";

export function getSavedSyncCode() {
  try {
    return localStorage.getItem(SYNC_KEY) || "";
  } catch {
    return "";
  }
}

export function saveSyncCode(code) {
  try {
    localStorage.setItem(SYNC_KEY, code);
  } catch {
    /* ignore */
  }
}

export function clearSavedSyncCode() {
  try {
    localStorage.removeItem(SYNC_KEY);
  } catch {
    /* ignore */
  }
}

async function request(path, options = {}) {
  const res = await fetch(path, {
    cache: "no-store",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
  return data;
}

export async function detectCloud() {
  try {
    const res = await fetch("/api/health", { cache: "no-store" });
    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data?.ok);
  } catch {
    return false;
  }
}

export async function createCloudPlayer() {
  return request("/api/sync/new", { method: "POST", body: "{}" });
}

export async function attachCloudPlayer(code) {
  return request("/api/sync/attach", {
    method: "POST",
    body: JSON.stringify({ code }),
  });
}

export async function getCloudHistory(code) {
  const data = await request(`/api/history?code=${encodeURIComponent(code)}`);
  return Array.isArray(data?.entries) ? data.entries : [];
}

export async function saveCloudEntry(code, entry) {
  const data = await request("/api/history", {
    method: "POST",
    body: JSON.stringify({ code, entry }),
  });
  return data?.entry || null;
}

export async function deleteCloudHistory(code) {
  return request(`/api/history?code=${encodeURIComponent(code)}`, {
    method: "DELETE",
  });
}
