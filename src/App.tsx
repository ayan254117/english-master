import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
Award,
BookOpen,
Check,
ClipboardCheck,
ChevronLeft,
ChevronRight,
Coins,
ExternalLink,
Flame,
Gamepad2,
GraduationCap,
Home,
Map as MapIcon,
Mic,
Play,
RotateCcw,
Star,
Target,
Trophy,
User,
X,
} from "lucide-react";
import { api, type ApiResponse } from "./api";
import {
LESSONS,
ROADMAP,
SHEET_URL,
type Lesson,
} from "./data";
import { QuizSession } from "./quiz";
import { SpeakBtn, SpeakingPractice } from "./speech";
import { chapterOf, levelMeta } from "./levelMeta";
import { BadgesCard, PetCard, currentLevel, passedLevels } from "./progressUi";
import { SkillBars } from "./skills";
import type { ExamSubmit } from "./world";
import appIcon from "./icon";

// ভারী অংশগুলো lazy: Level 6–30-এর lesson content আর শব্দের জগতের ৩,১৫০
// word Home খুললেই আসে না — ওই screen-এ গেলেই load হয়।
const WorldView = lazy(() => import("./world").then((m) => ({ default: m.WorldView })));
const LevelView = lazy(() => import("./world").then((m) => ({ default: m.LevelView })));
const ExamView = lazy(() => import("./world").then((m) => ({ default: m.ExamView })));
const BossBattleView = lazy(() =>
  import("./world").then((m) => ({ default: m.BossBattleView })),
);
const CertificateView = lazy(() =>
  import("./world").then((m) => ({ default: m.CertificateView })),
);
const ExamHistoryView = lazy(() =>
  import("./review").then((m) => ({ default: m.ExamHistoryView })),
);
const WordWorldView = lazy(() =>
  import("./wordworld").then((m) => ({ default: m.WordWorldView })),
);
const PlayView = lazy(() => import("./play").then((m) => ({ default: m.PlayView })));
const VoiceView = lazy(() => import("./play").then((m) => ({ default: m.VoiceView })));
const CheckReportView = lazy(() =>
  import("./checkReport").then((m) => ({ default: m.CheckReportView })),
);

function ViewLoading() {
  return (
    <div className="px-4 pt-24 text-center" role="status">
      <div className="bounce-soft mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent)] text-white">
        <GraduationCap size={40} />
      </div>
      <p className="font-display mt-4 text-xl font-bold">লোড হচ্ছে…</p>
    </div>
  );
}

type State = ApiResponse<typeof api, "getState">;
type View =
  | "home"
  | "world"
  | "words"
  | "play"
  | "voice"
  | "profile"
  | "level"
  | "exam"
  | "roadmap"
  | "lesson"
  | "boss"
  | "certificate"
  | "history"
  | "check";

