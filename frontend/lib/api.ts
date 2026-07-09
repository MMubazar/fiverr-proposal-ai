import axios from "axios";
import type {
  DashboardStats,
  GenerateInput,
  Proposal,
  Template,
  User,
} from "./types";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

/** Unwraps the backend's { success, data } envelope. */
function unwrap<T>(payload: unknown): T {
  if (payload && typeof payload === "object" && "data" in payload) {
    return (payload as { data: T }).data;
  }
  return payload as T;
}

export function apiError(err: unknown, fallback = "Something went wrong") {
  if (axios.isAxiosError(err)) {
    const msg = err.response?.data?.message;
    if (Array.isArray(msg)) return msg[0];
    return msg || err.message || fallback;
  }
  return fallback;
}

// ── Auth ──────────────────────────────────────────────
export const authApi = {
  async register(input: { name: string; email: string; password: string }) {
    const { data } = await api.post("/auth/register", input);
    return unwrap<{ user: User }>(data).user;
  },
  async login(input: { email: string; password: string }) {
    const { data } = await api.post("/auth/login", input);
    return unwrap<{ user: User }>(data).user;
  },
  async logout() {
    await api.post("/auth/logout");
  },
  async me() {
    const { data } = await api.get("/auth/me");
    return unwrap<User>(data);
  },
};

// ── Users ─────────────────────────────────────────────
export const usersApi = {
  async update(input: Partial<User>) {
    const { data } = await api.patch("/users/me", input);
    return unwrap<User>(data);
  },
};

// ── Proposals ─────────────────────────────────────────
export const proposalsApi = {
  async list(params: { saved?: boolean; q?: string } = {}) {
    const { data } = await api.get("/proposals", { params });
    return unwrap<Proposal[]>(data);
  },
  async get(id: string) {
    const { data } = await api.get(`/proposals/${id}`);
    return unwrap<Proposal>(data);
  },
  async update(id: string, input: Partial<Proposal>) {
    const { data } = await api.patch(`/proposals/${id}`, input);
    return unwrap<Proposal>(data);
  },
  async toggleSaved(id: string) {
    const { data } = await api.post(`/proposals/${id}/save`);
    return unwrap<Proposal>(data);
  },
  async remove(id: string) {
    await api.delete(`/proposals/${id}`);
  },
  async stats() {
    const { data } = await api.get("/proposals/stats");
    return unwrap<DashboardStats>(data);
  },
};

// ── Templates ─────────────────────────────────────────
export const templatesApi = {
  async list() {
    const { data } = await api.get("/templates");
    return unwrap<Template[]>(data);
  },
};

// ── Streaming generation (SSE over fetch) ─────────────
export interface StreamHandlers {
  onMeta?: (meta: { fallback: boolean }) => void;
  onSection?: (s: { kind: string; label: string }) => void;
  onChunk?: (c: { kind: string; text: string }) => void;
  onDone?: (d: { id: string; score: number; createdAt: string }) => void;
  onError?: (message: string) => void;
}

export async function streamGeneration(
  input: GenerateInput,
  handlers: StreamHandlers,
  signal?: AbortSignal,
) {
  const res = await fetch(`${API_BASE}/proposals/generate/stream`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
    signal,
  });

  if (!res.ok || !res.body) {
    let message = "Generation failed";
    try {
      const body = await res.json();
      message = Array.isArray(body.message)
        ? body.message[0]
        : body.message || message;
    } catch {
      /* ignore */
    }
    handlers.onError?.(message);
    return;
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";

    for (const raw of events) {
      const lines = raw.split("\n");
      let event = "message";
      let dataStr = "";
      for (const line of lines) {
        if (line.startsWith("event:")) event = line.slice(6).trim();
        else if (line.startsWith("data:")) dataStr += line.slice(5).trim();
      }
      if (!dataStr) continue;
      let payload: Record<string, unknown> = {};
      try {
        payload = JSON.parse(dataStr);
      } catch {
        continue;
      }
      switch (event) {
        case "meta":
          handlers.onMeta?.(payload as { fallback: boolean });
          break;
        case "section":
          handlers.onSection?.(payload as { kind: string; label: string });
          break;
        case "chunk":
          handlers.onChunk?.(payload as { kind: string; text: string });
          break;
        case "done":
          handlers.onDone?.(
            payload as { id: string; score: number; createdAt: string },
          );
          break;
        case "error":
          handlers.onError?.((payload.message as string) || "Generation failed");
          break;
      }
    }
  }
}
