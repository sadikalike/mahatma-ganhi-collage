const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const getToken = () => (typeof window !== "undefined" ? localStorage.getItem("token") : null);

export function saveSession(d) {
  localStorage.setItem("token", d.token);
  localStorage.setItem("role", d.role);
  localStorage.setItem("name", d.name);
}

export function clearSession() {
  ["token", "role", "name"].forEach((k) => localStorage.removeItem(k));
}

export async function api(path, { method = "GET", body } = {}) {
  const token = getToken();
  let res;
  try {
    res = await fetch(API + path, {
      method,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Cannot reach the server. Check that the backend is running.");
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) {
    clearSession();
    window.location.href = "/login";
  }
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}