function todayStr(): string {
  const d = new Date();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

// ---------- Lesson flow ----------
function LessonFlow({
  lesson,
  alreadyDone,
  onComplete,
  onExit,
  recordQuiz,
}: {
  lesson: Lesson;
  alreadyDone: boolean;
  onComplete: (day: number) => void;
  onExit: () => void;
  recordQuiz: (correctKeys: string[], wrongKeys: string[], correct: number) => void;
}) {
  const [step, setStep] = useState(0);
  const steps = ["নতুন word", "Grammar", "বাক্য", "বলার practice", "ছোট quiz"];
  const quizDone = useRef(false);

  if (step === 5) {
    return (
      <div className="pop-in mx-auto max-w-md px-4 pt-12 text-center">
        <div className="bounce-soft mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg">
          <GraduationCap size={48} />
        </div>
        <h2 className="font-display text-3xl font-extrabold">
          দিন {lesson.day} শেষ, মাশা আল্লাহ!
        </h2>
        <p className="mt-3 text-lg text-[var(--dim)]">
          তুমি আজ শিখলে: <b className="text-[var(--text)]">{lesson.titleEn}</b>
          {!alreadyDone && (
            <>
              <br />
              <span className="font-display mt-2 inline-flex items-center gap-2 rounded-full bg-[var(--surface-alt)] px-5 py-2 font-bold text-[var(--accent-dark)]">
                <Star size={20} className="text-[var(--amber)]" /> +50 XP
              </span>
            </>
          )}
        </p>
        <button
          type="button"
          onClick={onExit}
          className="btn-chunky mt-8 w-full bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
        >
          হোমে ফিরো
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 pt-4">
      <div className="mb-4 flex items-center gap-3">
        <button
          type="button"
          aria-label="Lesson থেকে বের হও"
          onClick={onExit}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
        >
          <X size={20} />
        </button>
        <div className="flex flex-1 gap-1.5" aria-label={`ধাপ ${step + 1} / ${steps.length}`}>
          {steps.map((s, i) => (
            <div
              key={s}
              className={`h-3 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-[var(--accent)]" : "bg-[var(--surface-alt)]"
              }`}
            />
          ))}
        </div>
      </div>
      <p className="text-sm font-semibold text-[var(--dim)]">
        দিন {lesson.day} · {lesson.titleBn} — ধাপ {step + 1}: {steps[step]}
      </p>

      {step === 0 && (
        <div className="pop-in mt-4">
          <p className="mb-4 rounded-2xl bg-[var(--surface-alt)] p-4 font-medium">
            {lesson.goalBn}
          </p>
          <div className="grid gap-3">
            {lesson.words.map((word) => (
              <div key={word.en} className="card-soft flex items-center gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <p className="font-display text-2xl font-extrabold leading-tight">
                    {word.en}
                    <span className="ml-2 align-middle text-sm font-semibold text-[var(--sky)]">
                      {word.pron}
                    </span>
                  </p>
                  <p className="font-semibold">{word.bn}</p>
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    {word.example} — {word.exampleBn}
                  </p>
                </div>
                <SpeakBtn text={word.en} />
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="pop-in mt-4">
          <div className="card-soft p-6">
            <h3 className="font-display text-2xl font-extrabold">{lesson.grammar.title}</h3>
            <p className="mt-3 text-lg leading-relaxed">{lesson.grammar.explainBn}</p>
            <p className="font-display mt-4 rounded-2xl bg-[var(--surface-alt)] p-4 text-center text-lg font-bold text-[var(--accent-dark)]">
              {lesson.grammar.pattern}
            </p>
          </div>
          <div className="mt-4 grid gap-3">
            {lesson.grammar.examples.map((ex) => (
              <div key={ex.en} className="card-soft flex items-center gap-3 p-4">
                <div className="flex-1">
                  <p className="font-display text-xl font-bold">{ex.en}</p>
                  <p className="text-[var(--dim)]">{ex.bn}</p>
                </div>
                <SpeakBtn text={ex.en} />
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="pop-in mt-4 grid gap-3">
          <p className="text-[var(--dim)]">
            প্রতিটি বাক্য শোনো, তারপর নিজে জোরে জোরে বলো। জোরে বললেই মুখে আসবে!
          </p>
          {lesson.sentences.map((s) => (
            <div key={s.en} className="card-soft flex items-center gap-3 p-4">
              <div className="flex-1">
                <p className="font-display text-xl font-bold leading-snug">{s.en}</p>
                <p className="text-[var(--dim)]">{s.bn}</p>
              </div>
              <SpeakBtn text={s.en} />
            </div>
          ))}
        </div>
      )}

      {step === 3 && (
        <div className="pop-in mt-4">
          <SpeakingPractice sentences={lesson.speaking} compact />
        </div>
      )}

      {step === 4 && (
        <div className="-mx-4">
          <QuizSession
            pool={lesson.words}
            kinds={["en-bn", "bn-en", "fill"]}
            count={5}
            title={`দিন ${lesson.day}-এর ছোট quiz`}
            onFinish={(ck, wk, correct) => {
              if (!quizDone.current) {
                quizDone.current = true;
                recordQuiz(ck, wk, correct);
                onComplete(lesson.day);
              }
            }}
            onExit={() => setStep(5)}
          />
        </div>
      )}

      {step < 4 && (
        <div className="sticky bottom-24 mt-6 flex gap-3 pb-2">
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="btn-chunky flex items-center gap-1 bg-[var(--surface)] px-5 py-4 text-lg ring-2 ring-[var(--border)]"
            >
              <ChevronLeft size={22} /> পিছনে
            </button>
          )}
          <button
            type="button"
            onClick={() => setStep(step + 1)}
            className="btn-chunky flex flex-1 items-center justify-center gap-1 bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)]"
          >
            {step === 3 ? "Quiz শুরু করো" : "পরের ধাপ"} <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
}

// ---------- Roadmap ----------
function RoadmapView({
  state,
  openLesson,
  toggleDay,
  goQuiz,
}: {
  state: State;
  openLesson: (day: number) => void;
  toggleDay: (day: number, done: boolean) => void;
  goQuiz: () => void;
}) {
  const done = new Set(state.completedDays);
  const [open, setOpen] = useState<number | null>(null);
  const phases = [...new Set(ROADMAP.map((d) => d.phase))];

  return (
    <div className="mx-auto max-w-md px-4 pt-4 md:max-w-2xl">
      <h2 className="font-display text-2xl font-extrabold">৬০ দিনের Roadmap</h2>
      <p className="mt-1 text-[var(--dim)]">
        এটা আগের ৬০ দিনের পরিকল্পনা। মূল পথ এখন World Map-এর ৩০টা level — সব পূর্ণ lesson
        ready। এই roadmap-এর প্রথম ৭ দিনের lesson-ও এখান থেকে করা যায়।
      </p>
      {phases.map((phase) => (
        <section key={phase} className="mt-6">
          <h3 className="font-display text-lg font-extrabold text-[var(--accent-dark)]">
            {phase}
          </h3>
          <div className="mt-3 grid gap-2.5">
            {ROADMAP.filter((d) => d.phase === phase).map((d) => {
              const isDone = done.has(d.day);
              const hasLesson = d.day <= LESSONS.length;
              const isOpen = open === d.day;
              return (
                <div
                  key={d.day}
                  className={`card-soft overflow-hidden ${isDone ? "border-[var(--accent)]" : ""}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`দিন ${d.day}: ${d.titleBn}${isDone ? " (শেষ)" : ""}`}
                    onClick={() => setOpen(isOpen ? null : d.day)}
                    className="flex w-full items-center gap-3 p-4 text-left"
                  >
                    <span
                      className={`font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-extrabold ${
                        isDone
                          ? "bg-[var(--accent)] text-[var(--on-accent)]"
                          : "bg-[var(--surface-alt)] text-[var(--accent-dark)]"
                      }`}
                    >
                      {isDone ? <Check size={22} /> : d.day}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-display block text-lg font-bold leading-snug">
                        {d.titleBn}
                      </span>
                      <span className="block text-sm leading-snug text-[var(--dim)]">
                        {d.titleEn} · {d.focusBn}
                      </span>
                    </span>
                    {hasLesson && (
                      <span className="shrink-0 rounded-full bg-[var(--amber)] px-2.5 py-1 text-xs font-bold text-white">
                        Lesson তৈরি
                      </span>
                    )}
                  </button>
                  {isOpen && (
                    <div className="pop-in border-t-2 border-[var(--border)] p-4">
                      <p className="text-[var(--dim)]">
                        এই দিনে শিখবে: <b className="text-[var(--text)]">{d.focusBn}</b> — নতুন
                        word, grammar, বাক্য আর বলার practice।
                        {!hasLesson && " এই দিনের topic World Map-এর level-গুলোতে পূর্ণ lessonসহ আছে।"}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {hasLesson && (
                          <button
                            type="button"
                            onClick={() => openLesson(d.day)}
                            className="btn-chunky flex items-center gap-2 bg-[var(--accent)] px-5 py-3 text-[var(--on-accent)]"
                          >
                            <Play size={18} /> Lesson শুরু করো
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={goQuiz}
                          className="btn-chunky bg-[var(--sky)] px-5 py-3 text-white"
                        >
                          Quiz practice
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleDay(d.day, isDone)}
                          className="btn-chunky bg-[var(--surface)] px-5 py-3 ring-2 ring-[var(--border)]"
                        >
                          {isDone ? "শেষ হয়নি বলে চিহ্ন দাও" : "শেষ বলে চিহ্ন দাও"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

// ---------- Home ----------
function HomeView({
  state,
  go,
  openLevel,
}: {
  state: State;
  go: (v: View) => void;
  openLevel: (level: number) => void;
}) {
  const passed = passedLevels(state);
  const cont = currentLevel(state);
  const meta = levelMeta(cont);
  const chapter = chapterOf(cont);
  const mistakes = state.wordStates.filter((x) => x.status === "mistake").length;
  const targetPct = Math.min(100, Math.round((state.todayXp / state.dailyTarget) * 100));
  const mission = passed.has(cont)
    ? `Level ${cont} pass করেছ! এবার World Map থেকে পরের level-এ এগিয়ে যাও।`
    : `আজ Level ${cont} (${meta.name})-এর lesson শেষ করে Final Exam-এর জন্য তৈরি হও।`;
  const dailyMissions: { label: string; done: boolean }[] = [
    { label: `আজ ${state.dailyTarget} XP তোলো`, done: state.todayXp >= state.dailyTarget },
    { label: "আজ অন্তত ১টা quiz শেষ করো", done: state.todayQuizzes >= 1 },
    {
      label: "আজ যেকোনো practice করে XP তোলো",
      done: state.todayXp > 0,
    },
  ];

  return (
    <div className="mx-auto max-w-md px-4 pt-6 md:max-w-2xl">
      <div className="flex items-center gap-4">
        <img
          src={appIcon}
          alt="Ayan English Master app icon"
          width={72}
          height={72}
          className="h-[72px] w-[72px] shrink-0 rounded-[20px] shadow-[0_4px_0_rgba(0,0,0,0.15)]"
        />
        <div className="min-w-0">
          <p className="font-display text-sm font-extrabold tracking-wide text-[var(--accent-dark)]">
            আসসালামু আলাইকুম, আয়ান!
          </p>
          <h1 className="font-display mt-0.5 text-3xl font-extrabold leading-tight">
            ENGLISH MASTER
          </h1>
          <p className="font-display font-bold text-[var(--dim)]">
            Play More. Learn More. Speak Better.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="card-soft flex flex-col items-center gap-1 p-3.5 text-center">
          <Star size={26} className="text-[var(--amber)]" />
          <p className="font-display text-xl font-extrabold leading-none">{state.xp} XP</p>
          <p className="text-xs text-[var(--dim)]">মোট পয়েন্ট</p>
        </div>
        <div className="card-soft flex flex-col items-center gap-1 p-3.5 text-center">
          <Coins size={26} className="text-[var(--amber)]" />
          <p className="font-display text-xl font-extrabold leading-none">{state.coins}</p>
          <p className="text-xs text-[var(--dim)]">coins</p>
        </div>
        <div className="card-soft flex flex-col items-center gap-1 p-3.5 text-center">
          <Flame size={26} className="text-orange-500" />
          <p className="font-display text-xl font-extrabold leading-none">{state.streak} দিন</p>
          <p className="text-xs text-[var(--dim)]">streak</p>
        </div>
      </div>

      <div
        className="pop-in mt-5 overflow-hidden rounded-[28px] p-6 text-white shadow-[0_6px_0_rgba(0,0,0,0.15)]"
        style={{ background: chapter.color }}
      >
        <p className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-bold">
          <Target size={16} /> Chapter {chapter.id} · {chapter.name} · Level {cont}
        </p>
        <h2 className="font-display mt-3 text-3xl font-extrabold leading-tight">{meta.name}</h2>
        <p className="font-display text-lg font-semibold opacity-90">{meta.nameBn}</p>
        <button
          type="button"
          onClick={() => openLevel(cont)}
          className="btn-chunky mt-5 flex w-full items-center justify-center gap-2 bg-white px-6 py-4 text-xl"
          style={{ color: chapter.color }}
        >
          <Play size={24} /> Continue — যেখানে ছিলে সেখান থেকে
        </button>
        <p className="mt-3 text-center text-sm font-semibold opacity-90">
          {passed.size}/30 level pass · কোনো heart বা limit নেই
        </p>
      </div>

      <div className="card-soft mt-5 p-5">
        <p className="font-display flex items-center gap-2 text-lg font-extrabold">
          <Target size={20} className="text-[var(--accent)]" /> আজকের mission
        </p>
        <p className="mt-1.5 font-medium">{mission}</p>
        <ul className="mt-3 grid gap-2">
          {dailyMissions.map((m) => (
            <li key={m.label} className="flex items-center gap-2.5 font-medium">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  m.done
                    ? "bg-[var(--accent)] text-[var(--on-accent)]"
                    : "bg-[var(--surface-alt)] text-[var(--dim)]"
                }`}
              >
                {m.done ? <Check size={16} /> : <Target size={15} />}
              </span>
              <span className={m.done ? "text-[var(--accent-dark)]" : ""}>{m.label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between text-sm font-bold">
          <span>আজকের target</span>
          <span>
            {state.todayXp} / {state.dailyTarget} XP
          </span>
        </div>
        <div className="mt-1.5 h-4 overflow-hidden rounded-full bg-[var(--surface-alt)]">
          <div
            className="h-full rounded-full bg-[var(--amber)] transition-all duration-700"
            style={{ width: `${targetPct}%` }}
          />
        </div>
        {targetPct >= 100 && (
          <p className="mt-2 font-bold text-[var(--accent-dark)]">
            আজকের target পূরণ! মাশা আল্লাহ!
          </p>
        )}
      </div>

      <div className="mt-4">
        <PetCard state={state} />
      </div>

      {mistakes > 0 && (
        <button
          type="button"
          onClick={() => go("play")}
          className="card-soft pop-in mt-4 flex w-full items-center gap-3 border-[var(--coral)] p-4 text-left"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--coral)] text-white">
            <RotateCcw size={24} />
          </span>
          <span className="flex-1">
            <span className="font-display block text-lg font-bold">
              {mistakes}টা ভুল word আবার practice করো
            </span>
            <span className="text-sm text-[var(--dim)]">
              ভুল word বারবার এলেই মনে থাকে — এটাই spaced repetition
            </span>
          </span>
          <ChevronRight size={22} className="text-[var(--dim)]" />
        </button>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => go("world")}
          className="card-soft p-5 text-left transition active:scale-[0.98]"
        >
          <MapIcon size={32} className="text-[var(--accent)]" />
          <p className="font-display mt-2 text-xl font-extrabold">World Map</p>
          <p className="text-sm text-[var(--dim)]">৬ chapter, ৩০ level-এর অভিযান</p>
        </button>
        <button
          type="button"
          onClick={() => go("words")}
          className="card-soft col-span-2 flex items-center gap-4 p-5 text-left transition active:scale-[0.98]"
        >
          <BookOpen size={36} className="shrink-0 text-[var(--accent)]" />
          <span className="min-w-0 flex-1">
            <span className="font-display block text-xl font-extrabold">শব্দের জগৎ</span>
            <span className="text-sm text-[var(--dim)]">
              Animal, Fruits, Fish-সহ ৩০টা heading, প্রতিটাতে ১০৫টা করে মোট
              ৩,১৫০টা word (আলাদা English word ২,৮২৬টা — কিছু word একাধিক
              heading-এ আসে) — English, বাংলা উচ্চারণ, বাংলা অর্থ
            </span>
          </span>
          <ChevronRight size={22} className="shrink-0 text-[var(--dim)]" />
        </button>
        <button
          type="button"
          onClick={() => go("play")}
          className="card-soft p-5 text-left transition active:scale-[0.98]"
        >
          <Gamepad2 size={32} className="text-[var(--sky)]" />
          <p className="font-display mt-2 text-xl font-extrabold">Play</p>
          <p className="text-sm text-[var(--dim)]">Unlimited quiz আর flashcard</p>
        </button>
        <button
          type="button"
          onClick={() => go("voice")}
          className="card-soft p-5 text-left transition active:scale-[0.98]"
        >
          <Mic size={32} className="text-[var(--coral)]" />
          <p className="font-display mt-2 text-xl font-extrabold">Voice</p>
          <p className="text-sm text-[var(--dim)]">শোনো, বলো, উচ্চারণ ঠিক করো</p>
        </button>
        <button
          type="button"
          onClick={() => go("profile")}
          className="card-soft p-5 text-left transition active:scale-[0.98]"
        >
          <Trophy size={32} className="text-[var(--amber)]" />
          <p className="font-display mt-2 text-xl font-extrabold">Profile</p>
          <p className="text-sm text-[var(--dim)]">Progress, report card, streak</p>
        </button>
      </div>

      <button
        type="button"
        onClick={() => go("check")}
        className="card-soft mt-4 flex w-full items-center gap-3 p-4 text-left"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
          <ClipboardCheck size={24} />
        </span>
        <span className="flex-1">
          <span className="font-display block text-lg font-bold">যাচাই রিপোর্ট</span>
          <span className="text-sm text-[var(--dim)]">
            App-এর সব ঠিক আছে কি না live check করে দেখো — কী ঠিক, কী ঠিক করা হয়েছে, কী বাকি
          </span>
        </span>
        <ChevronRight size={22} className="text-[var(--dim)]" />
      </button>

      <SheetLink />
    </div>
  );
}

function SheetLink() {
  return (
    <a
      href={SHEET_URL}
      target="_blank"
      rel="noreferrer"
      className="card-soft mt-5 flex items-center gap-3 p-4"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
        <ExternalLink size={22} />
      </span>
      <span className="flex-1">
        <span className="font-display block text-lg font-bold">
          Database: Google Sheet
        </span>
        <span className="text-sm text-[var(--dim)]">
          Words 550 · Category_Words 3,150 (শব্দের জগতের ৩০ heading × ১০৫ word) · Grammar
          85 · Levels 30 · Chapters 6 · Lessons 30 · Quiz_Bank 90 · Exam_Bank 180। App
          সরাসরি sheet পড়ে না — lesson ও word-এর copy app-এই আছে, তোমার progress app-এ
          save হয় (sheet-এ নয়)।
        </span>
      </span>
    </a>
  );
}

// ---------- Profile ----------
function ProfileView({
  state,
  setTarget,
  openLevel,
  onOpenHistory,
  goRoadmap,
  goCertificate,
  goCheck,
}: {
  state: State;
  setTarget: (t: number) => void;
  openLevel: (level: number) => void;
  onOpenHistory: (examId: number) => void;
  goRoadmap: () => void;
  goCertificate: () => void;
  goCheck: () => void;
}) {
  const passed = passedLevels(state);
  const known = state.wordStates.filter((x) => x.status === "known").length;
  const mistakes = state.wordStates.filter((x) => x.status === "mistake").length;
  const latest = state.exams[0];
  const maxWeek = Math.max(10, ...state.week.map((d) => d.xp));

  return (
    <div className="mx-auto max-w-md px-4 pt-5 md:max-w-2xl">
      <div className="flex items-center gap-4">
        <span className="font-display flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-3xl font-extrabold text-[var(--on-accent)]">
          আ
        </span>
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-tight">আয়ান</h2>
          <p className="text-[var(--dim)]">
            English Master যাত্রা · {passed.size}/30 level pass
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="card-soft flex flex-col items-center gap-1 p-3.5 text-center">
          <Star size={24} className="text-[var(--amber)]" />
          <p className="font-display text-xl font-extrabold leading-none">{state.xp} XP</p>
          <p className="text-xs text-[var(--dim)]">মোট পয়েন্ট</p>
        </div>
        <div className="card-soft flex flex-col items-center gap-1 p-3.5 text-center">
          <Coins size={24} className="text-[var(--amber)]" />
          <p className="font-display text-xl font-extrabold leading-none">{state.coins}</p>
          <p className="text-xs text-[var(--dim)]">coins</p>
        </div>
        <div className="card-soft flex flex-col items-center gap-1 p-3.5 text-center">
          <Flame size={24} className="text-orange-500" />
          <p className="font-display text-xl font-extrabold leading-none">{state.streak} দিন</p>
          <p className="text-xs text-[var(--dim)]">streak</p>
        </div>
      </div>

      <div className="card-soft mt-4 p-5">
        <p className="font-display text-lg font-extrabold">তোমার progress</p>
        <div className="mt-3 h-4 overflow-hidden rounded-full bg-[var(--surface-alt)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-700"
            style={{ width: `${(passed.size / 30) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-[var(--dim)]">
          {passed.size}/30 level pass · {known}টা word পারো · {mistakes}টা ভুল word practice-এ
          আছে · {state.completedDays.length}/60 roadmap দিন শেষ
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="font-semibold">দৈনিক XP target:</span>
          {[30, 50, 100].map((t) => (
            <button
              key={t}
              type="button"
              aria-label={`দৈনিক target ${t} XP করো`}
              aria-pressed={state.dailyTarget === t}
              onClick={() => setTarget(t)}
              className={`font-display rounded-full px-4 py-2 font-bold ring-2 transition ${
                state.dailyTarget === t
                  ? "bg-[var(--accent)] text-[var(--on-accent)] ring-[var(--accent)]"
                  : "bg-[var(--surface)] ring-[var(--border)]"
              }`}
            >
              {t} XP
            </button>
          ))}
        </div>
      </div>

      {state.week.length > 0 && (
        <div className="card-soft mt-4 p-5">
          <p className="font-display text-lg font-extrabold">গত ৭ দিনের XP</p>
          <p className="sr-only">
            {state.week
              .map(
                (d) =>
                  `${new Date(`${d.date}T00:00:00`).toLocaleDateString("bn-BD", { weekday: "long", day: "numeric", month: "short" })}: ${d.xp} XP`,
              )
              .join("; ")}
          </p>
          <div className="mt-3 flex items-end gap-2" aria-hidden="true">
            {state.week.map((d) => (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs font-bold text-[var(--dim)]">{d.xp}</span>
                <div
                  className="w-full rounded-t-lg bg-[var(--accent)] transition-all"
                  style={{ height: `${Math.max(6, (d.xp / maxWeek) * 64)}px` }}
                />
                <span className="text-[11px] font-semibold text-[var(--dim)]">
                  {new Date(`${d.date}T00:00:00`).toLocaleDateString("bn-BD", {
                    weekday: "short",
                  })}
                </span>
                <span className="text-[10px] text-[var(--dim)]">
                  {new Date(`${d.date}T00:00:00`).toLocaleDateString("bn-BD", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {latest ? (
        <div className="card-soft mt-4 p-5">
          <p className="font-display text-lg font-extrabold">
            সর্বশেষ report card — Level {latest.level} ({levelMeta(latest.level).name})
          </p>
          <p className="font-display mt-1 text-4xl font-extrabold">
            {latest.total}
            <span className="text-xl text-[var(--dim)]">/100</span>
            <span
              className={`ml-3 align-middle text-lg font-bold ${
                latest.passed ? "text-[var(--accent-dark)]" : "text-[var(--coral)]"
              }`}
            >
              {latest.passed ? "Pass ✓" : "Pass হয়নি"}
            </span>
          </p>
          <div className="mt-4">
            <SkillBars
              scores={{
                vocabulary: latest.vocabulary,
                grammar: latest.grammar,
                listening: latest.listening,
                reading: latest.reading,
                writing: latest.writing,
                speaking: latest.speaking,
              }}
              speakingMethod={latest.speakingMethod}
            />
          </div>
          <button
            type="button"
            onClick={() => onOpenHistory(latest.id)}
            className="btn-chunky mt-4 flex w-full items-center justify-center gap-2 bg-[var(--sky)] px-6 py-3.5 text-lg text-white"
          >
            <RotateCcw size={20} /> যেগুলো হয়নি — ভুলগুলো দেখো
          </button>
        </div>
      ) : (
        <div className="card-soft mt-4 p-5 text-center">
          <Trophy className="mx-auto text-[var(--amber)]" size={36} />
          <p className="font-display mt-2 text-lg font-bold">এখনো কোনো exam দাওনি</p>
          <p className="text-[var(--dim)]">
            Level 1-এর lesson শেষ করে প্রথম Final Exam দাও — report card এখানে আসবে।
          </p>
          <button
            type="button"
            onClick={() => openLevel(1)}
            className="btn-chunky mt-4 bg-[var(--accent)] px-6 py-3.5 text-lg text-[var(--on-accent)]"
          >
            Level 1 শুরু করো
          </button>
        </div>
      )}

      {state.exams.length > 0 && (
        <div className="card-soft mt-4 p-5">
          <p className="font-display text-lg font-extrabold">Exam history</p>
          <p className="mt-1 text-sm text-[var(--dim)]">
            যেকোনো attempt-এ tap করলেই report card, skill comment আর যেগুলো হয়নি
            তার তালিকা দেখতে পাবে।
          </p>
          <ul className="mt-3 grid gap-2">
            {state.exams.slice(0, 15).map((exam) => (
              <li key={exam.id}>
                <button
                  type="button"
                  onClick={() => onOpenHistory(exam.id)}
                  aria-label={`Level ${exam.level} exam result ${exam.total}/100 — ভুলগুলো দেখো`}
                  className="flex w-full items-center gap-3 rounded-2xl bg-[var(--surface-alt)] px-4 py-3 text-left transition active:scale-[0.99]"
                >
                <span
                  className={`font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-extrabold text-white ${
                    exam.passed ? "bg-[var(--accent)]" : "bg-[var(--amber)]"
                  }`}
                >
                  {exam.level}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-display block truncate font-bold">
                    {levelMeta(exam.level).name}
                  </span>
                  <span className="block text-sm text-[var(--dim)]">
                    {new Date(exam.takenAt).toLocaleDateString("bn-BD", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                    {exam.speakingMethod === "typing" ? " · speaking fallback" : ""}
                  </span>
                </span>
                <span className="font-display shrink-0 text-lg font-extrabold">
                  {exam.total}/100 {exam.passed ? "✓" : ""}
                </span>
                <ChevronRight size={20} className="shrink-0 text-[var(--dim)]" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 grid gap-4">
        <PetCard state={state} />
        <BadgesCard state={state} />
      </div>

      <button
        type="button"
        onClick={goCertificate}
        className="mt-4 flex w-full items-center gap-3 rounded-[var(--radius)] bg-[#0b1f4b] p-4 text-left text-white shadow-[0_4px_0_rgba(0,0,0,0.2)]"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-[#c9a227]">
          <Award size={24} />
        </span>
        <span className="flex-1">
          <span className="font-display block text-lg font-bold">
            {passed.has(30) ? "তোমার Graduation Certificate" : "Certificate preview"}
          </span>
          <span className="text-sm text-[#dbe4ff]">
            {passed.has(30)
              ? "নাম বসিয়ে download করো"
              : "Level 30 pass করলেই আসল certificate — এখন preview দেখো"}
          </span>
        </span>
        <ChevronRight size={22} />
      </button>

      <button
        type="button"
        onClick={goRoadmap}
        className="card-soft mt-4 flex w-full items-center gap-3 p-4 text-left"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
          <MapIcon size={22} />
        </span>
        <span className="flex-1">
          <span className="font-display block text-lg font-bold">৬০ দিনের Roadmap</span>
          <span className="text-sm text-[var(--dim)]">
            আগের পরিকল্পনা — দিন অনুযায়ী topic আর lesson
          </span>
        </span>
        <ChevronRight size={22} className="text-[var(--dim)]" />
      </button>

      <button
        type="button"
        onClick={goCheck}
        className="card-soft mt-4 flex w-full items-center gap-3 p-4 text-left"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
          <ClipboardCheck size={24} />
        </span>
        <span className="flex-1">
          <span className="font-display block text-lg font-bold">যাচাই রিপোর্ট</span>
          <span className="text-sm text-[var(--dim)]">
            App Check Report — live check, ঠিক করা issue আর বাকি কাজের তালিকা
          </span>
        </span>
        <ChevronRight size={22} className="text-[var(--dim)]" />
      </button>

      <SheetLink />
      <p className="mt-5 pb-2 text-center text-sm text-[var(--dim)]">
        Play More. Learn More. Speak Better. — প্রতিদিন অল্প অল্প করে, নিয়মিত।
      </p>
    </div>
  );
}

// ---------- App shell ----------
export function App() {
  const queryClient = useQueryClient();
  const [view, setView] = useState<View>("home");
  const [lessonDay, setLessonDay] = useState(1);
  const [level, setLevel] = useState(1);
  const [bossChapter, setBossChapter] = useState(1);
  const [historyExamId, setHistoryExamId] = useState<number | null>(null);
  const [historyFrom, setHistoryFrom] = useState<"level" | "profile">("profile");
  const today = todayStr();

  const stateQuery = useQuery({
    queryKey: ["state", today],
    queryFn: () => api.getState({ today }),
  });

  const applyState = (data: State) => queryClient.setQueryData(["state", today], data);

  // সব mutation-এর error এখানে দেখা যায়, retry বোতামসহ — চুপচাপ হারিয়ে যায় না
  const [saveError, setSaveError] = useState<{ label: string; retry: () => void } | null>(
    null,
  );
  const onSaveError =
    <T,>(label: string, retry: (vars: T) => void) =>
    (_error: unknown, vars: T) =>
      setSaveError({ label, retry: () => retry(vars) });

  const completeDay = useMutation({
    mutationFn: (day: number) => api.completeDay({ today, day, xp: 50 }),
    onSuccess: (data) => {
      applyState(data);
      setSaveError(null);
    },
    onError: onSaveError("Lesson-এর progress save হয়নি", (day: number) =>
      completeDay.mutate(day),
    ),
  });
  const uncompleteDay = useMutation({
    mutationFn: (day: number) => api.uncompleteDay({ today, day }),
    onSuccess: (data) => {
      applyState(data);
      setSaveError(null);
    },
    onError: onSaveError("চিহ্ন বদলানো save হয়নি", (day: number) =>
      uncompleteDay.mutate(day),
    ),
  });
  const recordQuiz = useMutation({
    mutationFn: (args: { ck: string[]; wk: string[]; correct: number }) =>
      api.recordQuiz({
        today,
        xp: args.correct * 5,
        correctKeys: args.ck,
        wrongKeys: args.wk,
      }),
    onSuccess: (data) => {
      applyState(data);
      setSaveError(null);
    },
    onError: onSaveError(
      "Quiz-এর result/XP save হয়নি",
      (args: { ck: string[]; wk: string[]; correct: number }) => recordQuiz.mutate(args),
    ),
  });
  const setWordStatus = useMutation({
    mutationFn: (args: { key: string; status: "known" | "learning" }) =>
      api.setWordStatus({ today, key: args.key, status: args.status }),
    onSuccess: (data) => {
      applyState(data);
      setSaveError(null);
    },
    onError: onSaveError(
      "Word-এর চিহ্ন save হয়নি",
      (args: { key: string; status: "known" | "learning" }) => setWordStatus.mutate(args),
    ),
  });
  const awardPractice = useMutation({
    mutationFn: (xp: number) => api.awardPractice({ today, xp }),
    onSuccess: (data) => {
      applyState(data);
      setSaveError(null);
    },
    onError: onSaveError("Practice-এর XP save হয়নি", (xp: number) =>
      awardPractice.mutate(xp),
    ),
  });
  const toggleCategoryWord = useMutation({
    mutationFn: (args: { key: string; learned: boolean }) =>
      api.toggleCategoryWord({ today, key: args.key, learned: args.learned }),
    onSuccess: (data) => {
      applyState(data);
      setSaveError(null);
    },
    onError: onSaveError(
      "শেখা word-এর চিহ্ন save হয়নি",
      (args: { key: string; learned: boolean }) => toggleCategoryWord.mutate(args),
    ),
  });
  const setTarget = useMutation({
    mutationFn: (target: number) => api.setDailyTarget({ today, target }),
    onSuccess: (data) => {
      applyState(data);
      setSaveError(null);
    },
    onError: onSaveError("Daily target save হয়নি", (target: number) =>
      setTarget.mutate(target),
    ),
  });
  const recordExam = useMutation({
    mutationFn: (result: ExamSubmit) => api.recordExam({ today, ...result }),
    onSuccess: (data) => {
      applyState(data);
      setSaveError(null);
    },
    // Exam-এর error ExamView নিজেই দেখায় (retry বোতামসহ) — এখানে দ্বিতীয়বার নয়
    onError: () => {},
  });
  const setLastLevel = useMutation({
    mutationFn: (lvl: number) => api.setLastLevel({ today, level: lvl }),
    onSuccess: applyState,
    onError: onSaveError("শেষ level মনে রাখা যায়নি", (lvl: number) =>
      setLastLevel.mutate(lvl),
    ),
  });

  const state = stateQuery.data;
  const lesson = LESSONS.find((l) => l.day === lessonDay) ?? (LESSONS[0] as Lesson);

  // অসমাপ্ত exam draft থাকলে Home থেকে সরাসরি ফিরে যাওয়া যায়
  const [draftLevel, setDraftLevel] = useState<number | null>(null);
  useEffect(() => {
    if (view !== "home") return;
    try {
      let found: number | null = null;
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        const m = key?.match(/^english-master-exam-draft-(\d+)$/);
        if (m) found = Number(m[1]);
      }
      setDraftLevel(found);
    } catch {
      setDraftLevel(null);
    }
  }, [view]);

  const openLevel = (lvl: number) => {
    setLevel(lvl);
    setView("level");
    window.scrollTo({ top: 0 });
    if (state && state.lastLevel !== lvl) setLastLevel.mutate(lvl);
  };

  const openHistory = (examId: number, from: "level" | "profile") => {
    setHistoryExamId(examId);
    setHistoryFrom(from);
    setView("history");
    window.scrollTo({ top: 0 });
  };

  const nav: { id: View; label: string; icon: typeof Home }[] = [
    { id: "home", label: "Home", icon: Home },
    { id: "world", label: "World", icon: MapIcon },
    { id: "words", label: "Words", icon: BookOpen },
    { id: "play", label: "Play", icon: Gamepad2 },
    { id: "voice", label: "Voice", icon: Mic },
    { id: "profile", label: "Profile", icon: User },
  ];
  const activeNav: View =
    view === "level" || view === "exam" || view === "boss"
      ? "world"
      : view === "history"
        ? historyFrom === "level"
          ? "world"
          : "profile"
        : view === "roadmap" || view === "lesson" || view === "certificate" || view === "check"
          ? "profile"
          : view;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <main className={`${view === "exam" ? "pb-10" : "pb-32"} pt-safe`}>
        {saveError && (
          <div
            role="alert"
            className="pop-in sticky top-2 z-20 mx-auto mt-2 flex max-w-md items-center gap-3 rounded-[var(--radius)] bg-red-50 p-4 text-red-900 shadow-lg ring-2 ring-[var(--coral)] dark:bg-red-950 dark:text-red-100"
          >
            <p className="min-w-0 flex-1 font-bold">
              {saveError.label} — internet ঠিক আছে কি না দেখে আবার চেষ্টা করো।
            </p>
            <button
              type="button"
              onClick={() => {
                const retry = saveError.retry;
                setSaveError(null);
                retry();
              }}
              className="btn-chunky shrink-0 bg-[var(--coral)] px-4 py-2.5 text-white"
            >
              আবার চেষ্টা
            </button>
            <button
              type="button"
              aria-label="Error বার্তা বন্ধ করো"
              onClick={() => setSaveError(null)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-2 ring-[var(--coral)]"
            >
              <X size={18} />
            </button>
          </div>
        )}
        <Suspense fallback={<ViewLoading />}>
        {stateQuery.isPending && (
          <div className="px-4 pt-24 text-center">
            <div className="bounce-soft mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent)] text-white">
              <GraduationCap size={40} />
            </div>
            <p className="font-display mt-4 text-xl font-bold">
              ENGLISH MASTER লোড হচ্ছে…
            </p>
          </div>
        )}
        {stateQuery.error && (
          <div className="mx-auto max-w-md px-4 pt-24 text-center">
            <p className="font-display text-xl font-bold">কিছু একটা সমস্যা হয়েছে</p>
            <p className="mt-2 text-[var(--dim)]">আবার চেষ্টা করো — তোমার progress save আছে।</p>
            <button
              type="button"
              onClick={() => stateQuery.refetch()}
              className="btn-chunky mt-5 bg-[var(--accent)] px-6 py-3.5 text-lg text-[var(--on-accent)]"
            >
              আবার চেষ্টা করো
            </button>
          </div>
        )}
        {state && view === "home" && (
          <>
            {draftLevel !== null && (
              <div className="mx-auto max-w-md px-4 pt-4 md:max-w-2xl">
                <button
                  type="button"
                  onClick={() => {
                    setLevel(draftLevel);
                    setView("exam");
                    window.scrollTo({ top: 0 });
                  }}
                  className="card-soft pop-in flex w-full items-center gap-3 border-[var(--amber)] p-4 text-left"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--amber)] text-white">
                    <RotateCcw size={24} />
                  </span>
                  <span className="flex-1">
                    <span className="font-display block text-lg font-bold">
                      Level {draftLevel}-এর অসমাপ্ত exam আছে
                    </span>
                    <span className="text-sm text-[var(--dim)]">
                      উত্তরগুলো draft হিসেবে save আছে — যেখানে ছিলে সেখান থেকে চালিয়ে যাও।
                    </span>
                  </span>
                  <ChevronRight size={22} className="text-[var(--dim)]" />
                </button>
              </div>
            )}
            <HomeView state={state} go={setView} openLevel={openLevel} />
          </>
        )}
        {state && view === "world" && (
          <WorldView
            state={state}
            openLevel={openLevel}
            onBoss={(chapter) => {
              setBossChapter(chapter);
              setView("boss");
              window.scrollTo({ top: 0 });
            }}
          />
        )}
        {state && view === "boss" && (
          <BossBattleView
            key={`boss-${bossChapter}`}
            chapter={bossChapter}
            onExit={() => setView("world")}
            recordQuiz={(ck, wk, correct) => recordQuiz.mutate({ ck, wk, correct })}
          />
        )}
        {state && view === "certificate" && (
          <CertificateView state={state} onBack={() => setView("profile")} />
        )}
        {state && view === "level" && (
          <LevelView
            key={level}
            state={state}
            level={level}
            onBack={() => setView("world")}
            onStartExam={() => {
              setView("exam");
              window.scrollTo({ top: 0 });
            }}
            onOpenHistory={(examId) => openHistory(examId, "level")}
            recordQuiz={(ck, wk, correct) => recordQuiz.mutate({ ck, wk, correct })}
            awardPractice={(xp) => awardPractice.mutate(xp)}
          />
        )}
        {state && view === "exam" && (
          <ExamView
            key={`exam-${level}`}
            state={state}
            level={level}
            onExit={() => setView("level")}
            onSubmit={async (result) => {
              try {
                await recordExam.mutateAsync(result);
                return true;
              } catch {
                return false;
              }
            }}
            onOpenLevel={openLevel}
            onGoWorld={() => setView("world")}
            onCertificate={() => {
              setView("certificate");
              window.scrollTo({ top: 0 });
            }}
          />
        )}
        {state && view === "words" && (
          <WordWorldView
            learnedKeys={state.learnedCategoryWords}
            onToggleLearned={(key, learned) =>
              toggleCategoryWord.mutate({ key, learned })
            }
            recordQuiz={(correct) =>
              recordQuiz.mutate({ ck: [], wk: [], correct })
            }
          />
        )}
        {state && view === "play" && (
          <PlayView
            state={state}
            recordQuiz={(ck, wk, correct) => recordQuiz.mutate({ ck, wk, correct })}
            onSetStatus={(key, status) => setWordStatus.mutate({ key, status })}
          />
        )}
        {state && view === "voice" && (
          <VoiceView awardPractice={(xp) => awardPractice.mutate(xp)} />
        )}
        {state && view === "profile" && (
          <ProfileView
            state={state}
            setTarget={(t) => setTarget.mutate(t)}
            openLevel={openLevel}
            onOpenHistory={(examId) => openHistory(examId, "profile")}
            goRoadmap={() => setView("roadmap")}
            goCertificate={() => {
              setView("certificate");
              window.scrollTo({ top: 0 });
            }}
            goCheck={() => {
              setView("check");
              window.scrollTo({ top: 0 });
            }}
          />
        )}
        {state && view === "check" && (
          <CheckReportView
            state={state}
            onBack={() => {
              setView("profile");
              window.scrollTo({ top: 0 });
            }}
          />
        )}
        {state &&
          view === "history" &&
          (() => {
            const exam = state.exams.find((e) => e.id === historyExamId);
            if (!exam) {
              return (
                <div className="mx-auto max-w-md px-4 pt-16 text-center">
                  <p className="font-display text-xl font-bold">
                    এই result-টা পাওয়া যায়নি
                  </p>
                  <button
                    type="button"
                    onClick={() => setView(historyFrom)}
                    className="btn-chunky mt-5 bg-[var(--accent)] px-6 py-3.5 text-lg text-[var(--on-accent)]"
                  >
                    পিছনে ফিরো
                  </button>
                </div>
              );
            }
            const bestForLevel =
              state.levelStats?.find((x) => x.level === exam.level)?.best ??
              Math.max(
                ...state.exams.filter((e) => e.level === exam.level).map((e) => e.total),
              );
            return (
              <ExamHistoryView
                exam={exam}
                isBest={exam.total === bestForLevel}
                onBack={() => {
                  setView(historyFrom);
                  window.scrollTo({ top: 0 });
                }}
                onRetake={(lvl) => {
                  setLevel(lvl);
                  setView("exam");
                  window.scrollTo({ top: 0 });
                }}
                onOpenLevel={openLevel}
              />
            );
          })()}
        {state && view === "roadmap" && (
          <RoadmapView
            state={state}
            openLesson={(day) => {
              setLessonDay(day);
              setView("lesson");
            }}
            toggleDay={(day, done) =>
              done ? uncompleteDay.mutate(day) : completeDay.mutate(day)
            }
            goQuiz={() => setView("play")}
          />
        )}
        {state && view === "lesson" && (
          <LessonFlow
            key={lessonDay}
            lesson={lesson}
            alreadyDone={state.completedDays.includes(lessonDay)}
            onComplete={(day) => completeDay.mutate(day)}
            onExit={() => setView("roadmap")}
            recordQuiz={(ck, wk, correct) => recordQuiz.mutate({ ck, wk, correct })}
          />
        )}
        </Suspense>
      </main>

      {view !== "exam" && (
      <nav
        aria-label="মূল মেনু"
        className="fixed inset-x-0 bottom-0 z-10 border-t-2 border-[var(--border)] bg-[var(--surface)]/95 pb-safe backdrop-blur"
      >
        <div className="mx-auto flex max-w-md">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  setView(item.id);
                  window.scrollTo({ top: 0 });
                }}
                className={`font-display flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs font-bold transition ${
                  active ? "text-[var(--accent)]" : "text-[var(--dim)]"
                }`}
              >
                <span
                  className={`rounded-full px-4 py-1 transition ${
                    active ? "bg-[var(--surface-alt)]" : ""
                  }`}
                >
                  <Icon size={24} />
                </span>
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
      )}
    </div>
  );
}
