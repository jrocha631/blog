import type { AuthResponse, User } from "./types";

const tokenKey = "blog_token";
const userKey = "blog_user";

export function getToken() {
  return localStorage.getItem(tokenKey);
}

export function setSession(auth: AuthResponse) {
  localStorage.setItem(tokenKey, auth.token);
  localStorage.setItem(userKey, JSON.stringify(auth.user));
}

export function clearSession() {
  localStorage.removeItem(tokenKey);
  localStorage.removeItem(userKey);
}

export function getCurrentUser(): User | null {
  const raw = localStorage.getItem(userKey);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

