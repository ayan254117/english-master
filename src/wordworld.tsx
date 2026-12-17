import { useMemo, useRef, useState } from "react";
import {
  Activity,
  Apple,
  Bird,
  Brain,
  Briefcase,
  Building2,
  CalendarDays,
  Car,
  Carrot,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  CloudSun,
  CookingPot,
  Fish,
  Flower2,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers,
  Medal,
  Music,
  Palette,
  PawPrint,
  PersonStanding,
  RotateCcw,
  Search,
  Shirt,
  Shuffle,
  Smartphone,
  Smile,
  Sofa,
  Sparkles,
  TreePine,
  Trophy,
  Users,
  UtensilsCrossed,
  Wrench,
  X,
} from "lucide-react";
import {
  TOTAL_CATEGORY_WORDS,
  UNIQUE_CATEGORY_WORDS,
  WORD_CATEGORIES,
  categoryWordKey,
  type WordCategory,
} from "./categoryWords";
import { shuffle } from "./quiz";
import { AccentSpeedPicker, SpeakBtn, type Accent } from "./speech";

// শব্দের জগৎ (Word World) — ৩০টা heading, প্রতিটাতে ১০৫টা word:
// English + বাংলা উচ্চারণ + বাংলা অর্থ, শোনার বোতাম, search, শেখার চিহ্ন,
// heading অনুযায়ী quiz আর flashcard।

const CATEGORY_ICONS: Record<string, typeof PawPrint> = {
  Animals: PawPrint,
  Birds: Bird,
  Fish: Fish,
  Fruits: Apple,
  Vegetables: Carrot,
  Flowers: Flower2,
  "Trees & Plants": TreePine,
  "Body Parts": PersonStanding,
  "Family & People": Users,
  "Home & Furniture": Sofa,
  Kitchen: CookingPot,
  "Food & Drinks": UtensilsCrossed,
  Clothes: Shirt,
  "Colors & Shapes": Palette,
  "Numbers & Time": Clock,
  "Days Months & Seasons": CalendarDays,
  "Weather & Nature": CloudSun,
  Transport: Car,
  "Places in Town": Building2,
  "School & Office": GraduationCap,
  "Jobs & Professions": Briefcase,
  Tools: Wrench,
  Electronics: Smartphone,
  "Sports & Games": Medal,
  "Music & Art": Music,
  "Health & Medicine": HeartPulse,
  Emotions: Smile,
  "Actions & Verbs": Activity,
  Adjectives: Sparkles,
  "Country & World": Globe,
};

const bnNum = (n: number) => n.toLocaleString("bn-BD");

type WordTuple = [string, string, string];

interface WordWorldProps {
  learnedKeys: string[];
  onToggleLearned: (key: string, learned: boolean) => void;
  /** quiz শেষে ঠিক উত্তরের সংখ্যা — XP দেওয়ার জন্য */
  recordQuiz: (correct: number) => void;
}

function learnedCountIn(category: WordCategory, learned: Set<string>): number {
  return category.words.filter(([en]) =>
    learned.has(categoryWordKey(category.name, en)),
  ).length;
}

