// ENGLISH MASTER — skill তালিকা, pass নিয়ম আর report card-এর skill bar।
// হালকা module: Profile/Home lesson content না টেনেই এটা ব্যবহার করে।

import { Sparkles, Star } from "lucide-react";

// ---------- Skill-এর তালিকা ও pass নিয়ম ----------
export const SKILLS = [
  { key: "vocabulary", label: "Vocabulary", max: 20, advice: "Level-এর word-গুলো flashcard আর mini-game দিয়ে আবার ঝালাই করো।" },
  { key: "grammar", label: "Grammar", max: 20, advice: "Grammar অংশটা আবার পড়ে practice প্রশ্নগুলো করো।" },
  { key: "listening", label: "Listening", max: 20, advice: "Listening অংশে 0.5x গতিতে শুনে শুরু করো, তারপর গতি বাড়াও।" },
  { key: "reading", label: "Reading", max: 15, advice: "Reading passage দুটো ধীরে পড়ে প্রশ্নগুলো আবার করো।" },
  { key: "writing", label: "Writing", max: 15, advice: "Writing task-গুলো hint দেখে নিজে লিখে check করো।" },
  { key: "speaking", label: "Speaking", max: 10, advice: "Speaking বাক্যগুলো শুনে জোরে জোরে বলে practice করো।" },
] as const;

export type SkillKey = (typeof SKILLS)[number]["key"];

// Pass নিয়ম (server-ও একইভাবে যাচাই করে): মোট ≥ ৮০ আর প্রতিটা skill-এ কমপক্ষে অর্ধেক
export const PASS_MIN: Record<SkillKey, number> = {
  vocabulary: 10,
  grammar: 10,
  listening: 10,
  reading: 8,
  writing: 8,
  speaking: 5,
};

export function examPassed(scores: Record<SkillKey, number>): boolean {
  const total = SKILLS.reduce((sum, s) => sum + scores[s.key], 0);
  return total >= 80 && SKILLS.every((s) => scores[s.key] >= PASS_MIN[s.key]);
}

/** সংখ্যাকে বাংলা অঙ্কে (comment-এর লেখায়) */
export function toBn(n: number): string {
  return String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)] as string);
}

/**
 * প্রতিটা skill-এর পাশের comment: full marks হলে Very Good,
 * কম হলে কত নম্বর কম তা স্পষ্ট করে উৎসাহমূলক কথা।
 */
export function skillComment(score: number, max: number): string {
  const lost = max - score;
  if (lost <= 0) return "Very Good! 🌟 Full marks — একটাও ভুল হয়নি, মাশা আল্লাহ!";
  const pct = score / max;
  if (pct >= 0.9)
    return `Excellent! মাত্র ${toBn(lost)} নম্বর কম — আরেকটু practice করলেই full হবে।`;
  if (pct >= 0.75)
    return `খুব ভালো! ${toBn(lost)} নম্বর কম হয়েছে — নিচে ভুলগুলো দেখে নাও।`;
  if (pct >= 0.5)
    return `ভালো চেষ্টা! ${toBn(lost)} নম্বর কম — ভুলগুলো দেখে revision করলেই বাড়বে।`;
  return `এই skill-এ আরেকটু মন দিতে হবে — ${toBn(lost)} নম্বর কম। ভুলগুলো দেখে lesson-এর এই অংশটা আবার করো।`;
}


// ---------- Result-এর skill bar + comment ----------
export function SkillBars({
  scores,
  speakingMethod,
}: {
  scores: Record<SkillKey, number>;
  speakingMethod?: "mic" | "typing";
}) {
  return (
    <div className="card-soft grid gap-4 p-5">
      {SKILLS.map((skill) => {
        const score = scores[skill.key];
        const pct = Math.round((score / skill.max) * 100);
        const ok = score >= PASS_MIN[skill.key];
        const full = score >= skill.max;
        return (
          <div key={skill.key}>
            <div className="flex items-center justify-between gap-2 font-bold">
              <span className="font-display text-lg">{skill.label}</span>
              <span
                className={`shrink-0 ${ok ? "text-[var(--accent-dark)]" : "text-[var(--coral)]"}`}
              >
                {score}/{skill.max} {ok ? "✓" : "— অর্ধেকের কম"}
              </span>
            </div>
            <div className="relative mt-1.5 h-4 overflow-hidden rounded-full bg-[var(--surface-alt)]">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${pct}%`,
                  background: ok ? "var(--accent)" : "var(--coral)",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute top-0 h-full w-0.5 bg-[var(--text)] opacity-50"
                style={{ left: "50%" }}
              />
            </div>
            <p
              className={`mt-1.5 flex items-start gap-1.5 font-medium ${
                full
                  ? "text-[var(--accent-dark)]"
                  : ok
                    ? "text-[var(--dim)]"
                    : "text-[var(--coral)]"
              }`}
            >
              {full ? (
                <Star size={17} className="mt-0.5 shrink-0 text-[var(--amber)]" />
              ) : (
                <Sparkles size={17} className="mt-0.5 shrink-0 text-[var(--amber)]" />
              )}
              <span>{skillComment(score, skill.max)}</span>
            </p>
          </div>
        );
      })}
      {speakingMethod === "typing" && (
        <p className="rounded-2xl bg-orange-50 p-3 font-medium text-orange-800 dark:bg-orange-950 dark:text-orange-200">
          Speaking-এর নম্বর typing fallback পদ্ধতিতে হয়েছে (mic recognition ব্যবহার হয়নি)।
        </p>
      )}
    </div>
  );
}

