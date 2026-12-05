import { useSyncExternalStore } from "react";
// Local replacement for ludolang's backend + react-query: one persisted store.
export type State = { xp: number; gems: number; streak: number; lastDay: string; completed: string[]; xpToday: number; xpDay: string; lessonsToday: number; monthly: number; qCounted: number; avatar: number };
const KEY = "pylearn.v2";
const day = (d = new Date()) => d.toISOString().slice(0, 10);
const blank: State = { xp: 0, gems: 0, streak: 0, lastDay: "", completed: [], xpToday: 0, xpDay: day(), lessonsToday: 0, monthly: 0, qCounted: 0, avatar: 0 };
let state: State = (() => { try { return { ...blank, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return blank; } })();
const subs = new Set<() => void>();
const set = (s: State) => { state = s; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} subs.forEach((f) => f()); };

export const useStore = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => state);
export const resetProgress = () => set({ ...blank, xpDay: day() });
export const setAvatar = (avatar: number) => set({ ...state, avatar });
export const questsOf = (s: State) => [
  { id: "xp", t: "Earn 30 XP", v: s.xpToday, m: 30 },
  { id: "les", t: "Complete 2 lessons", v: s.lessonsToday, m: 2 },
  { id: "str", t: "Reach a 3 day streak", v: s.streak, m: 3 },
];
export function completeLesson(id: string, xp: number) {
  const today = day(), yesterday = day(new Date(Date.now() - 864e5));
  const fresh = state.xpDay === today, first = !state.completed.includes(id);
  const ns: State = { ...state,
    xp: state.xp + xp, gems: state.gems + (first ? 10 : 2),
    completed: first ? [...state.completed, id] : state.completed,
    streak: state.lastDay === today ? state.streak : state.lastDay === yesterday ? state.streak + 1 : 1,
    lastDay: today, xpDay: today,
    xpToday: (fresh ? state.xpToday : 0) + xp, lessonsToday: (fresh ? state.lessonsToday : 0) + 1 };
  const done = questsOf(ns).filter((q) => q.v >= q.m).length;
  const before = fresh ? state.qCounted : 0;
  ns.monthly = state.monthly + Math.max(0, done - before); ns.qCounted = done;
  set(ns);
}
