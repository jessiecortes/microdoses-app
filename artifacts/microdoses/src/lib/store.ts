import { useSyncExternalStore } from "react";

export interface SessionRecord {
  id: string;
  practiceId: string;
  completedAt: string;
  before?: number;
  after?: number;
  journal?: string;
}

const KEY = "microdoses.demo.v1";
type State = { sessions: SessionRecord[] };
const listeners = new Set<() => void>();

function read(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { sessions: [] };
    const parsed = JSON.parse(raw) as State;
    return Array.isArray(parsed.sessions) ? parsed : { sessions: [] };
  } catch {
    return { sessions: [] };
  }
}

let state: State = typeof window !== "undefined" ? read() : { sessions: [] };

function write(next: State) {
  // Never report a journal as saved if the browser rejected persistence.
  localStorage.setItem(KEY, JSON.stringify(next));
  state = next;
  listeners.forEach((l) => l());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) {
      state = read();
      listeners.forEach((l) => l());
    }
  });
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useSessions() {
  return useSyncExternalStore(subscribe, () => state.sessions, () => state.sessions);
}

export function addSession(r: Omit<SessionRecord, "id" | "completedAt">) {
  const rec: SessionRecord = {
    ...r,
    id: Math.random().toString(36).slice(2, 10),
    completedAt: new Date().toISOString(),
  };
  write({ sessions: [rec, ...state.sessions] });
  return rec;
}

export function clearSessions() {
  localStorage.removeItem(KEY);
  state = { sessions: [] };
  listeners.forEach((l) => l());
}

export function updateJournal(id: string, journal: string) {
  write({
    sessions: state.sessions.map((session) =>
      session.id === id ? { ...session, journal: journal.trim().slice(0, 2000) || undefined } : session,
    ),
  });
}
