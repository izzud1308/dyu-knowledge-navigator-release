// Course readiness (D-91): the concepts a student marks as already known, per course. Self-reported, kept in this
// browser only; nothing is sent anywhere.
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type ReadyState = { known: Record<string, string[]>; toggle: (course: string, k: string) => void; reset: (course: string) => void };
const store = createJSONStorage(() => { try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return localStorage; } catch { return sessionStorage; } });
export const useReadiness = create<ReadyState>()(persist((set) => ({
  known: {},
  toggle: (course, k) => set((s) => { const cur = s.known[course] || []; return { known: { ...s.known, [course]: cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k] } }; }),
  reset: (course) => set((s) => ({ known: { ...s.known, [course]: [] } })),
}), { name: 'dyu-nav-readiness', storage: store, version: 1 }));
