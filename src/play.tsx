// ENGLISH MASTER — Play (quiz + flashcard) আর Voice practice।
// আলাদা module যাতে Level 6–30-এর ভারী content Home-এর সঙ্গে না এসে
// Play/Voice খুললেই lazy load হয়।

import { useMemo, useState } from "react";
import {
  Brain,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { api, type ApiResponse } from "./api";
import { WORD_TYPE_LABEL, wordKey, type Word, type WordType } from "./data";
import { ALL_LEVEL_WORDS, LEVEL_CONTENT } from "./levels";
import { QuizSession, shuffle, type QKind } from "./quiz";
import {
  AccentSpeedPicker,
  SpeakBtn,
  SpeakingPractice,
  type Accent,
} from "./speech";

type State = ApiResponse<typeof api, "getState">;

// ---------- Flashcards ----------
function Flashcards({
  state,
  onSetStatus,
}: {
  state: State;
  onSetStatus: (key: string, status: "known" | "learning") => void;
}) {
  const [filter, setFilter] = useState<string>("all");
  const [order, setOrder] = useState<Word[]>(() => shuffle(ALL_LEVEL_WORDS));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const statusOf = useMemo(() => {
    const map = new Map<string, string>();
    for (const ws of state.wordStates) map.set(ws.key, ws.status);
    return map;
  }, [state.wordStates]);

  const pool = useMemo(() => {
    if (filter === "all") return order;
    if (filter === "office") return order.filter((x) => x.office);
    if (filter === "mistake")
      return order.filter((x) => statusOf.get(wordKey(x)) === "mistake");
    return order.filter((x) => x.type === (filter as WordType));
  }, [filter, order, statusOf]);

  const word = pool[idx % Math.max(pool.length, 1)];
  const filters: { id: string; label: string }[] = [
    { id: "all", label: `সব (${ALL_LEVEL_WORDS.length})` },
    { id: "noun", label: "Noun" },
    { id: "verb", label: "Verb" },
    { id: "adjective", label: "Adjective" },
    { id: "adverb", label: "Adverb" },
    { id: "phrasal", label: "Phrasal" },
    { id: "idiom", label: "Idiom" },
    { id: "phrase", label: "Phrase" },
    { id: "office", label: "অফিসের word" },
    { id: "mistake", label: "ভুল word" },
  ];

  return (
    <div className="mx-auto max-w-md px-4 pt-4">
      <h2 className="font-display text-2xl font-extrabold">Flashcard</h2>
      <p className="mt-1 text-[var(--dim)]">
        Card-এ tap করলেই অর্থ দেখবে। জানা word-কে "পারি" বলো, না জানলে "শিখছি"।
      </p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Word-এর ধরন বেছে নাও">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => {
              setFilter(f.id);
              setIdx(0);
              setFlipped(false);
            }}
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

      {pool.length === 0 || !word ? (
        <div className="card-soft mt-6 p-8 text-center">
          <Sparkles className="mx-auto text-[var(--amber)]" size={40} />
          <p className="font-display mt-3 text-xl font-bold">এখানে এখন কোনো word নেই</p>
          <p className="mt-1 text-[var(--dim)]">
            {filter === "mistake"
              ? "মাশা আল্লাহ! ভুল word নেই। Quiz খেললে ভুলগুলো এখানে আসবে।"
              : "অন্য ধরন বেছে নাও।"}
          </p>
        </div>
      ) : (
        <>
          <p className="mt-5 text-center text-sm font-semibold text-[var(--dim)]">
            {(idx % pool.length) + 1} / {pool.length} · {WORD_TYPE_LABEL[word.type]}
            {word.office ? " · অফিস" : ""}
            {statusOf.get(wordKey(word)) === "known" ? " · পারি ✓" : ""}
          </p>
          <div className="flip-wrap mt-2 h-72">
            <button
              type="button"
              aria-label={flipped ? `অর্থ: ${word.bn}` : `Word: ${word.en}. অর্থ দেখতে tap করো`}
              onClick={() => setFlipped(!flipped)}
              className="block h-full w-full text-left"
            >
              <div className={`flip-inner h-full ${flipped ? "flipped" : ""}`}>
                <div className="flip-face card-soft flex flex-col items-center justify-center p-6 text-center">
                  <p className="font-display text-4xl font-extrabold">{word.en}</p>
                  {word.pron ? (
                    <p className="mt-2 text-lg font-semibold text-[var(--sky)]">{word.pron}</p>
                  ) : (
                    <p className="mt-2 text-lg font-semibold text-[var(--sky)]">
                      {word.typeLabel ?? WORD_TYPE_LABEL[word.type]}
                    </p>
                  )}
                  <p className="mt-6 text-sm text-[var(--dim)]">অর্থ দেখতে tap করো</p>
                </div>
                <div className="flip-face flip-back flex flex-col items-center justify-center rounded-[var(--radius)] border-2 border-[var(--accent)] bg-[var(--surface-alt)] p-6 text-center">
                  <p className="font-display text-3xl font-extrabold text-[var(--accent-dark)]">
                    {word.bn}
                  </p>
                  <p className="mt-3 text-lg font-medium">{word.example}</p>
                  <p className="text-[var(--dim)]">{word.exampleBn}</p>
                </div>
              </div>
            </button>
          </div>
          <div className="mt-4 flex items-center justify-center gap-3">
            <SpeakBtn text={word.en} label={`উচ্চারণ শোনো: ${word.en}`} />
            <button
              type="button"
              aria-label="Word এলোমেলো করো"
              onClick={() => {
                setOrder(shuffle(ALL_LEVEL_WORDS));
                setIdx(0);
                setFlipped(false);
              }}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
            >
              <Shuffle size={20} />
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                onSetStatus(wordKey(word), "learning");
                setFlipped(false);
                setIdx(idx + 1);
              }}
              className="btn-chunky bg-[var(--amber)] px-4 py-4 text-lg text-white"
            >
              শিখছি
            </button>
            <button
              type="button"
              onClick={() => {
                onSetStatus(wordKey(word), "known");
                setFlipped(false);
                setIdx(idx + 1);
              }}
              className="btn-chunky bg-[var(--accent)] px-4 py-4 text-lg text-[var(--on-accent)]"
            >
              পারি! (+2 XP)
            </button>
          </div>
          <div className="mt-3 flex justify-between">
            <button
              type="button"
              aria-label="আগের card"
              onClick={() => {
                setIdx(Math.max(0, idx - 1));
                setFlipped(false);
              }}
              className="flex items-center gap-1 rounded-full px-4 py-2 font-bold text-[var(--dim)]"
            >
              <ChevronLeft size={20} /> আগে
            </button>
            <button
              type="button"
              aria-label="পরের card"
              onClick={() => {
                setIdx(idx + 1);
                setFlipped(false);
              }}
              className="flex items-center gap-1 rounded-full px-4 py-2 font-bold text-[var(--dim)]"
            >
              পরে <ChevronRight size={20} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ---------- Quiz setup ----------
export function QuizView({
  state,
  recordQuiz,
  goHome,
}: {
  state: State;
  recordQuiz: (ck: string[], wk: string[], correct: number) => void;
  goHome: () => void;
}) {
  const [mode, setMode] = useState<string | null>(null);
  const mistakeWords = ALL_LEVEL_WORDS.filter((x) =>
    state.wordStates.some((s) => s.key === wordKey(x) && s.status === "mistake"),
  );

  const modes: { id: string; title: string; desc: string; pool: Word[]; kinds: QKind[] }[] = [
    {
      id: "mix",
      title: "সব মিশিয়ে",
      desc: "Word, শূন্যস্থান, বাক্য বানানো — সব ধরনের প্রশ্ন",
      pool: ALL_LEVEL_WORDS,
      kinds: ["en-bn", "bn-en", "fill", "build"],
    },
    {
      id: "words",
      title: "শুধু Word",
      desc: "বাংলা ↔ English অর্থ ঝালাই",
      pool: ALL_LEVEL_WORDS,
      kinds: ["en-bn", "bn-en"],
    },
    {
      id: "office",
      title: "অফিসের English",
      desc: "ভর্তি অফিসের দরকারি word ও বাক্য",
      pool: ALL_LEVEL_WORDS.filter((x) => x.office),
      kinds: ["en-bn", "bn-en", "fill"],
    },
    {
      id: "build",
      title: "বাক্য বানানো",
      desc: "শব্দ সাজিয়ে সঠিক বাক্য তৈরি করো",
      pool: ALL_LEVEL_WORDS,
      kinds: ["build"],
    },
    {
      id: "mistakes",
      title: `ভুল word (${mistakeWords.length}টা)`,
      desc:
        mistakeWords.length > 0
          ? "আগে ভুল করা word-গুলো আবার practice"
          : "এখনো ভুল word নেই — quiz খেললেই এখানে আসবে",
      pool: mistakeWords.length > 0 ? mistakeWords : ALL_LEVEL_WORDS,
      kinds: ["en-bn", "bn-en", "fill"],
    },
  ];

  const active = modes.find((m) => m.id === mode);
  if (active) {
    return (
      <QuizSession
        pool={active.pool}
        kinds={active.kinds}
        count={10}
        title={active.title}
        onFinish={(ck, wk, correct) => recordQuiz(ck, wk, correct)}
        onExit={() => setMode(null)}
      />
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 pt-4">
      <h2 className="font-display text-2xl font-extrabold">Unlimited Quiz</h2>
      <p className="mt-1 text-[var(--dim)]">
        কোনো heart নেই, timeout নেই — যতবার খুশি খেলো। প্রতিটি ঠিক উত্তরে ৫ XP।
      </p>
      <div className="mt-5 grid gap-3">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className="card-soft flex items-center gap-3 p-5 text-left transition active:scale-[0.98]"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
              <Brain size={24} />
            </span>
            <span className="flex-1">
              <span className="font-display block text-xl font-extrabold">{m.title}</span>
              <span className="text-sm text-[var(--dim)]">{m.desc}</span>
            </span>
            <ChevronRight size={22} className="text-[var(--dim)]" />
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={goHome}
        className="mt-5 w-full rounded-full py-2 font-bold text-[var(--dim)]"
      >
        হোমে ফিরো
      </button>
    </div>
  );
}

// ---------- Play (quiz + flashcard) ----------
export function PlayView({
  state,
  recordQuiz,
  onSetStatus,
}: {
  state: State;
  recordQuiz: (ck: string[], wk: string[], correct: number) => void;
  onSetStatus: (key: string, status: "known" | "learning") => void;
}) {
  const [tab, setTab] = useState<"quiz" | "cards">("quiz");
  const tabBtn = (active: boolean) =>
    `font-display flex-1 rounded-full px-4 py-3 text-lg font-extrabold transition ${
      active ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)]"
    }`;
  return (
    <div>
      <div className="mx-auto max-w-md px-4 pt-5">
        <div
          className="flex rounded-full bg-[var(--surface)] p-1.5 ring-2 ring-[var(--border)]"
          role="group"
          aria-label="Play-এর ধরন বেছে নাও"
        >
          <button
            type="button"
            aria-pressed={tab === "quiz"}
            onClick={() => setTab("quiz")}
            className={tabBtn(tab === "quiz")}
          >
            Quiz
          </button>
          <button
            type="button"
            aria-pressed={tab === "cards"}
            onClick={() => setTab("cards")}
            className={tabBtn(tab === "cards")}
          >
            Flashcard
          </button>
        </div>
      </div>
      {tab === "quiz" ? (
        <QuizView state={state} recordQuiz={recordQuiz} goHome={() => setTab("cards")} />
      ) : (
        <Flashcards state={state} onSetStatus={onSetStatus} />
      )}
    </div>
  );
}

// ---------- Voice ----------
export function VoiceView({
  awardPractice,
}: {
  awardPractice: (xp: number) => void;
}) {
  const [accent, setAccent] = useState<Accent>("en-US");
  const [rate, setRate] = useState(0.88);
  const sentences = useMemo(
    () =>
      Object.values(LEVEL_CONTENT)
        .flatMap((c) => c.speaking)
        .filter((x) => x.split(/\s+/).length <= 16),
    [],
  );
  return (
    <div>
      <div className="mx-auto max-w-md px-4 pt-5">
        <h2 className="font-display text-2xl font-extrabold">Voice — উচ্চারণ practice</h2>
        <p className="mt-1 text-[var(--dim)]">
          Accent আর গতি বেছে নাও। আগে শোনো, তারপর mic চেপে নিজে বলো।
        </p>
        <div className="mt-3">
          <AccentSpeedPicker accent={accent} setAccent={setAccent} rate={rate} setRate={setRate} />
        </div>
      </div>
      <SpeakingPractice
        sentences={sentences}
        accent={accent}
        rate={rate}
        onReward={awardPractice}
      />
    </div>
  );
}

