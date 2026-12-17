// ENGLISH MASTER mobile (Capacitor) — offline local version।
// Web app-এর server action-গুলোর হুবহু একই নিয়ম এখানে ফোনের localStorage-এ চলে:
// progress, XP/coins/streak, exam history + review, Word World learned — সব ফোনেই
// save থাকে, internet লাগে না। একই signature-এর update install করলে (uninstall
// না করলে) Android localStorage মুছে দেয় না, তাই progress অক্ষত থাকে।

export interface ExamRecord {
  id: number;
  level: number;
  total: number;
  vocabulary: number;
  grammar: number;
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
  speakingMethod: "mic" | "typing";
  passed: boolean;
  takenAt: number;
  hasReview: boolean;
  questionKeys: string[];
}

export interface AppState {
  xp: number;
  coins: number;
  lastLevel: number;
  exams: ExamRecord[];
  streak: number;
  dailyTarget: number;
  startDate: string | null;
  completedDays: number[];
  wordStates: {
    key: string;
    status: "known" | "learning" | "mistake";
    correctCount: number;
    wrongCount: number;
  }[];
  todayXp: number;
  todayQuizzes: number;
  learnedCategoryWords: string[];
  levelStats: {
    level: number;
    passed: boolean;
    best: number;
    attempts: number;
    firstPassedAt: number | null;
  }[];
  examCount: number;
  week: { date: string; xp: number }[];
}

// পুরোনো web code-এর type ব্যবহারের সঙ্গে মিল রাখতে
export type ApiResponse<T, K extends keyof T> = T[K] extends (
  ...args: never[]
) => Promise<infer R>
  ? R
  : never;

interface WordRow {
  status: "known" | "learning" | "mistake";
  correctCount: number;
  wrongCount: number;
  xpAwarded: boolean;
}
interface ExamRow extends Omit<ExamRecord, "hasReview" | "questionKeys"> {
  reviewJson: string | null;
}
interface Db {
  xp: number;
  coins: number;
  streak: number;
  lastActiveDate: string | null;
  dailyTarget: number;
  startDate: string | null;
  lastLevel: number;
  completedDays: number[];
  words: Record<string, WordRow>;
  categoryWords: Record<string, { learned: boolean; everLearned: boolean }>;
  activity: Record<
    string,
    { xpEarned: number; quizzes: number; lessons: number; quizXp: number; practiceXp: number }
  >;
  exams: ExamRow[];
  nextExamId: number;
}

const DB_KEY = "english-master-db-v1";

function emptyDb(today: string): Db {
  return {
    xp: 0, coins: 0, streak: 0, lastActiveDate: null, dailyTarget: 50,
    startDate: today, lastLevel: 1, completedDays: [], words: {},
    categoryWords: {}, activity: {}, exams: [], nextExamId: 1,
  };
}

function loadDb(today: string): Db {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return { ...emptyDb(today), ...(JSON.parse(raw) as Db) };
  } catch {
    /* নষ্ট data হলে নতুন করে শুরু — app crash করবে না */
  }
  return emptyDb(today);
}