function ProgressBar({ done, total, color }: { done: number; total: number; color?: string }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <div
      className="h-2.5 overflow-hidden rounded-full bg-[var(--surface-alt)]"
      role="progressbar"
      aria-valuenow={done}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-label={`${bnNum(done)} / ${bnNum(total)} word শেখা হয়েছে`}
    >
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${pct}%`, background: color ?? "var(--accent)" }}
      />
    </div>
  );
}

function WordRow({
  category,
  word,
  index,
  learned,
  accent,
  rate,
  onToggleLearned,
}: {
  category: WordCategory;
  word: WordTuple;
  index?: number;
  learned: boolean;
  accent: Accent;
  rate: number;
  onToggleLearned: (key: string, learned: boolean) => void;
}) {
  const [en, pron, bn] = word;
  const key = categoryWordKey(category.name, en);
  return (
    <div
      className={`card-soft flex min-w-0 items-center gap-2.5 p-3.5 ${
        learned ? "border-[var(--accent)]" : ""
      }`}
    >
      {index !== undefined && (
        <span className="w-7 shrink-0 text-center text-sm font-bold text-[var(--dim)]">
          {bnNum(index + 1)}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="font-display break-words text-xl font-extrabold leading-tight">
          {en}
          <span className="ml-2 align-middle text-sm font-semibold text-[var(--sky)]">
            {pron}
          </span>
        </p>
        <p className="break-words font-semibold">{bn}</p>
      </div>
      <SpeakBtn text={en} accent={accent} rate={rate} />
      <button
        type="button"
        aria-pressed={learned}
        aria-label={
          learned
            ? `${en} — শেখা বাতিল করো`
            : `${en} — শিখেছি বলে চিহ্ন দাও`
        }
        onClick={() => onToggleLearned(key, !learned)}
        className={`font-display flex w-[92px] shrink-0 items-center justify-center gap-1 rounded-full px-2 py-2.5 text-sm font-bold ring-2 transition ${
          learned
            ? "bg-[var(--accent)] text-[var(--on-accent)] ring-[var(--accent)]"
            : "bg-[var(--surface)] text-[var(--dim)] ring-[var(--border)]"
        }`}
      >
        {learned ? (
          <>
            <Check size={16} /> শিখেছি
          </>
        ) : (
          "শেখা বাকি"
        )}
      </button>
    </div>
  );
}

// ---------- Heading অনুযায়ী ছোট quiz ----------
interface CategoryQuestion {
  word: WordTuple;
  direction: "en-bn" | "bn-en";
  options: WordTuple[];
}

function makeCategoryQuiz(category: WordCategory, count = 10): CategoryQuestion[] {
  return shuffle(category.words)
    .slice(0, count)
    .map((word, i) => {
      const direction = i % 2 === 0 ? "en-bn" : "bn-en";
      const shown = (w: WordTuple) => (direction === "en-bn" ? w[2] : w[0]);
      const distractors: WordTuple[] = [];
      for (const cand of shuffle(category.words)) {
        if (distractors.length >= 3) break;
        if (shown(cand) === shown(word)) continue;
        if (distractors.some((d) => shown(d) === shown(cand))) continue;
        distractors.push(cand);
      }
      return { word, direction, options: shuffle([word, ...distractors]) };
    });
}

function CategoryQuiz({
  category,
  accent,
  rate,
  recordQuiz,
  onExit,
}: {
  category: WordCategory;
  accent: Accent;
  rate: number;
  recordQuiz: (correct: number) => void;
  onExit: () => void;
}) {
  const [round, setRound] = useState(0);
  const questions = useMemo(
    () => makeCategoryQuiz(category),
    // round বদলালে নতুন প্রশ্ন
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [category, round],
  );
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<WordTuple | null>(null);
  const [score, setScore] = useState(0);
  const recorded = useRef(false);

  const question = questions[idx];
  const finished = idx >= questions.length;

  const restart = () => {
    recorded.current = false;
    setIdx(0);
    setPicked(null);
    setScore(0);
    setRound(round + 1);
  };

  if (finished || !question) {
    return (
      <div className="pop-in mx-auto max-w-md px-4 pt-10 text-center">
        <div
          className="bounce-soft mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full text-white shadow-lg"
          style={{ background: category.color }}
        >
          <Trophy size={48} />
        </div>
        <h2 className="font-display text-3xl font-extrabold">
          {category.name} quiz শেষ!
        </h2>
        <p className="mt-3 text-lg text-[var(--dim)]">
          তুমি পেয়েছ{" "}
          <b className="text-[var(--text)]">
            {bnNum(score)} / {bnNum(questions.length)}
          </b>{" "}
          · +{bnNum(score * 5)} XP
          <br />
          {score >= 8
            ? "মাশা আল্লাহ, দারুণ!"
            : score >= 5
              ? "খুব ভালো! আরেকবার খেললেই আরও পাকা হবে।"
              : "ভালো চেষ্টা! word-গুলো আবার দেখে নাও, তারপর আবার খেলো।"}
        </p>
        <div className="mt-8 grid gap-3">
          <button
            type="button"
            onClick={restart}
            className="btn-chunky flex items-center justify-center gap-2 bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
          >
            <RotateCcw size={20} /> আবার খেলো (নতুন প্রশ্ন)
          </button>
          <button
            type="button"
            onClick={onExit}
            className="btn-chunky bg-[var(--surface)] px-6 py-4 text-lg ring-2 ring-[var(--border)]"
          >
            {category.name}-এ ফিরো
          </button>
        </div>
      </div>
    );
  }

  const [en, pron, bn] = question.word;
  const isCorrect = (opt: WordTuple) =>
    question.direction === "en-bn" ? opt[2] === bn : opt[0] === en;

  return (
    <div className="mx-auto max-w-md px-4 pt-4">
      <div className="mb-4 flex items-center gap-3">
        <button
          type="button"
          aria-label="Quiz থেকে বের হও"
          onClick={onExit}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
        >
          <X size={20} />
        </button>
        <div className="flex-1">
          <ProgressBar done={idx} total={questions.length} color={category.color} />
        </div>
        <span className="shrink-0 text-sm font-bold text-[var(--dim)]">
          {bnNum(idx + 1)} / {bnNum(questions.length)}
        </span>
      </div>

      <p className="text-sm font-semibold text-[var(--dim)]">
        {category.name} ({category.nameBn}) quiz
      </p>
      <div className="card-soft pop-in mt-3 p-6 text-center" key={`${round}-${idx}`}>
        {question.direction === "en-bn" ? (
          <>
            <p className="font-display break-words text-4xl font-extrabold">{en}</p>
            <p className="mt-1.5 text-lg font-semibold text-[var(--sky)]">{pron}</p>
            <div className="mt-3 flex justify-center">
              <SpeakBtn text={en} accent={accent} rate={rate} />
            </div>
            <p className="mt-3 font-medium text-[var(--dim)]">এর বাংলা অর্থ কোনটা?</p>
          </>
        ) : (
          <>
            <p className="font-display break-words text-4xl font-extrabold">{bn}</p>
            <p className="mt-3 font-medium text-[var(--dim)]">
              এর English কোনটা?
            </p>
          </>
        )}
      </div>

      <div className="mt-4 grid gap-3">
        {question.options.map((opt) => {
          const correct = isCorrect(opt);
          const chosen = picked === opt;
          const label = question.direction === "en-bn" ? opt[2] : opt[0];
          const sub = question.direction === "en-bn" ? null : opt[1];
          let cls = "bg-[var(--surface)] ring-[var(--border)]";
          if (picked && correct) cls = "bg-[var(--accent)] text-[var(--on-accent)] ring-[var(--accent)]";
          else if (picked && chosen) cls = "bg-[var(--coral)] text-white ring-[var(--coral)]";
          else if (picked) cls = "bg-[var(--surface)] ring-[var(--border)] opacity-60";
          return (
            <button
              key={opt[0]}
              type="button"
              disabled={picked !== null}
              aria-label={`উত্তর: ${label}`}
              onClick={() => {
                setPicked(opt);
                if (correct) setScore(score + 1);
              }}
              className={`font-display rounded-[18px] px-5 py-4 text-left text-xl font-bold ring-2 transition ${cls}`}
            >
              {label}
              {sub && (
                <span className="ml-2 align-middle text-sm font-semibold opacity-80">
                  {sub}
                </span>
              )}
              {picked && correct && <Check size={22} className="float-right" />}
              {picked && chosen && !correct && <X size={22} className="float-right" />}
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="pop-in mt-4">
          <p
            role="status"
            className={`rounded-2xl p-4 text-center font-semibold ${
              isCorrect(picked)
                ? "bg-[var(--surface-alt)] text-[var(--accent-dark)]"
                : "bg-orange-50 text-orange-800 dark:bg-orange-950 dark:text-orange-200"
            }`}
          >
            {isCorrect(picked) ? "মাশা আল্লাহ, ঠিক! " : "কোনো সমস্যা নেই, ভুল থেকেই শেখা হয়। "}
            <b>
              {en} ({pron}) = {bn}
            </b>
          </p>
          <button
            type="button"
            onClick={() => {
              const next = idx + 1;
              setPicked(null);
              setIdx(next);
              if (next >= questions.length && !recorded.current) {
                recorded.current = true;
                recordQuiz(score);
              }
            }}
            className="btn-chunky mt-3 flex w-full items-center justify-center gap-1 bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
          >
            {idx + 1 >= questions.length ? "Result দেখো" : "পরের প্রশ্ন"}{" "}
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
}

// ---------- Heading অনুযায়ী flashcard ----------
function CategoryCards({
  category,
  learned,
  accent,
  rate,
  onToggleLearned,
  onExit,
}: {
  category: WordCategory;
  learned: Set<string>;
  accent: Accent;
  rate: number;
  onToggleLearned: (key: string, learned: boolean) => void;
  onExit: () => void;
}) {
  const [order, setOrder] = useState<WordTuple[]>(() => shuffle(category.words));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const word = order[idx % order.length] as WordTuple;
  const [en, pron, bn] = word;
  const isLearned = learned.has(categoryWordKey(category.name, en));

  const move = (delta: number) => {
    setIdx((idx + delta + order.length) % order.length);
    setFlipped(false);
  };

  return (
    <div className="mx-auto max-w-md px-4 pt-4">
      <div className="mb-4 flex items-center gap-3">
        <button
          type="button"
          aria-label="Flashcard থেকে বের হও"
          onClick={onExit}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
        >
          <ChevronLeft size={22} />
        </button>
        <div>
          <h2 className="font-display text-2xl font-extrabold leading-tight">
            {category.name} flashcard
          </h2>
          <p className="text-sm text-[var(--dim)]">
            Card-এ tap করলেই অর্থ দেখবে · {bnNum((idx % order.length) + 1)} /{" "}
            {bnNum(order.length)}
          </p>
        </div>
      </div>

      <div className="flip-wrap h-72">
        <button
          type="button"
          aria-label={flipped ? `অর্থ: ${bn}` : `Word: ${en}. অর্থ দেখতে tap করো`}
          onClick={() => setFlipped(!flipped)}
          className="block h-full w-full text-left"
        >
          <div className={`flip-inner h-full ${flipped ? "flipped" : ""}`}>
            <div className="flip-face card-soft flex flex-col items-center justify-center p-6 text-center">
              <p className="font-display break-words text-4xl font-extrabold">{en}</p>
              <p className="mt-2 text-lg font-semibold text-[var(--sky)]">{pron}</p>
              <p className="mt-6 text-sm text-[var(--dim)]">অর্থ দেখতে tap করো</p>
            </div>
            <div
              className="flip-face flip-back flex flex-col items-center justify-center rounded-[var(--radius)] border-2 p-6 text-center"
              style={{ borderColor: category.color, background: "var(--surface-alt)" }}
            >
              <p className="font-display break-words text-3xl font-extrabold">{bn}</p>
              <p className="mt-3 text-lg font-medium">
                {en} <span className="text-[var(--sky)]">({pron})</span>
              </p>
            </div>
          </div>
        </button>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <SpeakBtn text={en} accent={accent} rate={rate} label={`উচ্চারণ শোনো: ${en}`} />
        <button
          type="button"
          aria-label="Card এলোমেলো করো"
          onClick={() => {
            setOrder(shuffle(category.words));
            setIdx(0);
            setFlipped(false);
          }}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
        >
          <Shuffle size={20} />
        </button>
        <button
          type="button"
          aria-pressed={isLearned}
          aria-label={
            isLearned ? `${en} — শেখা বাতিল করো` : `${en} — শিখেছি বলে চিহ্ন দাও`
          }
          onClick={() =>
            onToggleLearned(categoryWordKey(category.name, en), !isLearned)
          }
          className={`font-display flex items-center gap-1 rounded-full px-4 py-2.5 font-bold ring-2 transition ${
            isLearned
              ? "bg-[var(--accent)] text-[var(--on-accent)] ring-[var(--accent)]"
              : "bg-[var(--surface)] text-[var(--dim)] ring-[var(--border)]"
          }`}
        >
          {isLearned ? (
            <>
              <Check size={18} /> শিখেছি
            </>
          ) : (
            "শেখা বাকি"
          )}
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => move(-1)}
          className="btn-chunky flex items-center justify-center gap-1 bg-[var(--surface)] px-4 py-4 text-lg ring-2 ring-[var(--border)]"
        >
          <ChevronLeft size={22} /> আগের card
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          className="btn-chunky flex items-center justify-center gap-1 bg-[var(--accent)] px-4 py-4 text-lg text-[var(--on-accent)]"
        >
          পরের card <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}

// ---------- মূল screen ----------
type Mode = "grid" | "category" | "quiz" | "cards";

export function WordWorldView({ learnedKeys, onToggleLearned, recordQuiz }: WordWorldProps) {
  const [mode, setMode] = useState<Mode>("grid");
  const [categoryName, setCategoryName] = useState<string>(WORD_CATEGORIES[0]?.name ?? "Animals");
  const [accent, setAccent] = useState<Accent>("en-US");
  const [rate, setRate] = useState(0.75);
  const [globalQuery, setGlobalQuery] = useState("");
  const [categoryQuery, setCategoryQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "todo" | "done">("all");

  const learned = useMemo(() => new Set(learnedKeys), [learnedKeys]);
  const category =
    WORD_CATEGORIES.find((c) => c.name === categoryName) ?? (WORD_CATEGORIES[0] as WordCategory);
  const totalLearned = learnedKeys.length;

  const openCategory = (name: string) => {
    setCategoryName(name);
    setCategoryQuery("");
    setFilter("all");
    setMode("category");
    window.scrollTo({ top: 0 });
  };

  const globalResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return null;
    const hits: { category: WordCategory; word: WordTuple }[] = [];
    for (const cat of WORD_CATEGORIES) {
      const catMatch =
        cat.name.toLowerCase().includes(q) || cat.nameBn.includes(globalQuery.trim());
      for (const word of cat.words) {
        if (
          catMatch ||
          word[0].toLowerCase().includes(q) ||
          word[1].includes(globalQuery.trim()) ||
          word[2].includes(globalQuery.trim())
        ) {
          hits.push({ category: cat, word });
        }
      }
    }
    return hits;
  }, [globalQuery]);

  if (mode === "quiz") {
    return (
      <CategoryQuiz
        key={`quiz-${category.name}`}
        category={category}
        accent={accent}
        rate={rate}
        recordQuiz={recordQuiz}
        onExit={() => setMode("category")}
      />
    );
  }
  if (mode === "cards") {
    return (
      <CategoryCards
        key={`cards-${category.name}`}
        category={category}
        learned={learned}
        accent={accent}
        rate={rate}
        onToggleLearned={onToggleLearned}
        onExit={() => setMode("category")}
      />
    );
  }

  if (mode === "category") {
    const done = learnedCountIn(category, learned);
    const Icon = CATEGORY_ICONS[category.name] ?? Sparkles;
    const q = categoryQuery.trim().toLowerCase();
    const visible = category.words
      .map((word, i) => ({ word, i }))
      .filter(({ word }) => {
        const isLearned = learned.has(categoryWordKey(category.name, word[0]));
        if (filter === "done" && !isLearned) return false;
        if (filter === "todo" && isLearned) return false;
        if (!q) return true;
        return (
          word[0].toLowerCase().includes(q) ||
          word[1].includes(categoryQuery.trim()) ||
          word[2].includes(categoryQuery.trim())
        );
      });

    return (
      <div className="mx-auto max-w-md px-4 pt-4 md:max-w-2xl">
        <div
          className="overflow-hidden rounded-[28px] p-5 text-white shadow-[0_6px_0_rgba(0,0,0,0.15)]"
          style={{ background: category.color }}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="সব heading-এ ফিরো"
              onClick={() => {
                setMode("grid");
                window.scrollTo({ top: 0 });
              }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 text-white"
            >
              <ChevronLeft size={24} />
            </button>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20">
              <Icon size={26} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display break-words text-3xl font-extrabold leading-tight">
                {category.name}
              </h2>
              <p className="font-display font-semibold opacity-90">
                {category.nameBn} · {bnNum(category.words.length)}টা word
              </p>
            </div>
          </div>
          <div className="mt-4 rounded-2xl bg-white/15 p-3.5">
            <div className="flex justify-between text-sm font-bold">
              <span>শেখা হয়েছে</span>
              <span>
                {bnNum(done)} / {bnNum(category.words.length)}
              </span>
            </div>
            <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-white transition-all duration-500"
                style={{ width: `${Math.round((done / category.words.length) * 100)}%` }}
              />
            </div>
            {done === category.words.length && (
              <p className="mt-2 font-bold">মাশা আল্লাহ! এই heading-এর সব word শেখা শেষ!</p>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setMode("quiz");
                window.scrollTo({ top: 0 });
              }}
              className="btn-chunky flex items-center justify-center gap-2 bg-white px-4 py-3.5 text-lg"
              style={{ color: category.color }}
            >
              <Brain size={22} /> Quiz খেলো
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("cards");
                window.scrollTo({ top: 0 });
              }}
              className="btn-chunky flex items-center justify-center gap-2 bg-white px-4 py-3.5 text-lg"
              style={{ color: category.color }}
            >
              <Layers size={22} /> Flashcard
            </button>
          </div>
        </div>

        <div className="mt-4">
          <AccentSpeedPicker accent={accent} setAccent={setAccent} rate={rate} setRate={setRate} />
        </div>

        <label className="card-soft mt-4 flex items-center gap-2.5 px-4 py-1">
          <Search size={20} className="shrink-0 text-[var(--dim)]" />
          <span className="sr-only">{category.name}-এর মধ্যে word খোঁজো</span>
          <input
            type="search"
            value={categoryQuery}
            onChange={(e) => setCategoryQuery(e.target.value)}
            placeholder={`${category.name}-এর মধ্যে খোঁজো…`}
            aria-label={`${category.name}-এর মধ্যে word খোঁজো`}
            className="min-w-0 flex-1 bg-transparent py-2.5 font-medium outline-none"
          />
          {categoryQuery && (
            <button
              type="button"
              aria-label="Search মুছে ফেলো"
              onClick={() => setCategoryQuery("")}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--dim)]"
            >
              <X size={18} />
            </button>
          )}
        </label>

        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Word ছাঁকনি">
          {(
            [
              { id: "all", label: `সব (${bnNum(category.words.length)})` },
              { id: "todo", label: `শেখা বাকি (${bnNum(category.words.length - done)})` },
              { id: "done", label: `শিখেছি (${bnNum(done)})` },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`font-display rounded-full px-4 py-2 font-bold ring-2 transition ${
                filter === f.id
                  ? "bg-[var(--accent)] text-[var(--on-accent)] ring-[var(--accent)]"
                  : "bg-[var(--surface)] ring-[var(--border)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="card-soft mt-5 p-8 text-center">
            <Search className="mx-auto text-[var(--dim)]" size={36} />
            <p className="font-display mt-3 text-xl font-bold">কোনো word পাওয়া যায়নি</p>
            <p className="mt-1 text-[var(--dim)]">
              {filter === "done"
                ? "এখনো কোনোটা শেখা বলে চিহ্ন দাওনি — word শিখে “শেখা বাকি” বোতামে চাপ দাও।"
                : "অন্য বানানে খুঁজে দেখো, অথবা search মুছে ফেলো।"}
            </p>
          </div>
        ) : (
          <div className="mt-4 grid gap-2.5 [&>*]:min-w-0 md:grid-cols-2">
            {visible.map(({ word, i }) => (
              <WordRow
                key={word[0]}
                category={category}
                word={word}
                index={i}
                learned={learned.has(categoryWordKey(category.name, word[0]))}
                accent={accent}
                rate={rate}
                onToggleLearned={onToggleLearned}
              />
            ))}
          </div>
        )}
        <p className="mt-5 pb-2 text-center text-sm text-[var(--dim)]">
          প্রতিটি word শুনে জোরে জোরে বলো, শেখা হলে চিহ্ন দাও — প্রথমবার শিখলেই +১ XP।
        </p>
      </div>
    );
  }

  // ---------- Heading grid ----------
  return (
    <div className="mx-auto max-w-md px-4 pt-5 md:max-w-3xl">
      <h2 className="font-display text-3xl font-extrabold">শব্দের জগৎ</h2>
      <p className="mt-1 text-[var(--dim)]">
        {bnNum(WORD_CATEGORIES.length)}টা heading, প্রতিটাতে{" "}
        {bnNum(WORD_CATEGORIES[0]?.words.length ?? 105)}টা করে — মোট{" "}
        {bnNum(TOTAL_CATEGORY_WORDS)}টা word — এর মধ্যে আলাদা English word{" "}
        {bnNum(UNIQUE_CATEGORY_WORDS)}টা (কিছু word, যেমন Teacher, একাধিক
        heading-এ আসে)। English, বাংলা উচ্চারণ আর বাংলা অর্থসহ। যেটা খুশি খুলে
        শেখা শুরু করো!
      </p>

      <div className="card-soft mt-4 p-4">
        <div className="flex justify-between font-bold">
          <span>সব মিলিয়ে শেখা হয়েছে</span>
          <span>
            {bnNum(totalLearned)} / {bnNum(TOTAL_CATEGORY_WORDS)}
          </span>
        </div>
        <div className="mt-2">
          <ProgressBar done={totalLearned} total={TOTAL_CATEGORY_WORDS} />
        </div>
      </div>

      <div className="mt-4">
        <AccentSpeedPicker accent={accent} setAccent={setAccent} rate={rate} setRate={setRate} />
      </div>

      <label className="card-soft mt-4 flex items-center gap-2.5 px-4 py-1">
        <Search size={20} className="shrink-0 text-[var(--dim)]" />
        <span className="sr-only">সব word-এর মধ্যে খোঁজো</span>
        <input
          type="search"
          value={globalQuery}
          onChange={(e) => setGlobalQuery(e.target.value)}
          placeholder="সব word খোঁজো — English বা বাংলা…"
          aria-label="সব word-এর মধ্যে খোঁজো"
          className="min-w-0 flex-1 bg-transparent py-2.5 font-medium outline-none"
        />
        {globalQuery && (
          <button
            type="button"
            aria-label="Search মুছে ফেলো"
            onClick={() => setGlobalQuery("")}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--dim)]"
          >
            <X size={18} />
          </button>
        )}
      </label>

      {globalResults ? (
        <div className="mt-4">
          <p className="font-bold text-[var(--dim)]">
            “{globalQuery.trim()}” — {bnNum(globalResults.length)}টা word পাওয়া গেছে
            {globalResults.length > 120 &&
              ` (প্রথম ${bnNum(120)}টা দেখাচ্ছি, আরও নির্দিষ্ট করে খোঁজো)`}
          </p>
          {globalResults.length === 0 ? (
            <div className="card-soft mt-3 p-8 text-center">
              <Search className="mx-auto text-[var(--dim)]" size={36} />
              <p className="font-display mt-3 text-xl font-bold">কোনো word পাওয়া যায়নি</p>
              <p className="mt-1 text-[var(--dim)]">অন্য বানানে খুঁজে দেখো।</p>
            </div>
          ) : (
            <div className="mt-3 grid gap-2.5 [&>*]:min-w-0 md:grid-cols-2">
              {globalResults.slice(0, 120).map(({ category: cat, word }) => (
                <div key={`${cat.name}:${word[0]}`} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => openCategory(cat.name)}
                    aria-label={`${cat.name} heading খোলো`}
                    className="mb-1 ml-1 text-xs font-bold"
                    style={{ color: cat.color }}
                  >
                    {cat.name} · {cat.nameBn}
                  </button>
                  <WordRow
                    category={cat}
                    word={word}
                    learned={learned.has(categoryWordKey(cat.name, word[0]))}
                    accent={accent}
                    rate={rate}
                    onToggleLearned={onToggleLearned}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
          {WORD_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.name] ?? Sparkles;
            const done = learnedCountIn(cat, learned);
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => openCategory(cat.name)}
                aria-label={`${cat.name} (${cat.nameBn}) — ${bnNum(cat.words.length)}টা word, ${bnNum(done)}টা শেখা হয়েছে`}
                className="card-soft p-4 text-left transition active:scale-[0.98]"
              >
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full text-white"
                  style={{ background: cat.color }}
                >
                  <Icon size={24} />
                </span>
                <span className="font-display mt-2.5 block break-words text-lg font-extrabold leading-tight">
                  {cat.name}
                </span>
                <span className="block text-sm font-semibold text-[var(--dim)]">
                  {cat.nameBn} · {bnNum(cat.words.length)}টা word
                </span>
                <span className="mt-2.5 block">
                  <ProgressBar done={done} total={cat.words.length} color={cat.color} />
                </span>
                <span className="mt-1.5 block text-xs font-bold text-[var(--dim)]">
                  {done === cat.words.length
                    ? "সব শেখা শেষ!"
                    : `${bnNum(done)}টা শিখেছ`}
                </span>
              </button>
            );
          })}
        </div>
      )}
      <p className="mt-5 pb-2 text-center text-sm text-[var(--dim)]">
        প্রতিদিন একটা heading থেকে অল্প অল্প করে শেখো — শোনো, বলো, চিহ্ন দাও।
      </p>
    </div>
  );
}
