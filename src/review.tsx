// ENGLISH MASTER — exam result review।
// Result screen-এ প্রতিটা skill-এর পাশে comment (full marks হলে Very Good!),
// নিচে "যেগুলো হয়নি" তালিকা: প্রশ্ন, তোমার উত্তর, সঠিক উত্তর, বাংলা ব্যাখ্যা।
// প্রতিটা attempt-এর review save থাকে, history থেকে আবার দেখা যায়।

import { useQuery } from "@tanstack/react-query";
import {
  Check,
  ChevronLeft,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { api, type ExamRecord } from "./api";
import { wordKey } from "./data";
import {
  ALL_LEVEL_WORDS,
  LEVEL_CONTENT,
  examQuestionKeys,
  levelMeta,
  modelKeywords,
  phraseInTokens,
  tokenize,
  type ExamSet,
  type WritingTask,
} from "./levels";
import { SpeakBtn } from "./speech";
import { SKILLS, SkillBars, toBn, type SkillKey } from "./skills";
export { PASS_MIN, SKILLS, SkillBars, examPassed, skillComment, toBn } from "./skills";
export type { SkillKey } from "./skills";

// ---------- Review-এর গঠন ----------
export interface ReviewItem {
  skill: SkillKey;
  /** প্রশ্ন বা task */
  question: string;
  /** তোমার উত্তর */
  yourAnswer: string;
  /** সঠিক উত্তর / model answer */
  correctAnswer: string;
  /** কেন সঠিক / কোথায় সমস্যা — ছোট বাংলা ব্যাখ্যা */
  explainBn: string;
  /** এই প্রশ্নে কত নম্বর কমল */
  lost: number;
  /** এই প্রশ্নের পূর্ণ নম্বর */
  max: number;
  /** শোনা বাক্য / passage-এর লাইন (থাকলে) */
  context?: string;
  /** শুনে মিলিয়ে নেওয়ার জন্য বাক্য (listening/speaking) */
  speakText?: string;
}

export interface ExamReview {
  v: 1;
  items: ReviewItem[];
  /** ওই attempt-এ আসা সব প্রশ্নের key — পরের exam-এ এড়ানোর জন্য */
  questionKeys: string[];
}

export function parseReview(json: string | null): ExamReview | null {
  if (!json) return null;
  try {
    const parsed: unknown = JSON.parse(json);
    if (
      parsed &&
      typeof parsed === "object" &&
      Array.isArray((parsed as ExamReview).items)
    ) {
      return parsed as ExamReview;
    }
  } catch {
    /* নষ্ট JSON হলে review নেই বলেই ধরি */
  }
  return null;
}

export interface SpeakingAttempt {
  score: number;
  method: "mic" | "typing";
  heard: string;
}

export interface ExamAnswers {
  vocabPicks: (string | null)[];
  grammarPicks: (string | null)[];
  listeningPicks: (string | null)[];
  readingPicks: (string | null)[];
  writingTexts: string[];
  writingScores: number[];
  speakingAttempts: (SpeakingAttempt | null)[];
}

/** Writing-এ কোথায় সমস্যা — কোন অংশ/শব্দ নেই, লম্বা কম কি না, capital/full stop */
export function writingDiagnosis(task: WritingTask, text: string, score: number): string {
  const clean = text.trim().toLowerCase();
  const words = clean.split(/\s+/).filter(Boolean);
  const parts: string[] = [];

  const tokens = tokenize(text);
  if (task.modelKeywords && task.modelKeywords.length > 0) {
    const missing = task.modelKeywords.filter((k) => !phraseInTokens(tokens, k));
    if (missing.length > 0) {
      parts.push(
        `model answer-এর এই মূল শব্দগুলো তোমার লেখায় আসেনি: ${missing.slice(0, 6).join(", ")}`,
      );
    }
  } else {
    for (const group of task.keywordGroups) {
      if (!group.some((k) => phraseInTokens(tokens, k))) {
        parts.push(`এই অংশটা লেখায় নেই: ${group.slice(0, 3).join(" / ")}`);
      }
    }
  }
  if (words.length < task.minWords) {
    parts.push(
      `আরেকটু লম্বা করে লেখো (এখন ${toBn(words.length)}টা শব্দ, প্রায় ${toBn(task.minWords)}টা হলে ভালো)`,
    );
  }
  if (!/^[A-Z]/.test(text.trim())) parts.push("বাক্য বড় হাতের অক্ষর দিয়ে শুরু করো");
  if (!/[.!?]$/.test(text.trim())) parts.push("শেষে full stop (.) দাও");

  if (parts.length === 0) {
    return score >= 5
      ? "খুব ভালো লিখেছ!"
      : "প্রায় হয়ে গেছে — model answer-এর সঙ্গে মিলিয়ে দেখো কোথায় একটু ফাঁক আছে।";
  }
  return `সমস্যা: ${parts.join("; ")}। সঠিক রূপটা দেখে নিজের বাক্যের সঙ্গে মিলিয়ে নাও।`;
}

function firstSentence(text: string): string {
  const m = text.match(/^[^।.!?]+[।.!?]/);
  return (m ? m[0] : text.slice(0, 140)).trim();
}

/** Passage-এর কোন লাইনে উত্তরটা আছে খুঁজে বের করে (থাকলে) */
function passageLineFor(passage: string, answer: string): string | null {
  const significant = answer
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 4);
  if (significant.length === 0) return null;
  const sentences =
    passage.match(/[^.!?]+[.!?]+["']?/g)?.map((x) => x.trim()).filter(Boolean) ?? [];
  let best: string | null = null;
  let bestHits = 0;
  for (const sentence of sentences) {
    const lower = sentence.toLowerCase();
    const hits = significant.filter((w) => lower.includes(w)).length;
    if (hits > bestHits) {
      bestHits = hits;
      best = sentence;
    }
  }
  return bestHits > 0 ? best : null;
}

/**
 * Exam জমা দেওয়ার সময় যেগুলো হয়নি তার তালিকা বানায় — প্রতিটা ভুল প্রশ্ন,
 * তোমার উত্তর, সঠিক উত্তর আর বাংলা ব্যাখ্যাসহ। হারানো নম্বরের যোগফল
 * সবসময় (১০০ − মোট নম্বর)-এর সমান হয়।
 */
export function buildReview(level: number, exam: ExamSet, a: ExamAnswers): ExamReview {
  const content = LEVEL_CONTENT[level];
  const items: ReviewItem[] = [];

  exam.vocabulary.forEach((q, i) => {
    const picked = a.vocabPicks[i] ?? null;
    if (picked === q.answer) return;
    const word =
      content?.vocab.find((w) => wordKey(w) === q.wordKey) ??
      ALL_LEVEL_WORDS.find((w) => wordKey(w) === q.wordKey);
    items.push({
      skill: "vocabulary",
      question: q.q,
      yourAnswer: picked ?? "(উত্তর দাওনি)",
      correctAnswer: q.answer,
      explainBn: word
        ? `“${word.en}” মানে ${word.bn}। উদাহরণ: ${word.example} (${word.exampleBn})`
        : `সঠিক উত্তরটা মনে রাখো: ${q.answer}। Level-এর Vocabulary অংশে word-গুলো আবার দেখো।`,
      lost: 2,
      max: 2,
    });
  });

  exam.grammar.forEach((q, i) => {
    const picked = a.grammarPicks[i] ?? null;
    if (picked === q.answer) return;
    items.push({
      skill: "grammar",
      question: q.q,
      yourAnswer: picked ?? "(উত্তর দাওনি)",
      correctAnswer: q.answer,
      explainBn:
        q.explainBn ??
        (content
          ? `এই level-এর নিয়ম (${content.grammar.title}): ${firstSentence(content.grammar.explainBn)} সঠিক উত্তরটা নিয়মের সঙ্গে মিলিয়ে দেখো।`
          : `সঠিক উত্তর: ${q.answer}। Grammar অংশটা আবার পড়ো।`),
      lost: 2,
      max: 2,
    });
  });

  exam.listening.forEach((item, i) => {
    const picked = a.listeningPicks[i] ?? null;
    if (picked === item.answer) return;
    const longScript = item.text.length > 220;
    items.push({
      skill: "listening",
      question: item.q,
      yourAnswer: picked ?? "(উত্তর দাওনি)",
      correctAnswer: item.answer,
      explainBn: longScript
        ? `পুরো script-টা আবার মন দিয়ে শুনো — উত্তরটা script-এর ভেতরেই আছে: ${item.answer}।`
        : `বাক্যটা ছিল: “${item.text}” — আবার শুনলে উত্তরটা এখান থেকেই পাবে: ${item.answer}।`,
      lost: 4,
      max: 4,
      context: item.text,
      speakText: item.text,
    });
  });

  exam.reading.questions.forEach((q, i) => {
    const picked = a.readingPicks[i] ?? null;
    if (picked === q.answer) return;
    const line = passageLineFor(exam.reading.passage, q.answer);
    items.push({
      skill: "reading",
      question: q.q,
      yourAnswer: picked ?? "(উত্তর দাওনি)",
      correctAnswer: q.answer,
      explainBn: line
        ? `Passage-এ এই লাইনটা খেয়াল করো: “${line}” — এখান থেকেই উত্তর: ${q.answer}।`
        : `Passage-টা (${exam.reading.title}) আবার ধীরে পড়ো — সঠিক উত্তর: ${q.answer}।`,
      lost: 3,
      max: 3,
      context: line ?? undefined,
    });
  });

  exam.writing.forEach((task, i) => {
    const score = a.writingScores[i] ?? 0;
    if (score >= 5) return;
    const text = a.writingTexts[i] ?? "";
    items.push({
      skill: "writing",
      question: task.promptBn,
      yourAnswer: text.trim() || "(কিছু লেখোনি)",
      correctAnswer: task.model,
      explainBn: writingDiagnosis(task, text, score),
      lost: 5 - score,
      max: 5,
    });
  });

  exam.speaking.forEach((item, i) => {
    const attempt = a.speakingAttempts[i] ?? null;
    const score = attempt?.score ?? 0;
    if (score >= 5) return;
    let explainBn: string;
    if (item.repeat) {
      explainBn = `বাক্যটা হুবহু বলতে হবে: “${item.model}”। আগে শুনো, তারপর জোরে জোরে বলে practice করো।`;
    } else {
      const keywords = modelKeywords(item.model);
      const heardTokens = tokenize(attempt?.heard ?? "");
      const missing = keywords
        .filter((k) => !phraseInTokens(heardTokens, k))
        .slice(0, 6);
      const wordCount = new Set(heardTokens).size;
      const parts: string[] = [];
      if (wordCount < 12) parts.push("আরেকটু লম্বা করে বলো (৪–৬টা বাক্য)");
      if (missing.length > 0)
        parts.push(`এই মূল শব্দগুলো আনলে ভালো হতো: ${missing.join(", ")}`);
      explainBn =
        parts.length > 0
          ? `সমস্যা: ${parts.join("; ")}। Model answer-টা শুনে নিজের ভাষায় আবার বলো।`
          : "প্রায় হয়ে গেছে — model answer-টা শুনে আরেকবার বলো।";
    }
    if (attempt?.method === "typing") {
      explainBn += " (এই উত্তরটা typing fallback-এ লিখেছিলে।)";
    }
    items.push({
      skill: "speaking",
      question: item.repeat
        ? `এই বাক্যটা বলো: “${item.prompt}”`
        : item.prompt,
      yourAnswer: attempt?.heard?.trim() || "(উত্তর দাওনি)",
      correctAnswer: item.model,
      explainBn,
      lost: 5 - score,
      max: 5,
      speakText: item.model,
    });
  });

  return { v: 1, items, questionKeys: examQuestionKeys(exam) };
}

// ---------- "যেগুলো হয়নি" তালিকা ----------
export function ReviewList({ review }: { review: ExamReview }) {
  if (review.items.length === 0) {
    return (
      <div className="card-soft pop-in mt-4 p-6 text-center">
        <Sparkles className="mx-auto text-[var(--amber)]" size={40} />
        <p className="font-display mt-3 text-2xl font-extrabold">
          🎉 একটাও ভুল হয়নি!
        </p>
        <p className="mt-1.5 text-[var(--dim)]">
          সব skill-এ full marks — Very Good! মাশা আল্লাহ, তুমি সত্যিই English Master
          হওয়ার পথে এগিয়ে যাচ্ছ।
        </p>
      </div>
    );
  }

  const totalLost = review.items.reduce((sum, item) => sum + item.lost, 0);
  return (
    <section aria-label="যেগুলো হয়নি" className="mt-6">
      <h3 className="font-display flex items-center gap-2 text-2xl font-extrabold">
        <RotateCcw size={24} className="text-[var(--coral)]" />
        যেগুলো হয়নি ({toBn(review.items.length)}টা)
      </h3>
      <p className="mt-1 text-[var(--dim)]">
        মোট {toBn(totalLost)} নম্বর এখানেই কমেছে। প্রতিটা ভুল দেখে নাও — ভুল থেকেই
        সবচেয়ে ভালো শেখা হয়।
      </p>

      {SKILLS.map((skill) => {
        const skillItems = review.items.filter((item) => item.skill === skill.key);
        if (skillItems.length === 0) return null;
        const skillLost = skillItems.reduce((sum, item) => sum + item.lost, 0);
        return (
          <div key={skill.key} className="mt-5">
            <p className="font-display flex flex-wrap items-center gap-2 text-lg font-extrabold">
              {skill.label}
              <span className="rounded-full bg-orange-50 px-3 py-0.5 text-sm font-bold text-orange-800 dark:bg-orange-950 dark:text-orange-200">
                {toBn(skillLost)} নম্বর কম · {toBn(skillItems.length)}টা ভুল
              </span>
            </p>
            <div className="mt-2.5 grid gap-3">
              {skillItems.map((item, i) => (
                <article
                  key={`${item.question}-${i}`}
                  className="card-soft p-4"
                  aria-label={`${skill.label} ভুল ${i + 1}: ${item.question}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-lg font-bold leading-snug">
                      {item.question}
                    </p>
                    <span className="font-display shrink-0 rounded-full bg-[var(--coral)] px-2.5 py-0.5 text-sm font-extrabold text-white">
                      −{item.lost}
                    </span>
                  </div>

                  {item.context && item.context.length > 220 ? (
                    <details className="mt-2.5 rounded-2xl bg-[var(--surface-alt)] p-3">
                      <summary className="cursor-pointer font-bold text-[var(--accent-dark)]">
                        শোনা script-টা দেখো
                      </summary>
                      <p className="mt-2 leading-relaxed">{item.context}</p>
                    </details>
                  ) : item.context ? (
                    <p className="mt-2.5 rounded-2xl bg-[var(--surface-alt)] p-3 leading-relaxed">
                      {item.context}
                    </p>
                  ) : null}

                  <p className="mt-3 flex items-start gap-2">
                    <X size={19} className="mt-0.5 shrink-0 text-[var(--coral)]" />
                    <span>
                      <span className="font-bold text-[var(--coral)]">তোমার উত্তর: </span>
                      {item.yourAnswer}
                    </span>
                  </p>
                  <div className="mt-1.5 flex items-start gap-2">
                    <Check size={19} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                    <p className="min-w-0 flex-1">
                      <span className="font-bold text-[var(--accent-dark)]">
                        সঠিক উত্তর:{" "}
                      </span>
                      {item.correctAnswer}
                    </p>
                    {item.speakText && (
                      <SpeakBtn
                        text={item.speakText}
                        label={`সঠিক উত্তরটা শোনো: ${item.correctAnswer.slice(0, 60)}`}
                      />
                    )}
                  </div>
                  <p className="mt-2.5 leading-relaxed text-[var(--dim)]">
                    {item.explainBn}
                  </p>
                </article>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

// ---------- আগের attempt-এর result + ভুল (history detail) ----------
export function ExamHistoryView({
  exam,
  isBest,
  onBack,
  onRetake,
  onOpenLevel,
}: {
  exam: ExamRecord;
  isBest: boolean;
  onBack: () => void;
  onRetake: (level: number) => void;
  onOpenLevel: (level: number) => void;
}) {
  const meta = levelMeta(exam.level);
  const reviewQuery = useQuery({
    queryKey: ["examReview", exam.id],
    queryFn: () => api.getExamReview({ id: exam.id }),
    enabled: exam.hasReview,
  });
  const review = parseReview(reviewQuery.data?.reviewJson ?? null);
  const scores: Record<SkillKey, number> = {
    vocabulary: exam.vocabulary,
    grammar: exam.grammar,
    listening: exam.listening,
    reading: exam.reading,
    writing: exam.writing,
    speaking: exam.speaking,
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
        <div className="min-w-0">
          <p className="text-sm font-bold text-[var(--dim)]">
            Level {exam.level} · {meta.name} — আগের exam-এর result
          </p>
          <h2 className="font-display text-3xl font-extrabold leading-tight">
            Report Card
          </h2>
        </div>
      </div>

      <div className="pop-in mt-5 text-center">
        <div
          className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-white shadow-lg ${
            exam.passed ? "bg-[var(--accent)]" : "bg-[var(--amber)]"
          }`}
        >
          <Trophy size={40} />
        </div>
        <p className="font-display mt-3 text-6xl font-extrabold">
          {exam.total}
          <span className="text-2xl text-[var(--dim)]">/100</span>
        </p>
        <p className="mt-1 font-bold">
          {exam.passed ? (
            <span className="text-[var(--accent-dark)]">Pass ✓</span>
          ) : (
            <span className="text-[var(--coral)]">Pass হয়নি</span>
          )}
          {isBest && (
            <span className="ml-2 rounded-full bg-[var(--surface-alt)] px-3 py-1 text-sm font-bold text-[var(--accent-dark)]">
              ⭐ এই level-এ তোমার সেরা score
            </span>
          )}
        </p>
        <p className="mt-1.5 text-sm text-[var(--dim)]">
          {new Date(exam.takenAt).toLocaleDateString("bn-BD", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
          {exam.speakingMethod === "typing" ? " · speaking typing fallback" : ""}
        </p>
      </div>

      <div className="mt-6">
        <SkillBars scores={scores} speakingMethod={exam.speakingMethod} />
      </div>

      {exam.hasReview && reviewQuery.isPending && (
        <p className="mt-6 text-center font-bold text-[var(--dim)]">
          ভুলের তালিকা লোড হচ্ছে…
        </p>
      )}
      {exam.hasReview && reviewQuery.error && (
        <div className="card-soft mt-6 p-5 text-center">
          <p className="font-display text-lg font-bold">ভুলের তালিকা লোড হয়নি</p>
          <button
            type="button"
            onClick={() => reviewQuery.refetch()}
            className="btn-chunky mt-3 bg-[var(--accent)] px-6 py-3 text-[var(--on-accent)]"
          >
            আবার চেষ্টা করো
          </button>
        </div>
      )}
      {review && <ReviewList review={review} />}
      {!exam.hasReview && (
        <div className="card-soft mt-6 p-5">
          <p className="font-display flex items-center gap-2 text-lg font-extrabold">
            <Sparkles size={20} className="text-[var(--amber)]" />
            এই attempt-এর ভুলের তালিকা save হয়নি
          </p>
          <p className="mt-1.5 leading-relaxed text-[var(--dim)]">
            এই exam-টা তুমি result review ব্যবস্থা আসার আগে দিয়েছিলে, তাই কোন
            প্রশ্নগুলো ভুল হয়েছিল তা তখন save হয়নি — উপরে skill অনুযায়ী নম্বর আর
            comment দেখতে পাচ্ছ। এখন থেকে প্রতিটা exam-এর প্রতিটা ভুল save থাকবে।
            আবার exam দিলে নতুন প্রশ্ন আসবে, আর ফল যাই হোক তোমার unlock আর সেরা
            score ঠিকই থাকবে।
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-3">
        <button
          type="button"
          onClick={() => onRetake(exam.level)}
          className="btn-chunky flex items-center justify-center gap-2 bg-[var(--sky)] px-6 py-4 text-lg text-white"
        >
          <RotateCcw size={20} /> এই level আবার exam দাও (নতুন প্রশ্ন)
        </button>
        <button
          type="button"
          onClick={() => onOpenLevel(exam.level)}
          className="btn-chunky flex items-center justify-center gap-2 bg-[var(--surface)] px-6 py-4 text-lg ring-2 ring-[var(--border)]"
        >
          <Play size={20} /> Level {exam.level}-এর lesson-এ যাও
        </button>
      </div>
    </div>
  );
}
