import { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Blocks,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Coins,
  Compass,
  Crown,
  Download,
  GraduationCap,
  Headphones,
  History,
  Lock,
  MessagesSquare,
  Mic,
  PenLine,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Sprout,
  Star,
  Swords,
  Target,
  Trophy,
  Volume2,
  X,
} from "lucide-react";
import type { AppState } from "./api";
import { wordKey } from "./data";
import {
  ALL_LEVEL_WORDS,
  CHAPTERS,
  LEVELS,
  LEVEL_CONTENT,
  buildBossBattle,
  buildExam,
  examQuestionKeys,
  chapterOf,
  levelMeta,
  scoreFreeSpeaking,
  scoreWriting,
  type ExamSet,
  type ExamSpeaking,
  type MCQ,
} from "./levels";
import { QuizSession, shuffle } from "./quiz";
import {
  PASS_MIN,
  SKILLS,
  ReviewList,
  SkillBars,
  buildReview,
  examPassed,
  toBn,
  writingDiagnosis,
  type ExamReview,
  type SkillKey,
  type SpeakingAttempt,
} from "./review";
import {
  AccentSpeedPicker,
  SpeakBtn,
  SpeakingPractice,
  micErrorMessage,
  similarity,
  speak,
  type Accent,
} from "./speech";

export { levelMeta };
export { SKILLS };
import { BadgesCard, PetCard, badgesFor, bestScore, currentLevel, isUnlocked, passedLevels } from "./progressUi";
export { BadgesCard, PetCard, badgesFor, bestScore, currentLevel, isUnlocked, passedLevels };

const CHAPTER_ICONS = [Sprout, Compass, Blocks, MessagesSquare, Swords, Crown];

