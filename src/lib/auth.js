async function request(path, options = {}) {
  const res = await fetch(path, {
    cache: "no-store",
    credentials: "same-origin",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error || `HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export async function getMe() {
  const data = await request("/api/auth/me");
  return data?.user || null;
}

export async function login(username, password) {
  return request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export async function register(username, password) {
  return request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export async function logout() {
  return request("/api/auth/logout", { method: "POST", body: "{}" });
}

export async function recoverPassword(username, recoveryCode, newPassword) {
  return request("/api/auth/recover", {
    method: "POST",
    body: JSON.stringify({ username, recoveryCode, newPassword }),
  });
}

export async function getAccountHistory() {
  const data = await request("/api/history");
  return Array.isArray(data?.entries) ? data.entries : [];
}

export async function saveAccountEntry(entry) {
  const data = await request("/api/history", {
    method: "POST",
    body: JSON.stringify({ entry }),
  });
  return data?.entry || null;
}

export async function deleteAccountHistory() {
  return request("/api/history", { method: "DELETE" });
}
