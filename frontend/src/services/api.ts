import { getToken } from "./auth";
import type { AuthResponse, Post } from "./types";

const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:8080";

type ApiOptions = {
  method?: string;
  body?: unknown;
  auth?: boolean;
};

async function request<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (options.auth) {
    const token = getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${baseUrl}${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || "Request failed");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export function register(payload: { email: string; password: string; displayName: string }) {
  return request<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: payload,
  });
}

export function login(payload: { email: string; password: string }) {
  return request<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: payload,
  });
}

export function fetchPosts() {
  return request<Post[]>("/api/posts");
}

export function fetchPost(id: string) {
  return request<Post>(`/api/posts/${id}`);
}

export function createPost(payload: { title: string; content: string }) {
  return request<Post>("/api/posts", {
    method: "POST",
    body: payload,
    auth: true,
  });
}

export function updatePost(id: string, payload: { title: string; content: string }) {
  return request<Post>(`/api/posts/${id}`, {
    method: "PUT",
    body: payload,
    auth: true,
  });
}

export function deletePost(id: number) {
  return request<void>(`/api/posts/${id}`, {
    method: "DELETE",
    auth: true,
  });
}

