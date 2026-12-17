import { useRef, useState } from "react";
import { Check, Star, Trophy, X } from "lucide-react";
import {
  ALL_WORDS,
  ENCOURAGEMENTS,
  LESSONS,
  PRAISES,
  wordKey,
  type Word,
} from "./data";
import { SpeakBtn } from "./speech";

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i] as T;
    a[i] = a[j] as T;
    a[j] = tmp;
  }
  return a;
}

export const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)] as T;


// ---------- Quiz engine ----------
export type QKind = "en-bn" | "bn-en" | "fill" | "build";
export interface Question {
  kind: QKind;
  wordKey: string | null;
  prompt: string;
  sub: string;
  options: string[];
  answer: string;
  buildWords?: string[];
}

const ALL_SENTENCES = LESSONS.flatMap((l) => l.sentences);

function makeQuestion(pool: Word[], kinds: QKind[]): Question {
  const kind = pick(kinds);
  if (kind === "build") {
    const s = pick(ALL_SENTENCES);
    const clean = s.en.replace(/[.!?]/g, "");
    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length >= 3 && words.length <= 8) {
      return {
        kind,
        wordKey: null,
        prompt: s.bn,
        sub: "শব্দগুলো সঠিক ক্রমে সাজিয়ে English বাক্য বানাও",
        options: [],
        answer: clean,
        buildWords: shuffle(words),
      };
    }
  }
  const word = pick(pool);
  const others = ALL_WORDS.filter((x) => wordKey(x) !== wordKey(word));
  // Distractor dedupe: সঠিক উত্তরের সমান বা পরস্পর একই লেখা option-এ আসবে না
  const distractors = (values: string[], answer: string): string[] => {
    const seen = new Set([answer.trim().toLowerCase()]);
    const out: string[] = [];
    for (const v of shuffle(values)) {
      const key = v.trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(v);
      if (out.length >= 3) break;
    }
    return out;
  };
  if (kind === "fill") {
    // Word boundary: "art" যেন "party"-র ভেতর থেকে না কাটে
    const blanked = word.example.replace(
      new RegExp(
        `\\b${word.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
        "i",
      ),
      "_____",
    );
    if (blanked !== word.example) {
      const opts = shuffle([
        word.en,
        ...distractors(others.map((x) => x.en), word.en),
      ]);
      return {
        kind,
        wordKey: wordKey(word),
        prompt: blanked,
        sub: `শূন্যস্থানে কোন word বসবে? (${word.exampleBn})`,
        options: opts,
        answer: word.en,
      };
    }
  }
  if (kind === "bn-en") {
    const opts = shuffle([word.en, ...distractors(others.map((x) => x.en), word.en)]);
    return {
      kind: "bn-en",
      wordKey: wordKey(word),
      prompt: word.bn,
      sub: "এর English কোনটি?",
      options: opts,
      answer: word.en,
    };
  }
  const opts = shuffle([word.bn, ...distractors(others.map((x) => x.bn), word.bn)]);
  return {
    kind: "en-bn",
    wordKey: wordKey(word),
    prompt: word.en,
    sub: word.pron
      ? `উচ্চারণ: ${word.pron} · এর বাংলা অর্থ কোনটি?`
      : "এর বাংলা অর্থ কোনটি?",
    options: opts,
    answer: word.bn,
  };
}

export function makeQuiz(pool: Word[], kinds: QKind[], count: number): Question[] {
  const qs: Question[] = [];
  const used = new Set<string>();
  let guard = 0;
  while (qs.length < count && guard < count * 12) {
    guard++;
    const q = makeQuestion(pool, kinds);
    const sig = `${q.kind}:${q.prompt}`;
    if (used.has(sig)) continue;
    used.add(sig);
    qs.push(q);
  }
  return qs;
}

// ---------- Quiz session component ----------
export function QuizSession({
  pool,
  kinds,
  count,
  title,
  onFinish,
  onExit,
  exitLabel = "হোমে ফিরো",
}: {
  pool: Word[];
  kinds: QKind[];
  count: number;
  title: string;
  onFinish: (correctKeys: string[], wrongKeys: string[], correct: number, total: number) => void;
  onExit: () => void;
  exitLabel?: string;
}) {
  const [questions, setQuestions] = useState<Question[]>(() => makeQuiz(pool, kinds, count));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [built, setBuilt] = useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);
  const correctKeys = useRef<string[]>([]);
  const wrongKeys = useRef<string[]>([]);
  const [feedback, setFeedback] = useState("");

  const q = questions[idx];

  const restart = () => {
    setQuestions(makeQuiz(pool, kinds, count));
    setIdx(0);
    setPicked(null);
    setBuilt([]);
    setCorrectCount(0);
    setDone(false);
    correctKeys.current = [];
    wrongKeys.current = [];
  };

  if (done) {
    const xp = correctCount * 5;
    return (
      <div className="pop-in mx-auto max-w-md px-4 pt-10 text-center">
        <div className="bounce-soft mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[var(--amber)] text-white shadow-lg">
          <Trophy size={48} />
        </div>
        <h2 className="font-display text-3xl font-extrabold">Quiz শেষ!</h2>
        <p className="mt-2 text-lg text-[var(--dim)]">
          {questions.length}টার মধ্যে <b className="text-[var(--text)]">{correctCount}টা</b> ঠিক
        </p>
        <p className="font-display mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--surface-alt)] px-5 py-2 text-xl font-bold text-[var(--accent-dark)]">
          <Star size={22} className="text-[var(--amber)]" /> +{xp} XP
        </p>
        <p className="mt-4 text-[var(--dim)]">
          {correctCount === questions.length
            ? "মাশা আল্লাহ, সব ঠিক! তুমি সত্যিই এগিয়ে যাচ্ছ।"
            : "ভুলগুলো 'ভুল word' তালিকায় গেছে — পরে আবার practice হবে।"}
        </p>
        <div className="mt-8 grid gap-3">
          <button
            type="button"
            onClick={restart}
            className="btn-chunky bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
          >
            আবার খেলো (unlimited!)
          </button>
          <button
            type="button"
            onClick={onExit}
            className="btn-chunky bg-[var(--surface)] px-6 py-4 text-lg text-[var(--text)] ring-2 ring-[var(--border)]"
          >
            {exitLabel}
          </button>
        </div>
      </div>
    );
  }

  if (!q) return null;
  const answered = picked !== null;
  const isCorrect = answered && picked === q.answer;

  const answer = (value: string) => {
    if (answered) return;
    setPicked(value);
    const ok = value === q.answer;
    if (ok) {
      setCorrectCount((c) => c + 1);
      setFeedback(pick(PRAISES));
      if (q.wordKey) correctKeys.current.push(q.wordKey);
    } else {
      setFeedback(pick(ENCOURAGEMENTS));
      if (q.wordKey) wrongKeys.current.push(q.wordKey);
    }
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      setDone(true);
      onFinish(correctKeys.current, wrongKeys.current, correctCount, questions.length);
    } else {
      setIdx(idx + 1);
      setPicked(null);
      setBuilt([]);
      setFeedback("");
    }
  };

  const buildPool = q.buildWords ?? [];
  const remainingBuild = buildPool.filter((word, i) => {
    // একই শব্দ একাধিক থাকলেও ঠিকমতো বাদ দিতে index-ভিত্তিক হিসাব
    const usedCount = built.filter((b) => b === word).length;
    const seenBefore = buildPool.slice(0, i + 1).filter((b) => b === word).length;
    return seenBefore > usedCount;
  });

  return (
    <div className="mx-auto max-w-md px-4 pt-4">
      <div className="mb-4 flex items-center gap-3">
        <button
          type="button"
          aria-label="Quiz থেকে বের হও"
          onClick={onExit}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
        >
          <X size={20} />
        </button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-[var(--surface-alt)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
            style={{ width: `${((idx + (answered ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>
        <span className="font-display font-bold text-[var(--dim)]">
          {idx + 1}/{questions.length}
        </span>
      </div>
      <p className="mb-1 text-sm font-semibold text-[var(--dim)]">{title}</p>

      <div key={idx} className="pop-in">
        <div className="card-soft p-6 text-center">
          <p className="text-sm text-[var(--dim)]">{q.sub}</p>
          <div className="mt-2 flex items-center justify-center gap-3">
            <p className="font-display text-3xl font-extrabold leading-snug">{q.prompt}</p>
            {q.kind === "en-bn" && <SpeakBtn text={q.prompt} />}
          </div>
        </div>

        {q.kind === "build" ? (
          <div className="mt-5">
            <div
              aria-label="তোমার বানানো বাক্য"
              className="flex min-h-16 flex-wrap items-center gap-2 rounded-[var(--radius)] border-2 border-dashed border-[var(--border)] bg-[var(--surface)] p-3"
            >
              {built.length === 0 && (
                <span className="text-[var(--dim)]">নিচের শব্দে tap করে বাক্য বানাও…</span>
              )}
              {built.map((word, i) => (
                <button
                  key={`${word}-${i}`}
                  type="button"
                  aria-label={`শব্দ সরাও: ${word}`}
                  disabled={answered}
                  onClick={() => setBuilt(built.filter((_, j) => j !== i))}
                  className="font-display rounded-xl bg-[var(--sky)] px-4 py-2 text-lg font-bold text-white shadow-[0_3px_0_rgba(0,0,0,0.18)]"
                >
                  {word}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {remainingBuild.map((word, i) => (
                <button
                  key={`${word}-${i}`}
                  type="button"
                  aria-label={`শব্দ যোগ করো: ${word}`}
                  disabled={answered}
                  onClick={() => setBuilt([...built, word])}
                  className="font-display rounded-xl bg-[var(--surface)] px-4 py-2.5 text-lg font-bold ring-2 ring-[var(--border)] shadow-[0_3px_0_rgba(0,0,0,0.1)] transition active:translate-y-0.5"
                >
                  {word}
                </button>
              ))}
            </div>
            {!answered && (
              <button
                type="button"
                disabled={built.length === 0}
                onClick={() => answer(built.join(" "))}
                className="btn-chunky mt-6 w-full bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
              >
                উত্তর যাচাই করো
              </button>
            )}
          </div>
        ) : (
          <div className="mt-5 grid gap-3">
            {q.options.map((opt) => {
              const isAnswer = opt === q.answer;
              const isPicked = opt === picked;
              let cls = "bg-[var(--surface)] ring-[var(--border)]";
              if (answered && isAnswer)
                cls = "bg-[var(--surface-alt)] ring-[var(--accent)] text-[var(--accent-dark)]";
              else if (answered && isPicked)
                cls = "bg-red-50 ring-[var(--coral)] text-[var(--coral)] shake-x";
              else if (answered) cls = "bg-[var(--surface)] ring-[var(--border)] opacity-50";
              return (
                <button
                  key={opt}
                  type="button"
                  aria-label={`উত্তর: ${opt}`}
                  disabled={answered}
                  onClick={() => answer(opt)}
                  className={`font-display flex items-center justify-between rounded-2xl px-5 py-4 text-left text-xl font-bold ring-2 shadow-[0_3px_0_rgba(0,0,0,0.08)] transition active:translate-y-0.5 ${cls}`}
                >
                  <span>{opt}</span>
                  {answered && isAnswer && <Check size={24} />}
                  {answered && isPicked && !isAnswer && <X size={24} />}
                </button>
              );
            })}
          </div>
        )}

        {answered && (
          <div
            role="status"
            className={`pop-in mt-5 rounded-[var(--radius)] p-5 ${
              isCorrect
                ? "bg-[var(--surface-alt)] text-[var(--accent-dark)]"
                : "bg-orange-50 text-orange-800 dark:bg-orange-950 dark:text-orange-200"
            }`}
          >
            <p className="font-display text-lg font-bold">{feedback}</p>
            {!isCorrect && (
              <p className="mt-1">
                সঠিক উত্তর: <b>{q.answer}</b>
              </p>
            )}
            <button
              type="button"
              onClick={next}
              className="btn-chunky mt-4 w-full bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
            >
              {idx + 1 >= questions.length ? "ফলাফল দেখো" : "পরের প্রশ্ন"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