// ---------- World Map ----------
export function WorldView({
  state,
  openLevel,
  onBoss,
}: {
  state: AppState;
  openLevel: (level: number) => void;
  onBoss: (chapter: number) => void;
}) {
  const passed = passedLevels(state);
  const offsets = ["mr-auto", "mx-auto", "ml-auto", "mx-auto", "mr-auto"];

  return (
    <div className="mx-auto max-w-md px-4 pt-5 md:max-w-2xl">
      <h2 className="font-display text-3xl font-extrabold">World Map</h2>
      <p className="mt-1 text-[var(--dim)]">
        ৬টা chapter, ৩০টা level-এর অভিযান। একটা level-এর Final Exam pass করলেই পরেরটা খুলবে।
        কোনো heart বা limit নেই — যতবার খুশি চেষ্টা করো।
      </p>
      <p className="font-display mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--surface-alt)] px-4 py-1.5 font-bold text-[var(--accent-dark)]">
        <Trophy size={18} /> {passed.size} / 30 level pass করেছ
      </p>

      {CHAPTERS.map((chapter) => {
        const Icon = CHAPTER_ICONS[chapter.id - 1] ?? Sprout;
        const levels = LEVELS.filter((l) => l.chapter === chapter.id);
        return (
          <section key={chapter.id} className="mt-8" aria-label={`Chapter ${chapter.id}: ${chapter.name}`}>
            <div
              className="flex items-center gap-3 rounded-[24px] p-4 text-white shadow-[0_4px_0_rgba(0,0,0,0.15)]"
              style={{ background: chapter.color }}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20">
                <Icon size={26} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold opacity-90">Chapter {chapter.id}</p>
                <h3 className="font-display text-2xl font-extrabold leading-tight">
                  {chapter.name}
                </h3>
                <p className="text-sm opacity-90">{chapter.nameBn}</p>
              </div>
            </div>

            <div className="relative mt-4">
              <div
                aria-hidden="true"
                className="absolute bottom-6 left-1/2 top-2 -translate-x-1/2 border-l-4 border-dashed opacity-40"
                style={{ borderColor: chapter.color }}
              />
              <div className="relative grid gap-3">
                {levels.map((meta, i) => {
                  const unlocked = isUnlocked(meta.level, passed);
                  const done = passed.has(meta.level);
                  const best = bestScore(state, meta.level);
                  return (
                    <button
                      key={meta.level}
                      type="button"
                      onClick={() => openLevel(meta.level)}
                      aria-label={`Level ${meta.level}: ${meta.name}${
                        done
                          ? `, pass করেছ, সেরা নম্বর ${best}`
                          : unlocked
                            ? ", খোলা আছে"
                            : ", locked"
                      }`}
                      className={`relative flex w-[82%] items-center gap-3 rounded-[22px] border-2 p-3.5 text-left shadow-[0_4px_0_rgba(0,0,0,0.1)] transition active:translate-y-0.5 ${offsets[i]} ${
                        done
                          ? "bg-[var(--surface)]"
                          : unlocked
                            ? "bg-[var(--surface)]"
                            : "bg-[var(--surface)] opacity-75"
                      }`}
                      style={{
                        borderColor: done || unlocked ? chapter.color : "var(--border)",
                      }}
                    >
                      <span
                        className="font-display flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-xl font-extrabold text-white"
                        style={{ background: unlocked ? chapter.color : "#9ca3af" }}
                      >
                        {done ? <Check size={28} /> : unlocked ? meta.level : <Lock size={24} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="text-xs font-bold text-[var(--dim)]">
                          Level {meta.level}
                        </span>
                        <span className="font-display block text-lg font-extrabold leading-snug">
                          {meta.name}
                        </span>
                        <span className="block text-sm text-[var(--dim)]">{meta.nameBn}</span>
                      </span>
                      {done && best !== null && (
                        <span
                          className="font-display shrink-0 rounded-full px-3 py-1 font-extrabold text-white"
                          style={{ background: chapter.color }}
                        >
                          {best}/100
                        </span>
                      )}
                      {unlocked && !done && (
                        <span className="font-display shrink-0 rounded-full bg-[var(--amber)] px-3 py-1 text-sm font-extrabold text-white">
                          খেলো
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
            {(() => {
              const bossLevel = chapter.id * 5;
              const bossOpen = passed.has(bossLevel);
              return (
                <button
                  type="button"
                  disabled={!bossOpen}
                  onClick={() => onBoss(chapter.id)}
                  aria-label={
                    bossOpen
                      ? `Chapter ${chapter.id} Boss Battle শুরু করো`
                      : `Chapter ${chapter.id} Boss Battle locked — Level ${bossLevel} pass করলে খুলবে`
                  }
                  className={`btn-chunky mt-4 flex w-full items-center justify-center gap-2 px-6 py-4 text-lg ${
                    bossOpen ? "text-white" : "bg-[var(--surface)] text-[var(--dim)] ring-2 ring-[var(--border)]"
                  }`}
                  style={bossOpen ? { background: chapter.color } : undefined}
                >
                  <Swords size={22} />
                  {bossOpen
                    ? `Boss Battle — Chapter ${chapter.id} challenge`
                    : `Boss Battle locked · Level ${bossLevel} pass করলে খুলবে`}
                </button>
              );
            })()}
          </section>
        );
      })}
      <p className="mt-8 pb-2 text-center text-sm text-[var(--dim)]">
        সব ৩০ level-এর পূর্ণ lesson ready। Level 30 pass করলেই Ultimate English Master আর তোমার certificate!
      </p>
    </div>
  );
}

// ---------- ছোট practice প্রশ্ন ----------
function PracticeMCQ({ item }: { item: MCQ }) {
  const [picked, setPicked] = useState<string | null>(null);
  // প্রতিবার ঢুকলে option-এর ক্রম বদলে যায় — হুবহু এক থাকে না
  const [options] = useState<string[]>(() => shuffle([...new Set(item.options)]));
  return (
    <div className="card-soft p-4">
      <p className="font-display text-lg font-bold leading-snug">{item.q}</p>
      <div className="mt-3 grid gap-2">
        {options.map((opt) => {
          const isAnswer = opt === item.answer;
          const isPicked = opt === picked;
          let cls = "bg-[var(--surface)] ring-[var(--border)]";
          if (picked && isAnswer) cls = "bg-[var(--surface-alt)] ring-[var(--accent)] text-[var(--accent-dark)]";
          else if (picked && isPicked) cls = "bg-red-50 ring-[var(--coral)] text-[var(--coral)]";
          else if (picked) cls = "bg-[var(--surface)] ring-[var(--border)] opacity-50";
          return (
            <button
              key={opt}
              type="button"
              aria-label={`উত্তর: ${opt}`}
              disabled={picked !== null}
              onClick={() => setPicked(opt)}
              className={`font-display flex items-center justify-between rounded-xl px-4 py-3 text-left font-bold ring-2 transition ${cls}`}
            >
              <span>{opt}</span>
              {picked && isAnswer && <Check size={20} />}
              {picked && isPicked && !isAnswer && <X size={20} />}
            </button>
          );
        })}
      </div>
      {picked && (
        <p role="status" className="mt-3 font-medium">
          {picked === item.answer
            ? "ঠিক উত্তর! খুব ভালো।"
            : `সঠিক উত্তর: ${item.answer}। কোনো সমস্যা নেই, ভুল থেকেই শেখা হয়।`}
          {item.explainBn ? ` ${item.explainBn}` : ""}
        </p>
      )}
    </div>
  );
}

function SectionTitle({
  icon: Icon,
  title,
  sub,
}: {
  icon: typeof BookOpen;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mt-8 flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
        <Icon size={22} />
      </span>
      <div>
        <h3 className="font-display text-2xl font-extrabold leading-tight">{title}</h3>
        {sub && <p className="text-sm text-[var(--dim)]">{sub}</p>}
      </div>
    </div>
  );
}

// ---------- Level screen ----------
export function LevelView({
  state,
  level,
  onBack,
  onStartExam,
  onOpenHistory,
  recordQuiz,
  awardPractice,
}: {
  state: AppState;
  level: number;
  onBack: () => void;
  onStartExam: () => void;
  onOpenHistory: (examId: number) => void;
  recordQuiz: (ck: string[], wk: string[], correct: number) => void;
  awardPractice: (xp: number) => void;
}) {
  const meta = levelMeta(level);
  const chapter = chapterOf(level);
  const content = LEVEL_CONTENT[level];
  const passed = passedLevels(state);
  const unlocked = isUnlocked(level, passed);
  const done = passed.has(level);
  const best = bestScore(state, level);
  const [accent, setAccent] = useState<Accent>("en-US");
  const [rate, setRate] = useState(0.88);
  // প্রতিবার level-এ ঢুকলে practice-এর ক্রম/উদাহরণ কিছুটা বদলে যায় (হুবহু এক নয়)
  const [seed, setSeed] = useState(0);
  const [passageIdx, setPassageIdx] = useState(() =>
    Math.floor(Math.random() * Math.max(1, content?.reading.length ?? 1)),
  );
  const [writingIdx, setWritingIdx] = useState(() =>
    Math.floor(Math.random() * Math.max(1, content?.writing.length ?? 1)),
  );
  const [writingText, setWritingText] = useState("");
  const [writingResult, setWritingResult] = useState<number | null>(null);
  const [showGame, setShowGame] = useState(false);
  const gameDone = useRef(false);

  const mistakes = useMemo(
    () =>
      ALL_LEVEL_WORDS.filter((x) =>
        state.wordStates.some((s) => s.key === wordKey(x) && s.status === "mistake"),
      ).slice(0, 10),
    [state.wordStates],
  );

  const attempts = state.exams.filter((e) => e.level === level);

  // Practice-এর সাজানো রূপ — seed বদলালে বা আবার ঢুকলে নতুন ক্রম
  const practice = useMemo(() => {
    void seed;
    if (!content) return null;
    return {
      vocab: shuffle(content.vocab),
      grammarExamples: shuffle(content.grammar.examples),
      grammarPractice: shuffle(content.grammarPool).slice(0, 4),
      listening: shuffle(content.listening).slice(0, 5),
      speaking: shuffle(content.speaking),
      quiz: shuffle(content.quizPool ?? []),
      revision: shuffle(content.revisionBn ?? []),
    };
  }, [content, seed]);

  const reshufflePractice = () => {
    setSeed((v) => v + 1);
    if (content) {
      setPassageIdx(Math.floor(Math.random() * content.reading.length));
      setWritingIdx(Math.floor(Math.random() * content.writing.length));
    }
    setWritingText("");
    setWritingResult(null);
    setShowGame(false);
    gameDone.current = false;
  };

  const header = (
    <>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="World Map-এ ফিরো"
          onClick={onBack}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
        >
          <ChevronLeft size={22} />
        </button>
        <div className="min-w-0">
          <p className="text-sm font-bold" style={{ color: chapter.color }}>
            Chapter {chapter.id} · {chapter.name} · Level {level}
          </p>
          <h2 className="font-display text-3xl font-extrabold leading-tight">
            {meta.name}
          </h2>
          <p className="text-[var(--dim)]">{meta.nameBn}</p>
        </div>
        {done && best !== null && (
          <span className="font-display ml-auto shrink-0 rounded-full bg-[var(--accent)] px-3.5 py-1.5 font-extrabold text-[var(--on-accent)]">
            ✓ {best}/100
          </span>
        )}
      </div>
    </>
  );

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 pt-5 md:max-w-2xl">
        {header}
        <div className="card-soft pop-in mt-6 p-6 text-center">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--dim)]">
            <Lock size={38} />
          </span>
          <h3 className="font-display mt-4 text-2xl font-extrabold">এই level এখনো locked</h3>
          <p className="mt-2 text-[var(--dim)]">
            Level {level - 1} ({levelMeta(level - 1).name})-এর Final Exam pass করলেই এই level
            খুলবে। Pass মানে মোট ১০০-তে কমপক্ষে ৮০, আর প্রতিটা skill-এ কমপক্ষে অর্ধেক নম্বর।
          </p>
        </div>
        <SectionTitle icon={BookOpen} title="এই level-এ যা শিখবে" />
        <ul className="card-soft mt-3 grid gap-2 p-5">
          {meta.topics.map((t) => (
            <li key={t} className="flex gap-2 font-medium">
              <Sparkles size={18} className="mt-0.5 shrink-0 text-[var(--amber)]" /> {t}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onBack}
          className="btn-chunky mt-6 w-full bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
        >
          World Map-এ ফিরো
        </button>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="mx-auto max-w-md px-4 pt-5 md:max-w-2xl">
        {header}
        <div className="card-soft pop-in mt-6 p-6 text-center">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
            <Sparkles size={38} />
          </span>
          <h3 className="font-display mt-4 text-2xl font-extrabold">Level খুলেছে, মাশা আল্লাহ!</h3>
          <p className="mt-2 text-[var(--dim)]">
            এই level-এর lesson লোড হতে সমস্যা হয়েছে। World Map থেকে আবার খুলে দেখো।
          </p>
        </div>
        <SectionTitle icon={BookOpen} title="Syllabus — যা যা শিখবে" />
        <ul className="card-soft mt-3 grid gap-2 p-5">
          {meta.topics.map((t) => (
            <li key={t} className="flex gap-2 font-medium">
              <Sparkles size={18} className="mt-0.5 shrink-0 text-[var(--amber)]" /> {t}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onBack}
          className="btn-chunky mt-6 w-full bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
        >
          World Map-এ ফিরো
        </button>
      </div>
    );
  }

  const passage = content.reading[passageIdx % content.reading.length] as (typeof content.reading)[number];
  const writingTask = content.writing[writingIdx % content.writing.length] as (typeof content.writing)[number];
  const chips: [string, string][] = [
    ...(attempts.length > 0
      ? [["history", "আগের result"] as [string, string]]
      : []),
    ["lesson", "Lesson"],
    ["vocab", "Vocabulary"],
    ["grammar", "Grammar"],
    ["listening", "Listening"],
    ["speaking", "Speaking"],
    ["reading", "Reading"],
    ["writing", "Writing"],
    ["game", "Mini-game"],
    ["revision", "Revision"],
  ];

  return (
    <div className="mx-auto max-w-md px-4 pt-5 md:max-w-2xl">
      {header}

      <div className="card-soft mt-5 p-5" style={{ borderColor: chapter.color }}>
        <p className="font-display flex items-center gap-2 text-lg font-extrabold">
          <Target size={20} style={{ color: chapter.color }} /> এই level শেষে তুমি পারবে
        </p>
        <ul className="mt-2 grid gap-1.5">
          {content.objectivesBn.map((o) => (
            <li key={o} className="flex gap-2 font-medium">
              <Check size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" /> {o}
            </li>
          ))}
        </ul>
      </div>

      {attempts.length > 0 && (
        <section id="level-history" aria-label="আগের exam-এর result" className="mt-5">
          <div className="card-soft p-5" style={{ borderColor: chapter.color }}>
            <p className="font-display flex items-center gap-2 text-xl font-extrabold">
              <History size={22} style={{ color: chapter.color }} />
              আগের exam-এর result
            </p>
            <p className="mt-1 text-sm text-[var(--dim)]">
              যেকোনো attempt-এ tap করলেই report card আর যেগুলো হয়নি তার তালিকা
              দেখতে পাবে। সেরা score: <b>{best}/100</b>
              {done ? " · এই level pass করা আছে, পরের level খোলা।" : ""}
            </p>
            <ul className="mt-3 grid gap-2">
              {attempts.slice(0, 5).map((exam) => (
                <li key={exam.id}>
                  <button
                    type="button"
                    onClick={() => onOpenHistory(exam.id)}
                    aria-label={`Level ${level} exam result ${exam.total}/100, ${exam.passed ? "pass" : "pass হয়নি"} — ভুলগুলো দেখো`}
                    className="flex w-full items-center gap-3 rounded-2xl bg-[var(--surface-alt)] px-4 py-3 text-left transition active:scale-[0.99]"
                  >
                    <span
                      className={`font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-extrabold text-white ${
                        exam.passed ? "bg-[var(--accent)]" : "bg-[var(--amber)]"
                      }`}
                    >
                      {exam.passed ? <Check size={22} /> : exam.total}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-display block font-extrabold">
                        {exam.total}/100 {exam.passed ? "· Pass ✓" : "· Pass হয়নি"}
                        {exam.total === best ? " · ⭐ সেরা" : ""}
                      </span>
                      <span className="block text-sm text-[var(--dim)]">
                        {new Date(exam.takenAt).toLocaleDateString("bn-BD", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                        {exam.hasReview
                          ? " · ভুলের তালিকা save আছে"
                          : " · ভুলের তালিকা save হয়নি (আগের attempt)"}
                      </span>
                    </span>
                    <span className="font-display shrink-0 font-bold text-[var(--accent-dark)]">
                      ভুলগুলো দেখো
                    </span>
                    <ChevronRight size={20} className="shrink-0 text-[var(--dim)]" />
                  </button>
                </li>
              ))}
            </ul>
            {attempts.length > 5 && (
              <p className="mt-2 text-sm text-[var(--dim)]">
                আরও {toBn(attempts.length - 5)}টা attempt Profile-এর Exam history-তে আছে।
              </p>
            )}
          </div>
        </section>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={reshufflePractice}
          className="font-display flex items-center gap-2 rounded-full bg-[var(--surface-alt)] px-4 py-2 font-bold text-[var(--accent-dark)]"
        >
          <Shuffle size={17} /> Practice নতুন করে সাজাও
        </button>
        <span className="text-sm text-[var(--dim)]">
          প্রতিবার এই level-এ ঢুকলেও practice-এর ক্রম আর উদাহরণ কিছুটা বদলে যায়।
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Level-এর অংশে যাও">
        {chips.map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() =>
              document.getElementById(`level-${id}`)?.scrollIntoView({ behavior: "smooth" })
            }
            className="font-display rounded-full bg-[var(--surface)] px-4 py-2 font-bold ring-2 ring-[var(--border)]"
          >
            {label}
          </button>
        ))}
      </div>

      <div id="level-lesson">
        <SectionTitle icon={GraduationCap} title="Teacher Lesson" sub="আগে বুঝে নাও, তারপর practice" />
        <div className="card-soft mt-3 grid gap-3 p-5">
          {content.teacherBn.map((para) => (
            <p key={para.slice(0, 24)} className="text-lg leading-relaxed">
              {para}
            </p>
          ))}
        </div>
        {content.alphabet && (
          <div className="mt-4">
            <p className="font-display text-lg font-extrabold">বর্ণগুলো শোনো — tap করো</p>
            <div className="mt-2 grid grid-cols-5 gap-2 sm:grid-cols-7">
              {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => (
                <button
                  key={letter}
                  type="button"
                  aria-label={`বর্ণ ${letter} শোনো`}
                  onClick={() => speak(letter, accent, rate)}
                  className="font-display rounded-2xl bg-[var(--surface)] py-3 text-xl font-extrabold ring-2 ring-[var(--border)] shadow-[0_3px_0_rgba(0,0,0,0.08)] transition active:translate-y-0.5"
                >
                  {letter}
                  <span className="block text-sm font-bold text-[var(--dim)]">
                    {letter.toLowerCase()}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-2 text-sm text-[var(--dim)]">
              Vowel: A, E, I, O, U — বাকি সব consonant।
            </p>
          </div>
        )}
      </div>

      <div id="level-vocab">
        <SectionTitle icon={BookOpen} title="Vocabulary" sub="Speaker button চেপে উচ্চারণ শোনো" />
        <div className="mt-3 grid gap-3">
          {(practice?.vocab ?? content.vocab).map((word) => (
            <div key={word.en} className="card-soft flex items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="font-display text-2xl font-extrabold leading-tight">
                  {word.en}
                  {word.pron && (
                    <span className="ml-2 align-middle text-sm font-semibold text-[var(--sky)]">
                      {word.pron}
                    </span>
                  )}
                  {word.typeLabel && (
                    <span className="ml-2 align-middle rounded-full bg-[var(--surface-alt)] px-2.5 py-0.5 text-xs font-bold text-[var(--accent-dark)]">
                      {word.typeLabel}
                    </span>
                  )}
                </p>
                <p className="font-semibold">{word.bn}</p>
                <p className="mt-1 text-sm text-[var(--dim)]">
                  {word.example} — {word.exampleBn}
                </p>
              </div>
              <SpeakBtn text={word.en} accent={accent} rate={rate} />
            </div>
          ))}
        </div>
      </div>

      <div id="level-grammar">
        <SectionTitle icon={Blocks} title="Grammar" />
        <div className="card-soft mt-3 p-5">
          <h4 className="font-display text-2xl font-extrabold">{content.grammar.title}</h4>
          <p className="mt-2 text-lg leading-relaxed">{content.grammar.explainBn}</p>
          {content.grammar.pattern && (
            <p className="font-display mt-4 rounded-2xl bg-[var(--surface-alt)] p-4 text-center text-lg font-bold text-[var(--accent-dark)]">
              {content.grammar.pattern}
            </p>
          )}
        </div>
        <div className="mt-3 grid gap-3">
          {(practice?.grammarExamples ?? content.grammar.examples).map((ex) => (
            <div key={ex.en} className="card-soft flex items-center gap-3 p-4">
              <div className="flex-1">
                <p className="font-display text-xl font-bold">{ex.en}</p>
                {ex.bn && <p className="text-[var(--dim)]">{ex.bn}</p>}
              </div>
              <SpeakBtn text={ex.en} accent={accent} rate={rate} />
            </div>
          ))}
        </div>
        <p className="font-display mt-5 text-lg font-extrabold">Grammar practice</p>
        <div className="mt-2 grid gap-3" key={`grammar-practice-${seed}`}>
          {(practice?.grammarPractice ?? content.grammarPool.slice(0, 4)).map((q) => (
            <PracticeMCQ key={q.q} item={q} />
          ))}
        </div>
      </div>

      <div id="level-listening">
        <SectionTitle
          icon={Headphones}
          title="Listening"
          sub="Accent আর গতি বেছে নাও — speaking-এও একইটা চলবে"
        />
        <div className="mt-3">
          <AccentSpeedPicker accent={accent} setAccent={setAccent} rate={rate} setRate={setRate} />
        </div>
        {content.listeningScript && (
          <div className="card-soft mt-4 p-5">
            <p className="font-display text-lg font-extrabold">Listening script — আগে পুরোটা শোনো</p>
            <button
              type="button"
              onClick={() => speak(content.listeningScript as string, accent, rate)}
              className="btn-chunky mt-3 flex items-center gap-2 bg-[var(--sky)] px-5 py-3 text-white"
            >
              <Volume2 size={20} /> Script শোনো
            </button>
            <p className="mt-3 leading-relaxed text-[var(--dim)]">{content.listeningScript}</p>
          </div>
        )}
        <div className="mt-4 grid gap-3" key={`listening-practice-${seed}`}>
          {(practice?.listening ?? content.listening.slice(0, 5)).map((item, i) => (
            <ListeningPractice key={`${item.q}-${i}`} item={item} accent={accent} rate={rate} />
          ))}
        </div>
      </div>

      <div id="level-speaking">
        <SectionTitle icon={Mic} title="Speaking" sub="শোনো, তারপর mic চেপে নিজে বলো" />
        {content.speakingTask && (
          <div className="card-soft mt-3 p-5">
            <p className="font-display text-lg font-extrabold">Speaking task</p>
            <p className="mt-1.5 text-lg leading-relaxed">{content.speakingTask.task}</p>
            {content.speakingTask.phrases.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {content.speakingTask.phrases.map((phrase) => (
                  <span
                    key={phrase}
                    className="rounded-full bg-[var(--surface-alt)] px-3.5 py-1.5 font-semibold text-[var(--accent-dark)]"
                  >
                    {phrase}
                  </span>
                ))}
              </div>
            )}
            <p className="font-display mt-4 text-lg font-extrabold">Model answer</p>
            <p className="mt-1 leading-relaxed">{content.speakingTask.model}</p>
            <button
              type="button"
              onClick={() => speak(content.speakingTask?.model as string, accent, rate)}
              className="btn-chunky mt-3 flex items-center gap-2 bg-[var(--sky)] px-5 py-3 text-white"
            >
              <Volume2 size={20} /> Model answer শোনো
            </button>
            <p className="mt-3 text-sm text-[var(--dim)]">
              নিচে model-এর বাক্যগুলো একটা একটা করে শুনে নিজে বলো — exam-এ নিজের ভাষায় বলতে হবে।
            </p>
          </div>
        )}
        <SpeakingPractice
          key={`speaking-${seed}`}
          sentences={practice?.speaking ?? content.speaking}
          compact
          accent={accent}
          rate={rate}
          onReward={awardPractice}
        />
      </div>

      <div id="level-reading">
        <SectionTitle icon={BookOpen} title="Reading" sub="Passage পড়ে প্রশ্নের উত্তর দাও" />
        <div className="card-soft mt-3 p-5">
          <div className="flex items-center justify-between gap-3">
            <h4 className="font-display text-xl font-extrabold">{passage.title}</h4>
            <button
              type="button"
              onClick={() => setPassageIdx(passageIdx + 1)}
              className="font-display shrink-0 rounded-full bg-[var(--surface-alt)] px-4 py-2 font-bold text-[var(--accent-dark)]"
            >
              অন্য passage
            </button>
          </div>
          <p className="mt-2 text-lg leading-relaxed">{passage.passage}</p>
          <button
            type="button"
            onClick={() => speak(passage.passage, accent, rate)}
            className="btn-chunky mt-4 flex items-center gap-2 bg-[var(--sky)] px-5 py-3 text-white"
          >
            <Volume2 size={20} /> Passage শোনো
          </button>
        </div>
        <div className="mt-3 grid gap-3" key={passage.title}>
          {passage.questions.map((q) => (
            <PracticeMCQ key={q.q} item={q} />
          ))}
        </div>
      </div>

      <div id="level-writing">
        <SectionTitle icon={PenLine} title="Writing" sub="নিজে লেখো, সঙ্গে সঙ্গে check করো" />
        <div className="card-soft mt-3 p-5">
          <p className="font-display text-lg font-bold">{writingTask.promptBn}</p>
          <p className="mt-1 text-sm text-[var(--dim)]">Hint: {writingTask.hint}</p>
          <label className="mt-3 block">
            <span className="sr-only">তোমার English বাক্য লেখো</span>
            <textarea
              value={writingText}
              onChange={(e) => {
                setWritingText(e.target.value);
                setWritingResult(null);
              }}
              rows={3}
              placeholder="এখানে English-এ লেখো…"
              className="w-full rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-4 text-lg outline-none focus:border-[var(--accent)]"
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!writingText.trim()}
              onClick={() => setWritingResult(scoreWriting(writingTask, writingText))}
              className="btn-chunky bg-[var(--accent)] px-6 py-3.5 text-lg text-[var(--on-accent)]"
            >
              Check করো
            </button>
            <button
              type="button"
              onClick={() => {
                setWritingIdx(writingIdx + 1);
                setWritingText("");
                setWritingResult(null);
              }}
              className="btn-chunky bg-[var(--surface)] px-6 py-3.5 text-lg ring-2 ring-[var(--border)]"
            >
              অন্য task
            </button>
          </div>
          {writingResult !== null && (
            <div role="status" className="pop-in mt-4 rounded-2xl bg-[var(--surface-alt)] p-4">
              <p className="font-display text-xl font-extrabold text-[var(--accent-dark)]">
                {writingResult}/5 —{" "}
                {writingResult >= 4
                  ? "খুব ভালো লিখেছ!"
                  : writingResult >= 2
                    ? "ভালো চেষ্টা! আরেকটু গুছিয়ে লেখো।"
                    : "সমস্যা নেই, নিচের উদাহরণ দেখে আবার লেখো।"}
              </p>
              {writingResult < 5 && (
                <p className="mt-1.5">
                  {writingDiagnosis(writingTask, writingText, writingResult)}
                </p>
              )}
              <p className="mt-1">
                সঠিক রূপ / উদাহরণ: <b>{writingTask.model}</b>
              </p>
            </div>
          )}
        </div>
      </div>

      <div id="level-game">
        <SectionTitle icon={Sparkles} title="Mini-game" sub="এই level-এর word দিয়ে ছোট quiz" />
        {content.quizPool && content.quizPool.length > 0 && (
          <>
            <p className="font-display mt-3 text-lg font-extrabold">Level quiz — {content.quizPool.length}টা প্রশ্ন</p>
            <div className="mt-2 grid gap-3" key={`level-quiz-${seed}`}>
              {(practice?.quiz ?? content.quizPool).map((q, i) => (
                <PracticeMCQ key={`${q.q}-${i}`} item={q} />
              ))}
            </div>
            <p className="font-display mt-5 text-lg font-extrabold">Word mini-game</p>
          </>
        )}
        {showGame ? (
          <div className="-mx-4 mt-2">
            <QuizSession
              pool={content.vocab}
              kinds={["en-bn", "bn-en", "fill"]}
              count={5}
              title={`Level ${level} mini-game`}
              exitLabel="Level-এ ফিরো"
              onFinish={(ck, wk, correct) => {
                if (!gameDone.current) {
                  gameDone.current = true;
                  recordQuiz(ck, wk, correct);
                }
              }}
              onExit={() => {
                setShowGame(false);
                gameDone.current = false;
              }}
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowGame(true)}
            className="btn-chunky mt-3 flex w-full items-center justify-center gap-2 bg-[var(--sky)] px-6 py-4 text-lg text-white"
          >
            <Play size={22} /> Mini-game শুরু করো
          </button>
        )}
      </div>

      <div id="level-revision">
        <SectionTitle
          icon={RotateCcw}
          title="Revision"
          sub={mistakes.length ? "আগে ভুল করা word-গুলো আবার দেখো" : "এই level-এর word ঝালাই করো"}
        />
        {content.revisionBn && content.revisionBn.length > 0 && (
          <ul className="card-soft mt-3 grid gap-2.5 p-5">
            {(practice?.revision ?? content.revisionBn).map((point) => (
              <li key={point.slice(0, 32)} className="flex gap-2 font-medium">
                <Check size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" /> {point}
              </li>
            ))}
          </ul>
        )}
        {mistakes.length > 0 ? (
          <div className="mt-3 grid gap-3">
            {mistakes.map((word) => (
              <div key={word.en} className="card-soft flex items-center gap-3 border-[var(--coral)] p-4">
                <div className="min-w-0 flex-1">
                  <p className="font-display text-xl font-extrabold">
                    {word.en}
                    {word.pron && (
                      <span className="ml-2 text-sm font-semibold text-[var(--sky)]">{word.pron}</span>
                    )}
                  </p>
                  <p className="font-semibold">{word.bn}</p>
                  <p className="text-sm text-[var(--dim)]">{word.example}</p>
                </div>
                <SpeakBtn text={word.en} accent={accent} rate={rate} />
              </div>
            ))}
          </div>
        ) : (
          <div className="card-soft mt-3 p-5 text-center">
            <Sparkles className="mx-auto text-[var(--amber)]" size={36} />
            <p className="font-display mt-2 text-lg font-bold">ভুল word নেই — মাশা আল্লাহ!</p>
            <p className="text-[var(--dim)]">
              Quiz বা exam-এ ভুল হলে সেই word এখানে এসে আবার practice হবে।
            </p>
          </div>
        )}
      </div>

      <div
        className="mt-10 rounded-[28px] p-6 text-white shadow-[0_6px_0_rgba(0,0,0,0.15)]"
        style={{ background: chapter.color }}
      >
        <p className="font-display flex items-center gap-2 text-2xl font-extrabold">
          <Trophy size={26} /> Final Exam
        </p>
        <p className="mt-2 opacity-95">
          মোট ১০০ নম্বর — Vocabulary ২০, Grammar ২০, Listening ২০, Reading ১৫, Writing ১৫,
          Speaking ১০। Pass: মোট কমপক্ষে ৮০ আর প্রতিটা skill-এ কমপক্ষে অর্ধেক। Fail হলে report
          card পাবে আর unlimited retake — প্রতিবার নতুন প্রশ্ন।
        </p>
        {done && (
          <p className="mt-2 font-bold">
            তুমি এই level pass করেছ (সেরা {best}/100)
            {level < 30 ? ` — Level ${level + 1} খোলা আছে।` : "।"} চাইলে আবার exam
            দিয়ে বাকি ভুলগুলো ঠিক করতে পারো; ফল যাই হোক unlock আর সেরা score
            কেড়ে নেওয়া হবে না।
          </p>
        )}
        {!done && attempts.length > 0 && (
          <p className="mt-2 font-bold">
            আগের attempt-এ সেরা {best}/100। আবার দিলে আগের প্রশ্ন যতটা সম্ভব এড়িয়ে
            নতুন set আসবে — প্রশ্ন, ক্রম আর option বদলে যাবে।
          </p>
        )}
        <button
          type="button"
          onClick={onStartExam}
          className="btn-chunky mt-5 flex w-full items-center justify-center gap-2 bg-white px-6 py-4 text-xl"
          style={{ color: chapter.color }}
        >
          <Play size={24} />{" "}
          {attempts.length > 0
            ? "আবার exam দাও (নতুন প্রশ্ন)"
            : "Final Exam দাও"}
        </button>
      </div>
    </div>
  );
}

function ListeningPractice({
  item,
  accent,
  rate,
}: {
  item: { text: string; q: string; options: string[]; answer: string };
  accent: Accent;
  rate: number;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const [options] = useState<string[]>(() => shuffle([...new Set(item.options)]));
  return (
    <div className="card-soft p-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="বাক্যটা শোনো"
          onClick={() => speak(item.text, accent, rate)}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--sky)] text-white shadow-[0_3px_0_rgba(0,0,0,0.18)] transition active:translate-y-0.5"
        >
          <Volume2 size={22} />
        </button>
        <p className="font-display text-lg font-bold">{item.q}</p>
      </div>
      <div className="mt-3 grid gap-2">
        {options.map((opt) => {
          const isAnswer = opt === item.answer;
          const isPicked = opt === picked;
          let cls = "bg-[var(--surface)] ring-[var(--border)]";
          if (picked && isAnswer) cls = "bg-[var(--surface-alt)] ring-[var(--accent)] text-[var(--accent-dark)]";
          else if (picked && isPicked) cls = "bg-red-50 ring-[var(--coral)] text-[var(--coral)]";
          else if (picked) cls = "bg-[var(--surface)] ring-[var(--border)] opacity-50";
          return (
            <button
              key={opt}
              type="button"
              aria-label={`উত্তর: ${opt}`}
              disabled={picked !== null}
              onClick={() => setPicked(opt)}
              className={`font-display flex items-center justify-between rounded-xl px-4 py-3 text-left font-bold ring-2 transition ${cls}`}
            >
              <span>{opt}</span>
              {picked && isAnswer && <Check size={20} />}
              {picked && isPicked && !isAnswer && <X size={20} />}
            </button>
          );
        })}
      </div>
      {picked && (
        <p role="status" className="mt-3 font-medium">
          {picked === item.answer ? "ঠিক শুনেছ!" : `সঠিক উত্তর: ${item.answer}।`} বাক্যটা ছিল:{" "}
          <b>“{item.text}”</b>
        </p>
      )}
    </div>
  );
}

// ---------- Final Exam engine ----------
export interface ExamSubmit {
  level: number;
  vocabulary: number;
  grammar: number;
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
  speakingMethod: "mic" | "typing";
  wrongKeys: string[];
  /** যেগুলো হয়নি তার তালিকা + প্রশ্নের key (JSON) — history-তে save থাকে */
  reviewJson: string;
}

function ExamOptions({
  options,
  picked,
  onPick,
  labelPrefix,
}: {
  options: string[];
  picked: string | null;
  onPick: (v: string) => void;
  labelPrefix: string;
}) {
  return (
    <div className="mt-3 grid gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          aria-label={`${labelPrefix}: ${opt}`}
          aria-pressed={picked === opt}
          onClick={() => onPick(opt)}
          className={`font-display rounded-xl px-4 py-3.5 text-left text-lg font-bold ring-2 transition ${
            picked === opt
              ? "bg-[var(--surface-alt)] ring-[var(--accent)] text-[var(--accent-dark)]"
              : "bg-[var(--surface)] ring-[var(--border)]"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function ExamSpeakingItem({
  item,
  accent,
  rate,
  attempt,
  onAttempt,
}: {
  item: ExamSpeaking;
  accent: Accent;
  rate: number;
  attempt: SpeakingAttempt | null;
  onAttempt: (a: SpeakingAttempt) => void;
}) {
  const sentence = item.prompt;
  const scoreOf = (text: string, method: "mic" | "typing") => {
    const raw = item.repeat
      ? Math.round((similarity(item.model, text) / 100) * 5)
      : scoreFreeSpeaking(text, item.model);
    // Typing fallback-এ সর্বোচ্চ ৩/৫ — বাক্য দেখে টাইপ করা আর মুখে বলা এক নয়
    return method === "typing" ? Math.min(raw, 3) : raw;
  };
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const [typed, setTyped] = useState("");
  const RecCtor =
    typeof window !== "undefined"
      ? ((window as unknown as Record<string, unknown>)["SpeechRecognition"] ??
        (window as unknown as Record<string, unknown>)["webkitSpeechRecognition"])
      : undefined;
  const micSupported = typeof RecCtor === "function";
  const [useTyping, setUseTyping] = useState(!micSupported);

  const listen = () => {
    if (!micSupported) return;
    setError("");
    const rec = new (RecCtor as new () => {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      start: () => void;
      onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onerror: ((e: { error?: string }) => void) | null;
      onend: (() => void) | null;
    })();
    rec.lang = accent;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      const transcript = e.results[0]?.[0]?.transcript ?? "";
      onAttempt({ score: scoreOf(transcript, "mic"), method: "mic", heard: transcript });
    };
    rec.onerror = (e) => {
      setListening(false);
      setError(`${micErrorMessage(e?.error)} চাইলে নিচে লিখে উত্তর দিতে পারো (fallback, সর্বোচ্চ ৩/৫)।`);
    };
    rec.onend = () => setListening(false);
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
      setError("Mic চালু হয়নি — লিখে উত্তর দাও (fallback)।");
    }
  };

  return (
    <div className="card-soft p-5">
      <p className="text-sm font-semibold text-[var(--dim)]">
        {item.repeat ? "এই বাক্যটা বলো (৫ নম্বর)" : "এই বিষয়ে নিজের ভাষায় বলো (৫ নম্বর)"}
      </p>
      <p className="font-display mt-2 text-2xl font-extrabold leading-snug">{sentence}</p>
      {!item.repeat && (
        <p className="mt-1.5 text-[var(--dim)]">
          ৪–৬টা বাক্যে বলো। হুবহু model বলতে হবে না — নিজের কথা বললেই নম্বর পাবে।
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {item.repeat && (
          <button
            type="button"
            onClick={() => speak(sentence, accent, rate)}
            className="btn-chunky flex items-center gap-2 bg-[var(--sky)] px-5 py-3 text-white"
          >
            <Volume2 size={20} /> আগে শোনো
          </button>
        )}
        {!useTyping && (
          <button
            type="button"
            onClick={listen}
            disabled={listening}
            aria-label={`Mic চেপে বলো: ${sentence}`}
            className={`btn-chunky flex items-center gap-2 px-5 py-3 text-white ${
              listening ? "bg-[var(--coral)]" : "bg-[var(--accent)]"
            }`}
          >
            <Mic size={20} /> {listening ? "শুনছি… বলো!" : "Mic চেপে বলো"}
          </button>
        )}
      </div>
      {!micSupported && (
        <p className="mt-3 rounded-2xl bg-orange-50 p-3 font-medium text-orange-800 dark:bg-orange-950 dark:text-orange-200">
          এই browser-এ mic recognition নেই — তাই speaking-এর উত্তর লিখে দিতে হবে (typing
          fallback)। লিখে দিলে প্রতি বাক্যে সর্বোচ্চ ৩/৫ পাওয়া যাবে, আর report card-এ
          fallback-এর কথা স্পষ্ট লেখা থাকবে।
        </p>
      )}
      {micSupported && !useTyping && (
        <button
          type="button"
          onClick={() => setUseTyping(true)}
          className="mt-3 font-bold text-[var(--dim)] underline"
        >
          Mic কাজ করছে না? লিখে উত্তর দাও (fallback — সর্বোচ্চ ৩/৫)
        </button>
      )}
      {useTyping && (
        <div className="mt-4">
          <label className="block">
            <span className="font-semibold">
              {item.repeat ? "বাক্যটা নিজে টাইপ করে লেখো:" : "তোমার উত্তরটা টাইপ করে লেখো (৪–৬ বাক্য):"}
            </span>
            <input
              type="text"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder={item.repeat ? "এখানে বাক্যটা লেখো…" : "এখানে নিজের ভাষায় লেখো…"}
              aria-label={`বাক্যটা টাইপ করো: ${sentence}`}
              className="mt-2 w-full rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-4 text-lg outline-none focus:border-[var(--accent)]"
            />
          </label>
          <button
            type="button"
            disabled={!typed.trim()}
            onClick={() => {
              onAttempt({ score: scoreOf(typed, "typing"), method: "typing", heard: typed });
            }}
            className="btn-chunky mt-3 bg-[var(--accent)] px-6 py-3.5 text-lg text-[var(--on-accent)]"
          >
            উত্তর জমা দাও
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-3 rounded-2xl bg-orange-50 p-3 font-medium text-orange-800 dark:bg-orange-950 dark:text-orange-200">
          {error}
        </p>
      )}
      {attempt && (
        <p role="status" className="pop-in mt-4 rounded-2xl bg-[var(--surface-alt)] p-4 font-medium">
          {attempt.method === "mic" ? "তুমি বললে" : "তুমি লিখলে"}: “{attempt.heard}” — এই
          বাক্যে পেয়েছ <b>{attempt.score}/5</b>
          {attempt.method === "typing" ? " (typing fallback)" : ""}। আবার চেষ্টা করতে পারো,
          শেষ চেষ্টাটাই গণনা হবে।
        </p>
      )}
    </div>
  );
}

// ---------- Exam draft (autosave) ----------
// Exam চলাকালে উত্তরগুলো এই device-এ save থাকে — refresh বা ভুলে বেরিয়ে
// গেলেও আবার ঢুকলে যেখানে ছিলে সেখান থেকে শুরু করা যায়।
interface ExamDraft {
  exam: ExamSet;
  phase: number;
  vocabPicks: (string | null)[];
  grammarPicks: (string | null)[];
  listeningPicks: (string | null)[];
  readingPicks: (string | null)[];
  writingTexts: string[];
  speakingAttempts: (SpeakingAttempt | null)[];
  savedAt: number;
}

const draftKey = (level: number) => `english-master-exam-draft-${level}`;

function loadDraft(level: number): ExamDraft | null {
  try {
    const raw = window.localStorage.getItem(draftKey(level));
    if (!raw) return null;
    const d = JSON.parse(raw) as ExamDraft;
    if (
      !d.exam ||
      d.exam.vocabulary?.length !== 10 ||
      d.exam.grammar?.length !== 10 ||
      d.exam.listening?.length !== 5 ||
      d.exam.reading?.questions?.length !== 5 ||
      d.exam.writing?.length !== 3 ||
      d.exam.speaking?.length !== 2 ||
      !Array.isArray(d.vocabPicks)
    ) {
      return null;
    }
    return d;
  } catch {
    return null;
  }
}

function clearDraft(level: number) {
  try {
    window.localStorage.removeItem(draftKey(level));
  } catch {
    /* storage না থাকলে কিছু করার নেই */
  }
}

export function ExamView({
  state,
  level,
  onExit,
  onSubmit,
  onOpenLevel,
  onGoWorld,
  onCertificate,
}: {
  state: AppState;
  level: number;
  onExit: () => void;
  /** Server confirm করলে true — report card তখনই "save হয়েছে" বলবে */
  onSubmit: (result: ExamSubmit) => Promise<boolean>;
  onOpenLevel: (level: number) => void;
  onGoWorld: () => void;
  onCertificate: () => void;
}) {
  const meta = levelMeta(level);
  const chapter = chapterOf(level);
  // আগের attempt-এর প্রশ্ন এড়িয়ে নতুন set; pass/best aggregate থেকে
  const [previous] = useState(() => {
    const attempts = state.exams.filter((e) => e.level === level);
    const stat = state.levelStats?.find((x) => x.level === level);
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    return {
      attempts: stat?.attempts ?? attempts.length,
      passedBefore: stat?.passed ?? attempts.some((e) => e.passed),
      bestBefore: stat?.best ?? (attempts.length ? Math.max(...attempts.map((e) => e.total)) : null),
      avoidKeys: attempts[0]?.questionKeys ?? [],
      attemptedToday: attempts.some((e) => e.takenAt >= todayStart.getTime()),
    };
  });
  const avoidRef = useRef<string[]>(previous.avoidKeys);
  const [draft] = useState<ExamDraft | null>(() => loadDraft(level));
  const [restored, setRestored] = useState<boolean>(Boolean(draft));
  const [exam, setExam] = useState<ExamSet>(
    () => draft?.exam ?? buildExam(level, previous.avoidKeys),
  );
  const [phase, setPhase] = useState<"intro" | number | "report">(
    draft ? Math.min(5, Math.max(0, draft.phase)) : "intro",
  );
  const [accent, setAccent] = useState<Accent>("en-US");
  const [rate, setRate] = useState(0.88);
  const [vocabPicks, setVocabPicks] = useState<(string | null)[]>(
    draft?.vocabPicks ?? Array(10).fill(null),
  );
  const [grammarPicks, setGrammarPicks] = useState<(string | null)[]>(
    draft?.grammarPicks ?? Array(10).fill(null),
  );
  const [listeningPicks, setListeningPicks] = useState<(string | null)[]>(
    draft?.listeningPicks ?? Array(5).fill(null),
  );
  const [readingPicks, setReadingPicks] = useState<(string | null)[]>(
    draft?.readingPicks ?? Array(5).fill(null),
  );
  const [writingTexts, setWritingTexts] = useState<string[]>(
    draft?.writingTexts ?? Array(3).fill(""),
  );
  const [speakingAttempts, setSpeakingAttempts] = useState<(SpeakingAttempt | null)[]>(
    draft?.speakingAttempts ?? Array(2).fill(null),
  );
  const [finalScores, setFinalScores] = useState<Record<SkillKey, number> | null>(null);
  const [finalReview, setFinalReview] = useState<ExamReview | null>(null);
  const [speakingMethod, setSpeakingMethod] = useState<"mic" | "typing">("mic");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const passedBefore = previous.passedBefore;

  const hasAnswers =
    vocabPicks.some(Boolean) ||
    grammarPicks.some(Boolean) ||
    listeningPicks.some(Boolean) ||
    readingPicks.some(Boolean) ||
    writingTexts.some((t) => t.trim().length > 0) ||
    speakingAttempts.some(Boolean);

  // Draft autosave: উত্তর বদলালেই এই device-এ save
  useEffect(() => {
    if (phase === "report") return;
    try {
      if (!hasAnswers && phase === "intro") {
        window.localStorage.removeItem(draftKey(level));
        return;
      }
      const data: ExamDraft = {
        exam,
        phase: typeof phase === "number" ? phase : 0,
        vocabPicks,
        grammarPicks,
        listeningPicks,
        readingPicks,
        writingTexts,
        speakingAttempts,
        savedAt: Date.now(),
      };
      window.localStorage.setItem(draftKey(level), JSON.stringify(data));
    } catch {
      /* storage ভরা/বন্ধ থাকলে exam চলবে, শুধু draft থাকবে না */
    }
  }, [level, exam, phase, vocabPicks, grammarPicks, listeningPicks, readingPicks, writingTexts, speakingAttempts, hasAnswers]);

  // Refresh/বন্ধ করার আগে সতর্কতা (exam চলাকালে)
  useEffect(() => {
    if (typeof phase !== "number") return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  const requestExit = () => {
    if (hasAnswers && phase !== "report") setConfirmExit(true);
    else onExit();
  };

  const reset = (next: ExamSet) => {
    clearDraft(level);
    setRestored(false);
    setSaveError(false);
    setConfirmExit(false);
    setExam(next);
    setVocabPicks(Array(10).fill(null));
    setGrammarPicks(Array(10).fill(null));
    setListeningPicks(Array(5).fill(null));
    setReadingPicks(Array(5).fill(null));
    setWritingTexts(Array(3).fill(""));
    setSpeakingAttempts(Array(2).fill(null));
    setFinalScores(null);
    setFinalReview(null);
    setPhase("intro");
  };

  const retake = () => {
    // সদ্য দেওয়া exam-এর প্রশ্ন এড়িয়ে নতুন set — হুবহু এক থাকবে না
    const avoid = [...avoidRef.current, ...examQuestionKeys(exam)];
    avoidRef.current = examQuestionKeys(exam);
    reset(buildExam(level, avoid));
  };

  const sectionDone = [
    vocabPicks.every(Boolean),
    grammarPicks.every(Boolean),
    listeningPicks.every(Boolean),
    readingPicks.every(Boolean),
    writingTexts.every((t) => t.trim().length > 0),
    speakingAttempts.every(Boolean),
  ];

  const submit = async () => {
    if (saving) return;
    const writingScores = exam.writing.map((task, i) =>
      scoreWriting(task, writingTexts[i] ?? ""),
    );
    const scores: Record<SkillKey, number> = {
      vocabulary:
        exam.vocabulary.filter((q, i) => vocabPicks[i] === q.answer).length * 2,
      grammar: exam.grammar.filter((q, i) => grammarPicks[i] === q.answer).length * 2,
      listening:
        exam.listening.filter((q, i) => listeningPicks[i] === q.answer).length * 4,
      reading:
        exam.reading.questions.filter((q, i) => readingPicks[i] === q.answer).length * 3,
      writing: writingScores.reduce((sum, n) => sum + n, 0),
      speaking: speakingAttempts.reduce((sum, a) => sum + (a?.score ?? 0), 0),
    };
    const method = speakingAttempts.some((a) => a?.method === "typing") ? "typing" : "mic";
    const wrongKeys = exam.vocabulary
      .filter((q, i) => vocabPicks[i] !== q.answer)
      .map((q) => q.wordKey);
    // যেগুলো হয়নি তার তালিকা — result-এ দেখাবে আর history-তে save থাকবে
    const review = buildReview(level, exam, {
      vocabPicks,
      grammarPicks,
      listeningPicks,
      readingPicks,
      writingTexts,
      writingScores,
      speakingAttempts,
    });
    setSaving(true);
    setSaveError(false);
    const saved = await onSubmit({
      level,
      ...scores,
      speakingMethod: method,
      wrongKeys,
      reviewJson: JSON.stringify(review),
    });
    setSaving(false);
    if (!saved) {
      // Server confirm করেনি — উত্তরগুলো draft-এ আছে, আবার জমা দেওয়া যাবে
      setSaveError(true);
      return;
    }
    clearDraft(level);
    setFinalScores(scores);
    setFinalReview(review);
    setSpeakingMethod(method);
    setPhase("report");
    window.scrollTo({ top: 0 });
  };

  const sectionNames = [
    "Vocabulary · ২০ নম্বর",
    "Grammar · ২০ নম্বর",
    "Listening · ২০ নম্বর",
    "Reading · ১৫ নম্বর",
    "Writing · ১৫ নম্বর",
    "Speaking · ১০ নম্বর",
  ];

  if (phase === "report" && finalScores) {
    const total = SKILLS.reduce((sum, s) => sum + finalScores[s.key], 0);
    const passed = examPassed(finalScores);
    const weak = SKILLS.filter((s) => finalScores[s.key] < PASS_MIN[s.key]);
    const reward =
      passed && !passedBefore
        ? "+100 XP, +50 coins"
        : previous.attemptedToday
          ? "আজ এই level-এর XP আগেই পেয়েছ — আজ আর যোগ হয়নি"
          : passed
            ? "+20 XP, +10 coins"
            : "+10 XP (চেষ্টার জন্য)";
    return (
      <div className="mx-auto max-w-md px-4 pt-6 md:max-w-2xl">
        <div className="pop-in text-center">
          <div
            className={`bounce-soft mx-auto flex h-24 w-24 items-center justify-center rounded-full text-white shadow-lg ${
              passed ? "bg-[var(--accent)]" : "bg-[var(--amber)]"
            }`}
          >
            <Trophy size={48} />
          </div>
          <h2 className="font-display mt-4 text-3xl font-extrabold">
            {passed ? "মাশা আল্লাহ, তুমি pass করেছ!" : "এবার হয়নি — কিন্তু তুমি পারবে!"}
          </h2>
          <p className="mt-1 text-[var(--dim)]">
            Level {level} · {meta.name} — Final Exam report card
          </p>
          <p className="font-display mt-3 text-6xl font-extrabold">
            {total}
            <span className="text-2xl text-[var(--dim)]">/100</span>
          </p>
          <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-[var(--surface-alt)] px-4 py-1.5 font-bold text-[var(--accent-dark)]">
            <Star size={18} className="text-[var(--amber)]" /> {reward}
            <Coins size={18} className="text-[var(--amber)]" />
          </p>
          {passed && !passedBefore && level < 30 && (
            <p className="mt-3 font-bold text-[var(--accent-dark)]">
              Level {level + 1} ({levelMeta(level + 1).name}) unlock হয়েছে!
            </p>
          )}
          {passed && level === 30 && (
            <p className="mt-3 text-lg font-bold text-[var(--accent-dark)]">
              Graduation! তুমি ENGLISH MASTER-এর ৩০টা level-ই শেষ করেছ — তোমার premium
              certificate তৈরি!
            </p>
          )}
          {passedBefore && (
            <p className="mt-3 font-bold text-[var(--accent-dark)]">
              তুমি আগেই এই level pass করেছিলে
              {level < 30 ? ` — Level ${level + 1} খোলাই আছে` : ""}। এই attempt-এর ফল
              যাই হোক, unlock কেড়ে নেওয়া হয়নি; তোমার সেরা score{" "}
              {Math.max(previous.bestBefore ?? 0, total)}/100।
            </p>
          )}
          {!passed && !passedBefore && (
            <p className="mt-3 text-[var(--dim)]">
              Pass করতে লাগবে মোট কমপক্ষে ৮০ আর প্রতিটা skill-এ কমপক্ষে অর্ধেক। কোনো শাস্তি
              নেই — নিচে যেগুলো হয়নি দেখে revision করো, তারপর আবার exam দাও; প্রতিবার
              নতুন প্রশ্ন আসবে।
            </p>
          )}
        </div>

        <div className="mt-6">
          <SkillBars scores={finalScores} speakingMethod={speakingMethod} />
        </div>

        {finalReview && <ReviewList review={finalReview} />}

        {weak.length > 0 && (
          <div className="card-soft mt-4 p-5">
            <p className="font-display text-lg font-extrabold">Revision সাজেশন</p>
            <ul className="mt-2 grid gap-2">
              {weak.map((skill) => (
                <li key={skill.key} className="flex gap-2 font-medium">
                  <RotateCcw size={18} className="mt-0.5 shrink-0 text-[var(--coral)]" />
                  <span>
                    <b>{skill.label}</b> দুর্বল — {skill.advice}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 grid gap-3">
          {(passed || passedBefore) && level === 30 && (
            <button
              type="button"
              onClick={onCertificate}
              className="btn-chunky flex items-center justify-center gap-2 bg-[#b45309] px-6 py-4 text-lg text-white"
            >
              <Award size={22} /> Graduation certificate দেখো
            </button>
          )}
          {(passed || passedBefore) && level < 30 && (
            <button
              type="button"
              onClick={() => onOpenLevel(level + 1)}
              className="btn-chunky flex items-center justify-center gap-2 bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
            >
              পরের level-এ যাও (Level {level + 1}) <ChevronRight size={22} />
            </button>
          )}
          <button
            type="button"
            onClick={retake}
            className="btn-chunky flex items-center justify-center gap-2 bg-[var(--sky)] px-6 py-4 text-lg text-white"
          >
            <RotateCcw size={20} />{" "}
            {passed || passedBefore
              ? `আগের level (Level ${level}) আবার exam দাও — বাকি ভুল ঠিক করো`
              : "আবার exam দাও (নতুন প্রশ্ন)"}
          </button>
          <button
            type="button"
            onClick={onExit}
            className="btn-chunky flex items-center justify-center gap-2 bg-[var(--surface)] px-6 py-4 text-lg ring-2 ring-[var(--border)]"
          >
            <BookOpen size={20} /> Level {level}-এর lesson-এ ফিরে revision করো
          </button>
          <button
            type="button"
            onClick={onGoWorld}
            className="btn-chunky bg-[var(--surface)] px-6 py-4 text-lg ring-2 ring-[var(--border)]"
          >
            World Map-এ ফিরো
          </button>
        </div>
        <p className="mt-4 pb-2 text-center text-sm text-[var(--dim)]">
          এই result আর ভুলের তালিকা save হয়ে গেছে — Level {level}-এর screen বা
          Profile থেকে যেকোনো সময় আবার দেখতে পারবে।
        </p>
      </div>
    );
  }

  if (phase === "intro") {
    return (
      <div className="mx-auto max-w-md px-4 pt-5 md:max-w-2xl">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Exam থেকে বের হও"
            onClick={requestExit}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
          >
            <ChevronLeft size={22} />
          </button>
          <div>
            <p className="text-sm font-bold" style={{ color: chapter.color }}>
              Level {level} · {meta.name}
            </p>
            <h2 className="font-display text-3xl font-extrabold leading-tight">Final Exam</h2>
          </div>
        </div>
        {confirmExit && (
          <div role="alert" className="pop-in mt-4 rounded-[var(--radius)] bg-orange-50 p-4 text-orange-900 dark:bg-orange-950 dark:text-orange-100">
            <p className="font-bold">Exam থেকে বের হবে?</p>
            <p className="mt-1">তোমার উত্তরগুলো draft হিসেবে এই device-এ save আছে — আবার exam-এ ঢুকলেই যেখানে ছিলে সেখান থেকে শুরু করতে পারবে।</p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={onExit} className="btn-chunky bg-[var(--coral)] px-5 py-3 text-white">বের হও (draft থাকবে)</button>
              <button type="button" onClick={() => setConfirmExit(false)} className="btn-chunky bg-[var(--surface)] px-5 py-3 ring-2 ring-[var(--border)]">Exam-এ থাকো</button>
            </div>
          </div>
        )}
        {restored && (
          <div role="status" className="pop-in mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-4">
            <p className="font-bold text-[var(--accent-dark)]">আগের অসমাপ্ত exam ফিরে এসেছে</p>
            <p className="mt-1">তোমার আগের উত্তরগুলো save ছিল। চাইলে সেখান থেকেই চালিয়ে যাও, অথবা নতুন প্রশ্নে আবার শুরু করো।</p>
            <button
              type="button"
              onClick={() => reset(buildExam(level, previous.avoidKeys))}
              className="btn-chunky mt-3 bg-[var(--surface)] px-5 py-3 ring-2 ring-[var(--border)]"
            >
              Draft মুছে নতুন প্রশ্নে শুরু করো
            </button>
          </div>
        )}
        <div className="card-soft mt-5 p-5">
          <p className="text-lg leading-relaxed">
            মোট <b>১০০ নম্বর</b>, ৬টা section। Pass করতে মোট কমপক্ষে <b>৮০</b> আর প্রতিটা
            skill-এ কমপক্ষে <b>অর্ধেক</b> নম্বর লাগবে। কোনো সময়ের limit নেই, heart নেই — ধীরে
            ধীরে, মন দিয়ে দাও। Fail হলে report card আর unlimited retake। Result-এর নিচে
            যেগুলো হয়নি তার তালিকা সঠিক উত্তরসহ দেখতে পাবে।
          </p>
          {previous.attempts > 0 && (
            <p className="mt-3 rounded-2xl bg-[var(--surface-alt)] p-3.5 font-medium text-[var(--accent-dark)]">
              {previous.passedBefore
                ? `তুমি আগেই pass করেছ (সেরা ${previous.bestBefore}/100) — `
                : `আগের attempt-এ সেরা ${previous.bestBefore}/100 — `}
              এইবার আগের প্রশ্ন যতটা সম্ভব এড়িয়ে নতুন set সাজানো হয়েছে; প্রশ্ন, ক্রম
              আর option বদলে যাবে।
              {previous.passedBefore
                ? " ফল যাই হোক unlock আর সেরা score থাকবে।"
                : ""}
            </p>
          )}
          <ul className="mt-4 grid gap-2">
            {SKILLS.map((skill) => (
              <li
                key={skill.key}
                className="flex items-center justify-between rounded-2xl bg-[var(--surface-alt)] px-4 py-3 font-bold"
              >
                <span className="font-display">{skill.label}</span>
                <span>{skill.max} নম্বর</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-semibold">Listening/Speaking-এর accent আর গতি:</p>
          <div className="mt-2">
            <AccentSpeedPicker accent={accent} setAccent={setAccent} rate={rate} setRate={setRate} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPhase(0)}
          className="btn-chunky mt-6 flex w-full items-center justify-center gap-2 bg-[var(--accent)] px-6 py-4 text-xl text-[var(--on-accent)]"
        >
          <Play size={24} /> Exam শুরু করো
        </button>
      </div>
    );
  }

  const section = phase as number;
  const setPick = (
    setter: React.Dispatch<React.SetStateAction<(string | null)[]>>,
    i: number,
    value: string,
  ) => setter((prev) => prev.map((p, j) => (j === i ? value : p)));

  return (
    <div className="mx-auto max-w-md px-4 pt-5 md:max-w-2xl">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Exam থেকে বের হও"
          onClick={requestExit}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
        >
          <X size={20} />
        </button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-[var(--surface-alt)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
            style={{ width: `${((section + 1) / 6) * 100}%` }}
          />
        </div>
        <span className="font-display font-bold text-[var(--dim)]">{section + 1}/6</span>
      </div>
      <h2 className="font-display mt-4 text-3xl font-extrabold">{sectionNames[section]}</h2>
      <p className="mt-1 text-[var(--dim)]">
        Level {level} · {meta.name} — সব প্রশ্নের উত্তর দিলে পরের section খুলবে।
        উত্তরগুলো আপনাআপনি draft হিসেবে save হচ্ছে।
      </p>
      {restored && (
        <p role="status" className="mt-3 rounded-2xl bg-[var(--surface-alt)] p-3.5 font-medium text-[var(--accent-dark)]">
          আগের অসমাপ্ত exam থেকে ফিরে এসেছ — উত্তরগুলো আগের মতোই আছে।
        </p>
      )}
      {confirmExit && (
        <div role="alert" className="pop-in mt-4 rounded-[var(--radius)] bg-orange-50 p-4 text-orange-900 dark:bg-orange-950 dark:text-orange-100">
          <p className="font-bold">Exam থেকে বের হবে?</p>
          <p className="mt-1">উত্তরগুলো draft হিসেবে save আছে — আবার ঢুকলেই এখান থেকে শুরু করতে পারবে।</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={onExit} className="btn-chunky bg-[var(--coral)] px-5 py-3 text-white">বের হও (draft থাকবে)</button>
            <button type="button" onClick={() => setConfirmExit(false)} className="btn-chunky bg-[var(--surface)] px-5 py-3 ring-2 ring-[var(--border)]">Exam-এ থাকো</button>
          </div>
        </div>
      )}
      {saveError && (
        <div role="alert" className="pop-in mt-4 rounded-[var(--radius)] bg-red-50 p-4 text-red-900 dark:bg-red-950 dark:text-red-100">
          <p className="font-bold">Result save হয়নি</p>
          <p className="mt-1">Save নিশ্চিত হয়নি, তাই result এখনো save হয়নি। উত্তরগুলো draft-এ নিরাপদ আছে — নিচের বোতামে আবার জমা দাও।</p>
        </div>
      )}

      {section === 0 && (
        <div className="mt-5 grid gap-4">
          {exam.vocabulary.map((q, i) => (
            <div key={`${q.q}-${i}`} className="card-soft p-4">
              <p className="text-sm font-bold text-[var(--dim)]">প্রশ্ন {i + 1} · ২ নম্বর</p>
              <p className="font-display mt-1 text-lg font-bold leading-snug">{q.q}</p>
              <ExamOptions
                options={q.options}
                picked={vocabPicks[i] ?? null}
                onPick={(v) => setPick(setVocabPicks, i, v)}
                labelPrefix={`Vocabulary প্রশ্ন ${i + 1}-এর উত্তর`}
              />
            </div>
          ))}
        </div>
      )}

      {section === 1 && (
        <div className="mt-5 grid gap-4">
          {exam.grammar.map((q, i) => (
            <div key={`${q.q}-${i}`} className="card-soft p-4">
              <p className="text-sm font-bold text-[var(--dim)]">প্রশ্ন {i + 1} · ২ নম্বর</p>
              <p className="font-display mt-1 text-lg font-bold leading-snug">{q.q}</p>
              <ExamOptions
                options={q.options}
                picked={grammarPicks[i] ?? null}
                onPick={(v) => setPick(setGrammarPicks, i, v)}
                labelPrefix={`Grammar প্রশ্ন ${i + 1}-এর উত্তর`}
              />
            </div>
          ))}
        </div>
      )}

      {section === 2 && (
        <div className="mt-5 grid gap-4">
          <AccentSpeedPicker accent={accent} setAccent={setAccent} rate={rate} setRate={setRate} />
          {exam.listening.map((item, i) => (
            <div key={`${item.text}-${i}`} className="card-soft p-4">
              <p className="text-sm font-bold text-[var(--dim)]">প্রশ্ন {i + 1} · ৪ নম্বর</p>
              <div className="mt-2 flex items-center gap-3">
                <button
                  type="button"
                  aria-label={`Listening প্রশ্ন ${i + 1} শোনো`}
                  onClick={() => speak(item.text, accent, rate)}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--sky)] text-white shadow-[0_3px_0_rgba(0,0,0,0.18)] transition active:translate-y-0.5"
                >
                  <Volume2 size={22} />
                </button>
                <p className="font-display text-lg font-bold">{item.q}</p>
              </div>
              <ExamOptions
                options={item.options}
                picked={listeningPicks[i] ?? null}
                onPick={(v) => setPick(setListeningPicks, i, v)}
                labelPrefix={`Listening প্রশ্ন ${i + 1}-এর উত্তর`}
              />
            </div>
          ))}
        </div>
      )}

      {section === 3 && (
        <div className="mt-5 grid gap-4">
          <div className="card-soft p-5">
            <h3 className="font-display text-xl font-extrabold">{exam.reading.title}</h3>
            <p className="mt-2 text-lg leading-relaxed">{exam.reading.passage}</p>
          </div>
          {exam.reading.questions.map((q, i) => (
            <div key={`${q.q}-${i}`} className="card-soft p-4">
              <p className="text-sm font-bold text-[var(--dim)]">প্রশ্ন {i + 1} · ৩ নম্বর</p>
              <p className="font-display mt-1 text-lg font-bold leading-snug">{q.q}</p>
              <ExamOptions
                options={q.options}
                picked={readingPicks[i] ?? null}
                onPick={(v) => setPick(setReadingPicks, i, v)}
                labelPrefix={`Reading প্রশ্ন ${i + 1}-এর উত্তর`}
              />
            </div>
          ))}
        </div>
      )}

      {section === 4 && (
        <div className="mt-5 grid gap-4">
          {exam.writing.map((task, i) => (
            <div key={`${task.promptBn}-${i}`} className="card-soft p-5">
              <p className="text-sm font-bold text-[var(--dim)]">Task {i + 1} · ৫ নম্বর</p>
              <p className="font-display mt-1 text-lg font-bold">{task.promptBn}</p>
              <p className="mt-1 text-sm text-[var(--dim)]">Hint: {task.hint}</p>
              <label className="mt-3 block">
                <span className="sr-only">Writing task {i + 1}-এর উত্তর লেখো</span>
                <textarea
                  value={writingTexts[i] ?? ""}
                  onChange={(e) =>
                    setWritingTexts((prev) =>
                      prev.map((t, j) => (j === i ? e.target.value : t)),
                    )
                  }
                  rows={3}
                  placeholder="এখানে English-এ লেখো…"
                  aria-label={`Writing task ${i + 1}-এর উত্তর`}
                  className="w-full rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-4 text-lg outline-none focus:border-[var(--accent)]"
                />
              </label>
            </div>
          ))}
        </div>
      )}

      {section === 5 && (
        <div className="mt-5 grid gap-4">
          <AccentSpeedPicker accent={accent} setAccent={setAccent} rate={rate} setRate={setRate} />
          {exam.speaking.map((item, i) => (
            <ExamSpeakingItem
              key={`${item.prompt}-${i}`}
              item={item}
              accent={accent}
              rate={rate}
              attempt={speakingAttempts[i] ?? null}
              onAttempt={(a) =>
                setSpeakingAttempts((prev) => prev.map((p, j) => (j === i ? a : p)))
              }
            />
          ))}
        </div>
      )}

      <div className="mt-6 flex gap-3">
        {section > 0 && (
          <button
            type="button"
            onClick={() => {
              setPhase(section - 1);
              window.scrollTo({ top: 0 });
            }}
            className="btn-chunky flex items-center gap-1 bg-[var(--surface)] px-5 py-4 text-lg ring-2 ring-[var(--border)]"
          >
            <ChevronLeft size={22} /> পিছনে
          </button>
        )}
        {section < 5 ? (
          <button
            type="button"
            disabled={!sectionDone[section]}
            onClick={() => {
              setPhase(section + 1);
              window.scrollTo({ top: 0 });
            }}
            className="btn-chunky flex flex-1 items-center justify-center gap-1 bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
          >
            {sectionDone[section] ? "পরের section" : "সব উত্তর দাও আগে"}
            <ChevronRight size={22} />
          </button>
        ) : (
          <button
            type="button"
            disabled={!sectionDone[5] || saving}
            onClick={submit}
            className="btn-chunky flex flex-1 items-center justify-center gap-2 bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
          >
            <Trophy size={22} />
            {saving
              ? "Save হচ্ছে…"
              : saveError
                ? "আবার জমা দাও"
                : sectionDone[5]
                  ? "Exam জমা দাও — report card দেখো"
                  : "Speaking শেষ করো আগে"}
          </button>
        )}
      </div>
    </div>
  );
}

// ---------- Boss Battle (chapter-end challenge) ----------
export function BossBattleView({
  chapter,
  onExit,
  recordQuiz,
}: {
  chapter: number;
  onExit: () => void;
  recordQuiz: (ck: string[], wk: string[], correct: number) => void;
}) {
  const chapterMeta = CHAPTERS[chapter - 1] as (typeof CHAPTERS)[number];
  const [questions, setQuestions] = useState<MCQ[]>(() => buildBossBattle(chapter));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const rewarded = useRef(false);
  const q = questions[idx];

  const restart = () => {
    setQuestions(buildBossBattle(chapter));
    setIdx(0);
    setPicked(null);
    setCorrect(0);
    setDone(false);
    rewarded.current = false;
  };

  if (done) {
    const won = correct >= 7;
    return (
      <div className="pop-in mx-auto max-w-md px-4 pt-10 text-center md:max-w-2xl">
        <div
          className="bounce-soft mx-auto flex h-24 w-24 items-center justify-center rounded-full text-white shadow-lg"
          style={{ background: won ? chapterMeta.color : "var(--amber)" }}
        >
          <Swords size={48} />
        </div>
        <h2 className="font-display mt-4 text-3xl font-extrabold">
          {won ? "Boss পরাজিত! মাশা আল্লাহ!" : "Boss এবার জিতল — আবার চেষ্টা করো!"}
        </h2>
        <p className="mt-2 text-lg text-[var(--dim)]">
          Chapter {chapter} ({chapterMeta.name}) Boss Battle-এ {questions.length}টার মধ্যে{" "}
          <b className="text-[var(--text)]">{correct}টা</b> ঠিক। জিততে লাগে কমপক্ষে ৭টা।
        </p>
        <p className="font-display mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--surface-alt)] px-5 py-2 text-xl font-bold text-[var(--accent-dark)]">
          <Star size={22} className="text-[var(--amber)]" /> +{correct * 5} XP
        </p>
        <div className="mt-8 grid gap-3">
          <button
            type="button"
            onClick={restart}
            className="btn-chunky flex items-center justify-center gap-2 bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
          >
            <RotateCcw size={20} /> আবার Boss Battle (নতুন প্রশ্ন)
          </button>
          <button
            type="button"
            onClick={onExit}
            className="btn-chunky bg-[var(--surface)] px-6 py-4 text-lg ring-2 ring-[var(--border)]"
          >
            World Map-এ ফিরো
          </button>
        </div>
      </div>
    );
  }

  if (!q) return null;
  return (
    <div className="mx-auto max-w-md px-4 pt-5 md:max-w-2xl">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Boss Battle থেকে বের হও"
          onClick={onExit}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
        >
          <X size={20} />
        </button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-[var(--surface-alt)]">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${((idx + (picked ? 1 : 0)) / questions.length) * 100}%`,
              background: chapterMeta.color,
            }}
          />
        </div>
        <span className="font-display font-bold text-[var(--dim)]">
          {idx + 1}/{questions.length}
        </span>
      </div>
      <h2 className="font-display mt-4 flex items-center gap-2 text-3xl font-extrabold">
        <Swords size={30} style={{ color: chapterMeta.color }} /> Boss Battle
      </h2>
      <p className="mt-1 text-[var(--dim)]">
        Chapter {chapter} · {chapterMeta.name} — ৫টা level মিশিয়ে ১০টা challenge প্রশ্ন। কমপক্ষে
        ৭টা ঠিক হলেই Boss পরাজিত!
      </p>
      <div className="card-soft pop-in mt-5 p-5" key={idx}>
        <p className="font-display text-xl font-bold leading-snug">{q.q}</p>
        <div className="mt-4 grid gap-2.5">
          {q.options.map((opt) => {
            const isAnswer = opt === q.answer;
            const isPicked = opt === picked;
            let cls = "bg-[var(--surface)] ring-[var(--border)]";
            if (picked && isAnswer) cls = "bg-[var(--surface-alt)] ring-[var(--accent)] text-[var(--accent-dark)]";
            else if (picked && isPicked) cls = "bg-red-50 ring-[var(--coral)] text-[var(--coral)] shake-x";
            else if (picked) cls = "bg-[var(--surface)] ring-[var(--border)] opacity-50";
            return (
              <button
                key={opt}
                type="button"
                aria-label={`উত্তর: ${opt}`}
                disabled={picked !== null}
                onClick={() => {
                  setPicked(opt);
                  if (opt === q.answer) setCorrect((c) => c + 1);
                }}
                className={`font-display flex items-center justify-between rounded-xl px-4 py-3.5 text-left text-lg font-bold ring-2 transition ${cls}`}
              >
                <span>{opt}</span>
                {picked && isAnswer && <Check size={22} />}
                {picked && isPicked && !isAnswer && <X size={22} />}
              </button>
            );
          })}
        </div>
        {picked && (
          <div role="status" className="pop-in mt-4">
            <p className="font-medium">
              {picked === q.answer
                ? "ঠিক! Boss-এর গায়ে আঘাত লাগল!"
                : `সঠিক উত্তর: ${q.answer}। সমস্যা নেই, পরেরটায় ধরো!`}
            </p>
            <button
              type="button"
              onClick={() => {
                if (idx + 1 >= questions.length) {
                  setDone(true);
                  if (!rewarded.current) {
                    rewarded.current = true;
                    recordQuiz([], [], correct);
                  }
                  window.scrollTo({ top: 0 });
                } else {
                  setIdx(idx + 1);
                  setPicked(null);
                }
              }}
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

// ---------- Graduation certificate ----------
function certificateId(name: string, score: number | null, date: string): string {
  const seed = `${name}|${score ?? "preview"}|${date}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return `EM-${date.slice(0, 4)}-${hash.toString(36).toUpperCase().padStart(6, "0").slice(0, 6)}`;
}

export function CertificateView({
  state,
  onBack,
}: {
  state: AppState;
  onBack: () => void;
}) {
  const [name, setName] = useState("Abdul Latif Ayan");
  const [downloaded, setDownloaded] = useState(false);
  const stat30 = state.levelStats?.find((x) => x.level === 30);
  const level30 = state.exams.filter((e) => e.level === 30 && e.passed);
  const graduated = stat30?.passed ?? level30.length > 0;
  const best = graduated
    ? (stat30?.best ?? Math.max(...level30.map((e) => e.total)))
    : null;
  const passDate = graduated
    ? new Date(stat30?.firstPassedAt ?? Math.min(...level30.map((e) => e.takenAt)))
    : new Date();
  const dateStr = passDate.toISOString().slice(0, 10);
  const dateLabel = passDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const certId = certificateId(name.trim() || "Abdul Latif Ayan", best, dateStr);

  const downloadPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1600;
    canvas.height = 1130;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0b1f4b";
    ctx.fillRect(0, 0, 1600, 1130);
    ctx.strokeStyle = "#c9a227";
    ctx.lineWidth = 6;
    ctx.strokeRect(40, 40, 1520, 1050);
    ctx.lineWidth = 2;
    ctx.strokeRect(64, 64, 1472, 1002);
    ctx.textAlign = "center";
    ctx.fillStyle = "#c9a227";
    ctx.font = "700 34px Georgia, serif";
    ctx.fillText("ENGLISH MASTER", 800, 170);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 64px Georgia, serif";
    ctx.fillText("CERTIFICATE OF", 800, 270);
    ctx.fillText("ENGLISH MASTERY", 800, 350);
    ctx.fillStyle = "#c9a227";
    ctx.fillRect(550, 395, 500, 4);
    ctx.fillStyle = "#dbe4ff";
    ctx.font = "32px Georgia, serif";
    ctx.fillText("This certificate is proudly presented to", 800, 480);
    ctx.fillStyle = "#ffffff";
    ctx.font = "italic 700 72px Georgia, serif";
    ctx.fillText(name.trim() || "Abdul Latif Ayan", 800, 585);
    ctx.fillStyle = "#dbe4ff";
    ctx.font = "30px Georgia, serif";
    ctx.fillText("for completing all 30 levels of the ENGLISH MASTER adventure", 800, 670);
    ctx.fillText(
      best !== null ? `Final Level Score: ${best} / 100` : "Preview — Level 30 pass করলে আসল certificate হবে",
      800,
      730,
    );
    ctx.font = "28px Georgia, serif";
    ctx.fillText(`Date: ${dateLabel}`, 420, 900);
    ctx.fillText(`Certificate ID: ${certId}`, 1180, 900);
    ctx.fillStyle = "#8fa3d9";
    ctx.font = "24px Georgia, serif";
    ctx.fillText("Play More. Learn More. Speak Better.", 800, 990);
    if (!graduated) {
      ctx.save();
      ctx.translate(800, 565);
      ctx.rotate(-0.32);
      ctx.fillStyle = "rgba(201,162,39,0.35)";
      ctx.font = "700 150px Georgia, serif";
      ctx.fillText("PREVIEW", 0, 0);
      ctx.restore();
    }
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `english-master-certificate-${certId}.png`;
      a.click();
      URL.revokeObjectURL(url);
      setDownloaded(true);
    }, "image/png");
  };

  return (
    <div className="mx-auto max-w-md px-4 pt-5 md:max-w-2xl">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="পিছনে ফিরো"
          onClick={onBack}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
        >
          <ChevronLeft size={22} />
        </button>
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-tight">
            {graduated ? "Graduation!" : "Certificate preview"}
          </h2>
          <p className="text-[var(--dim)]">
            {graduated
              ? "মাশা আল্লাহ — ৩০টা level-ই শেষ! এটা তোমার certificate।"
              : "Level 30 pass করলেই এই certificate তোমার নামে আসল হবে। এখন preview দেখো।"}
          </p>
        </div>
      </div>

      <label className="mt-5 block">
        <span className="font-semibold">Certificate-এ নাম (নিজের মতো বদলে নাও)</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Certificate-এ নাম"
          className="mt-2 w-full rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-4 text-lg outline-none focus:border-[var(--accent)]"
        />
      </label>

      <div className="relative mt-5 overflow-hidden rounded-[24px] bg-[#0b1f4b] p-6 text-center text-white shadow-[0_8px_0_rgba(0,0,0,0.2)] sm:p-10">
        <div className="pointer-events-none absolute inset-3 rounded-[18px] border-2 border-[#c9a227]" />
        <div className="pointer-events-none absolute inset-5 rounded-[14px] border border-[#c9a227]/60" />
        {!graduated && (
          <p
            aria-hidden="true"
            className="font-display pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] text-6xl font-extrabold tracking-widest text-[#c9a227]/30"
          >
            PREVIEW
          </p>
        )}
        <div className="relative">
          <GraduationCap size={44} className="mx-auto text-[#c9a227]" />
          <p className="font-display mt-2 font-extrabold tracking-[0.3em] text-[#c9a227]">
            ENGLISH MASTER
          </p>
          <h3 className="font-display mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
            CERTIFICATE OF
            <br />
            ENGLISH MASTERY
          </h3>
          <div className="mx-auto mt-4 h-1 w-40 bg-[#c9a227]" />
          <p className="mt-5 text-[#dbe4ff]">This certificate is proudly presented to</p>
          <p className="font-display mt-2 text-4xl font-extrabold italic leading-tight">
            {name.trim() || "Abdul Latif Ayan"}
          </p>
          <p className="mt-4 text-[#dbe4ff]">
            for completing all 30 levels of the ENGLISH MASTER adventure —
            listening, speaking, reading, writing, grammar and vocabulary.
          </p>
          <p className="font-display mt-4 text-xl font-extrabold text-[#c9a227]">
            {best !== null ? `Final Level Score: ${best} / 100` : "Final score Level 30 pass-এর পর বসবে"}
          </p>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-4 text-left">
            <div>
              <p className="text-sm text-[#8fa3d9]">Date</p>
              <p className="font-display font-bold">{dateLabel}</p>
              <p className="mt-3 text-sm text-[#8fa3d9]">Certificate ID</p>
              <p className="font-display font-bold">{certId}</p>
            </div>
            <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#c9a227]/70 p-2 text-center">
              <p className="text-xs font-bold leading-snug text-[#dbe4ff]">
                QR verification backend ধাপে আসবে
              </p>
            </div>
          </div>
          <p className="mt-6 text-sm italic text-[#8fa3d9]">
            Play More. Learn More. Speak Better.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={downloadPng}
        className="btn-chunky mt-6 flex w-full items-center justify-center gap-2 bg-[#0b1f4b] px-6 py-4 text-lg text-white"
      >
        <Download size={22} /> Certificate download করো (PNG)
      </button>
      {downloaded && (
        <p role="status" className="mt-3 text-center font-semibold text-[var(--accent-dark)]">
          Download শুরু হয়েছে — ছবিটা browser/Files-এ খুলে print বা PDF করতে পারবে।
        </p>
      )}
      <p className="mt-4 pb-2 text-center text-sm text-[var(--dim)]">
        এটা ENGLISH MASTER app-এর নিজের certificate — কোনো সরকারি বা প্রাতিষ্ঠানিক স্বীকৃতির দাবি
        নয়। QR দিয়ে যাচাই করার ব্যবস্থা backend ধাপে আসবে।
      </p>
    </div>
  );
}
