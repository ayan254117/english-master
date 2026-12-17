// ENGLISH MASTER — progress হিসাব (pass/best/current level), pet আর badges।
// হালকা module: Home/Profile ভারী lesson content না টেনেই ব্যবহার করে।

import { Award, Bird, Crown, Egg } from "lucide-react";
import type { AppState } from "./api";

export function passedLevels(state: AppState): Set<number> {
  // Aggregate থেকে — history তালিকা (সাম্প্রতিক ১০০) ছোট হলেও পুরোনো pass থাকে
  if (state.levelStats && state.levelStats.length > 0) {
    return new Set(state.levelStats.filter((x) => x.passed).map((x) => x.level));
  }
  return new Set(state.exams.filter((e) => e.passed).map((e) => e.level));
}

export function isUnlocked(level: number, passed: Set<number>): boolean {
  return level === 1 || passed.has(level - 1);
}

export function bestScore(state: AppState, level: number): number | null {
  const stat = state.levelStats?.find((x) => x.level === level);
  if (stat) return stat.best;
  const scores = state.exams.filter((e) => e.level === level).map((e) => e.total);
  return scores.length ? Math.max(...scores) : null;
}

/** এখন খেলার মতো সর্বশেষ খোলা level (Continue-এর জন্য) */
export function currentLevel(state: AppState): number {
  const passed = passedLevels(state);
  if (isUnlocked(state.lastLevel, passed)) return state.lastLevel;
  let level = 1;
  while (level < 30 && isUnlocked(level + 1, passed)) level++;
  return level;
}


// ---------- Achievements / badges + companion pet ----------
export interface Badge {
  id: string;
  name: string;
  desc: string;
  earned: boolean;
}

export function badgesFor(state: AppState): Badge[] {
  const passed = passedLevels(state);
  const best = state.levelStats?.length
    ? Math.max(...state.levelStats.map((x) => x.best))
    : state.exams.length
      ? Math.max(...state.exams.map((e) => e.total))
      : 0;
  const known = state.wordStates.filter((x) => x.status === "known").length;
  return [
    { id: "first", name: "First Step", desc: "Level 1 pass", earned: passed.has(1) },
    { id: "explorer", name: "Chapter Explorer", desc: "প্রথম chapter শেষ (৫ level)", earned: passed.size >= 5 },
    { id: "halfway", name: "Halfway Hero", desc: "১৫ level pass", earned: passed.size >= 15 },
    { id: "legend", name: "English Legend", desc: "৩০ level pass + certificate", earned: passed.has(30) },
    { id: "streak3", name: "Streak Star", desc: "৩ দিনের streak", earned: state.streak >= 3 },
    { id: "streak7", name: "Week Warrior", desc: "৭ দিনের streak", earned: state.streak >= 7 },
    { id: "xp500", name: "XP Hunter", desc: "৫০০ XP", earned: state.xp >= 500 },
    { id: "xp2000", name: "XP Master", desc: "২০০০ XP", earned: state.xp >= 2000 },
    { id: "coins", name: "Coin Collector", desc: "১০০ coins", earned: state.coins >= 100 },
    { id: "exam5", name: "Exam Fighter", desc: "৫টা Final Exam attempt", earned: (state.examCount ?? state.exams.length) >= 5 },
    { id: "perfect", name: "Near Perfect", desc: "Exam-এ ৯৫+ নম্বর", earned: best >= 95 },
    { id: "words", name: "Word Collector", desc: "২০টা word 'পারি'", earned: known >= 20 },
  ];
}

export function PetCard({ state }: { state: AppState }) {
  const passed = passedLevels(state).size;
  const stages = [
    { at: 0, name: "ডিম", desc: "টুনি এখনো ডিমে — Level 1 pass করলেই ফুটবে!" },
    { at: 1, name: "ছোট্ট টুনি", desc: "টুনি ফুটেছে! তোমার সঙ্গে শিখছে।" },
    { at: 5, name: "উড়তে শেখা টুনি", desc: "টুনি এখন ডানা মেলছে — Chapter 1 শেষ!" },
    { at: 15, name: "সাহসী টুনি", desc: "অর্ধেক পথ পেরিয়ে টুনি এখন সাহসী।" },
    { at: 25, name: "জ্ঞানী টুনি", desc: "টুনি প্রায় English Master-এর সঙ্গী হয়ে গেছে।" },
    { at: 30, name: "Legend টুনি", desc: "তুমি আর টুনি — দুজনেই English Legend!" },
  ];
  const stage = [...stages].reverse().find((s) => passed >= s.at) ?? stages[0];
  const next = stages.find((s) => passed < s.at);
  const Icon = passed === 0 ? Egg : passed >= 30 ? Crown : Bird;
  return (
    <div className="card-soft flex items-center gap-4 p-5">
      <span className="bounce-soft flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
        <Icon size={34} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display text-xl font-extrabold">তোমার সঙ্গী: {stage?.name}</p>
        <p className="text-[var(--dim)]">{stage?.desc}</p>
        {next && (
          <p className="mt-1 text-sm font-semibold text-[var(--accent-dark)]">
            পরের রূপ "{next.name}" — আর {next.at - passed}টা level pass করলেই!
          </p>
        )}
      </div>
    </div>
  );
}

export function BadgesCard({ state }: { state: AppState }) {
  const badges = badgesFor(state);
  const earned = badges.filter((b) => b.earned).length;
  return (
    <div className="card-soft p-5">
      <p className="font-display flex items-center gap-2 text-lg font-extrabold">
        <Award size={22} className="text-[var(--amber)]" /> Achievements — {earned}/{badges.length}{" "}
        badge
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className={`rounded-2xl p-3.5 text-center ring-2 ${
              badge.earned
                ? "bg-[var(--surface-alt)] ring-[var(--amber)]"
                : "bg-[var(--surface)] opacity-55 ring-[var(--border)]"
            }`}
          >
            <Award
              size={28}
              className={`mx-auto ${badge.earned ? "text-[var(--amber)]" : "text-[var(--dim)]"}`}
            />
            <p className="font-display mt-1.5 font-extrabold leading-tight">{badge.name}</p>
            <p className="mt-0.5 text-xs text-[var(--dim)]">{badge.desc}</p>
            <p className="mt-1 text-xs font-bold">
              {badge.earned ? "পেয়েছ ✓" : "এখনো বাকি"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