function saveDb(db: Db): void {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function shiftDay(date: string, delta: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().slice(0, 10);
}
const prevDay = (date: string) => shiftDay(date, -1);

function assertValidToday(today: string): void {
  const d = new Date(`${today}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today) || Number.isNaN(d.getTime()) ||
      d.toISOString().slice(0, 10) !== today) {
    throw new Error("তারিখটা ঠিক নেই — app-টা আবার খুলে চেষ্টা করো।");
  }
}

const DAILY_QUIZ_XP_CAP = 200;
const DAILY_PRACTICE_XP_CAP = 50;

function awardXp(
  db: Db, today: string, xp: number,
  kind: "quiz" | "lesson" | "practice" | "exam", coins = 0,
): number {
  const act = db.activity[today];
  let granted = Math.max(0, xp);
  if (kind === "quiz") granted = Math.min(granted, Math.max(0, DAILY_QUIZ_XP_CAP - (act?.quizXp ?? 0)));
  else if (kind === "practice") granted = Math.min(granted, Math.max(0, DAILY_PRACTICE_XP_CAP - (act?.practiceXp ?? 0)));
  if (db.lastActiveDate !== today) {
    db.streak = db.lastActiveDate === prevDay(today) ? db.streak + 1 : 1;
    db.lastActiveDate = today;
  }
  db.xp += granted;
  db.coins += coins;
  const a = act ?? { xpEarned: 0, quizzes: 0, lessons: 0, quizXp: 0, practiceXp: 0 };
  a.xpEarned += granted;
  a.quizzes += kind === "quiz" ? 1 : 0;
  a.lessons += kind === "lesson" ? 1 : 0;
  a.quizXp += kind === "quiz" ? granted : 0;
  a.practiceXp += kind === "practice" ? granted : 0;
  db.activity[today] = a;
  return granted;
}

function bumpWord(db: Db, key: string, correct: boolean): void {
  const row = db.words[key];
  if (!row) {
    db.words[key] = {
      status: correct ? "learning" : "mistake",
      correctCount: correct ? 1 : 0,
      wrongCount: correct ? 0 : 1,
      xpAwarded: false,
    };
    return;
  }
  row.correctCount += correct ? 1 : 0;
  row.wrongCount += correct ? 0 : 1;
  if (!correct) row.status = "mistake";
  else if (row.status === "mistake" && row.correctCount - row.wrongCount >= 1) row.status = "learning";
  else if (row.correctCount >= 3 && row.wrongCount === 0) row.status = "known";
}

function questionKeysOf(reviewJson: string | null): string[] {
  if (!reviewJson) return [];
  try {
    const parsed: unknown = JSON.parse(reviewJson);
    if (parsed && typeof parsed === "object" && "questionKeys" in parsed &&
        Array.isArray((parsed as { questionKeys: unknown }).questionKeys)) {
      return (parsed as { questionKeys: unknown[] }).questionKeys
        .filter((k): k is string => typeof k === "string")
        .slice(0, 80);
    }
  } catch { /* নষ্ট JSON হলে খালি তালিকা */ }
  return [];
}

function loadState(db: Db, today: string): AppState {
  const examsDesc = [...db.exams].sort((a, b) => b.id - a.id);
  const stats = new Map<number, AppState["levelStats"][number]>();
  for (const e of db.exams) {
    const s = stats.get(e.level) ?? {
      level: e.level, passed: false, best: 0, attempts: 0, firstPassedAt: null,
    };
    s.attempts += 1;
    s.best = Math.max(s.best, e.total);
    if (e.passed) {
      s.passed = true;
      s.firstPassedAt = s.firstPassedAt === null ? e.takenAt : Math.min(s.firstPassedAt, e.takenAt);
    }
    stats.set(e.level, s);
  }
  const streakAlive = db.lastActiveDate === today || db.lastActiveDate === prevDay(today);
  const weekStart = shiftDay(today, -6);
  return {
    xp: db.xp,
    coins: db.coins,
    lastLevel: db.lastLevel,
    exams: examsDesc.slice(0, 100).map((e) => ({
      id: e.id, level: e.level, total: e.total, vocabulary: e.vocabulary,
      grammar: e.grammar, listening: e.listening, reading: e.reading,
      writing: e.writing, speaking: e.speaking, speakingMethod: e.speakingMethod,
      passed: e.passed, takenAt: e.takenAt, hasReview: Boolean(e.reviewJson),
      questionKeys: questionKeysOf(e.reviewJson),
    })),
    levelStats: [...stats.values()],
    examCount: db.exams.length,
    streak: streakAlive ? db.streak : 0,
    dailyTarget: db.dailyTarget,
    startDate: db.startDate,
    completedDays: [...db.completedDays].sort((a, b) => a - b),
    wordStates: Object.entries(db.words).map(([key, w]) => ({
      key, status: w.status, correctCount: w.correctCount, wrongCount: w.wrongCount,
    })),
    todayXp: db.activity[today]?.xpEarned ?? 0,
    todayQuizzes: db.activity[today]?.quizzes ?? 0,
    learnedCategoryWords: Object.entries(db.categoryWords)
      .filter(([, v]) => v.learned)
      .map(([k]) => k),
    week: Array.from({ length: 7 }, (_, i) => {
      const date = shiftDay(weekStart, i);
      return { date, xp: db.activity[date]?.xpEarned ?? 0 };
    }),
  };
}

async function run<T>(today: string, fn: (db: Db) => T): Promise<T> {
  assertValidToday(today);
  const db = loadDb(today);
  const out = fn(db);
  saveDb(db);
  return out;
}
const state = (db: Db, today: string) => loadState(db, today);

export const api = {
  getState: (args: { today: string }) =>
    run(args.today, (db) => state(db, args.today)),

  completeDay: (args: { today: string; day: number; xp: number }) =>
    run(args.today, (db) => {
      if (!db.completedDays.includes(args.day)) {
        db.completedDays.push(args.day);
        awardXp(db, args.today, 50, "lesson");
      }
      return state(db, args.today);
    }),

  uncompleteDay: (args: { today: string; day: number }) =>
    run(args.today, (db) => {
      db.completedDays = db.completedDays.filter((d) => d !== args.day);
      return state(db, args.today);
    }),

  recordQuiz: (args: {
    today: string; xp: number; correctKeys: string[]; wrongKeys: string[];
  }) =>
    run(args.today, (db) => {
      const correctKeys = [...new Set(args.correctKeys)];
      const wrongKeys = [...new Set(args.wrongKeys)].filter((k) => !correctKeys.includes(k));
      for (const key of correctKeys) bumpWord(db, key, true);
      for (const key of wrongKeys) bumpWord(db, key, false);
      awardXp(db, args.today, Math.min(args.xp, 50), "quiz");
      return state(db, args.today);
    }),

  setWordStatus: (args: { today: string; key: string; status: "known" | "learning" }) =>
    run(args.today, (db) => {
      const row = db.words[args.key];
      const awardNow = args.status === "known" && !(row?.xpAwarded ?? false);
      if (row) {
        row.status = args.status;
        row.xpAwarded = row.xpAwarded || awardNow;
      } else {
        db.words[args.key] = {
          status: args.status,
          correctCount: args.status === "known" ? 1 : 0,
          wrongCount: 0,
          xpAwarded: awardNow,
        };
      }
      if (awardNow) awardXp(db, args.today, 2, "practice");
      return state(db, args.today);
    }),

  toggleCategoryWord: (args: { today: string; key: string; learned: boolean }) =>
    run(args.today, (db) => {
      const row = db.categoryWords[args.key];
      if (row) {
        row.learned = args.learned;
        row.everLearned = row.everLearned || args.learned;
      } else {
        db.categoryWords[args.key] = { learned: args.learned, everLearned: args.learned };
        if (args.learned) awardXp(db, args.today, 1, "practice");
      }
      return state(db, args.today);
    }),

  awardPractice: (args: { today: string; xp: number }) =>
    run(args.today, (db) => {
      awardXp(db, args.today, args.xp, "practice");
      return state(db, args.today);
    }),

  recordExam: (args: {
    today: string; level: number; vocabulary: number; grammar: number;
    listening: number; reading: number; writing: number; speaking: number;
    speakingMethod: "mic" | "typing"; wrongKeys?: string[]; reviewJson?: string;
  }) =>
    run(args.today, (db) => {
      if (args.vocabulary % 2 !== 0 || args.grammar % 2 !== 0 ||
          args.listening % 4 !== 0 || args.reading % 3 !== 0) {
        throw new Error("Exam-এর নম্বর মিলছে না — আবার exam দিয়ে জমা দাও।");
      }
      if (args.level > 1 &&
          !db.exams.some((e) => e.level === args.level - 1 && e.passed)) {
        throw new Error(
          `Level ${args.level} এখনো locked — আগে Level ${args.level - 1} pass করো।`,
        );
      }
      const total = args.vocabulary + args.grammar + args.listening +
        args.reading + args.writing + args.speaking;
      const passed = total >= 80 && args.vocabulary >= 10 && args.grammar >= 10 &&
        args.listening >= 10 && args.reading >= 8 && args.writing >= 8 &&
        args.speaking >= 5;
      const previous = db.exams.filter((e) => e.level === args.level);
      const passedBefore = previous.some((e) => e.passed);
      const dhakaDay = (ms: number) =>
        new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date(ms));
      const rewardedToday = previous.some((e) => dhakaDay(e.takenAt) === args.today);
      db.exams.push({
        id: db.nextExamId++, level: args.level, total,
        vocabulary: args.vocabulary, grammar: args.grammar,
        listening: args.listening, reading: args.reading,
        writing: args.writing, speaking: args.speaking,
        speakingMethod: args.speakingMethod, passed, takenAt: Date.now(),
        reviewJson: args.reviewJson ? args.reviewJson : null,
      });
      for (const key of [...new Set(args.wrongKeys ?? [])]) bumpWord(db, key, false);
      if (passed && !passedBefore) awardXp(db, args.today, 100, "exam", 50);
      else if (passed && !rewardedToday) awardXp(db, args.today, 20, "exam", 10);
      else if (!passed && !rewardedToday) awardXp(db, args.today, 10, "exam", 0);
      else awardXp(db, args.today, 0, "exam", 0);
      return state(db, args.today);
    }),

  getExamReview: async (args: { id: number }) => {
    const db = loadDb(new Date().toISOString().slice(0, 10));
    const row = db.exams.find((e) => e.id === args.id);
    return { id: args.id, reviewJson: row?.reviewJson ?? null };
  },

  setLastLevel: (args: { today: string; level: number }) =>
    run(args.today, (db) => {
      db.lastLevel = args.level;
      return state(db, args.today);
    }),

  setDailyTarget: (args: { today: string; target: number }) =>
    run(args.today, (db) => {
      db.dailyTarget = args.target;
      return state(db, args.today);
    }),
};
