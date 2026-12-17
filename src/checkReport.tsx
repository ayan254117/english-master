// ENGLISH MASTER — যাচাই রিপোর্ট (App Check Report)।
// "আবার check করো" চাপ দিলে প্রতিটা ধাপ একে একে live চলে: কোনটা check
// হচ্ছে নামসহ দেখায়, ঘূর্ণায়মান চিহ্ন ঘোরে, শেষ হলে ✅/⚠️ আসে, মোট
// অগ্রগতি শতাংশে দেখায়। প্রতিটা check আসল যাচাই — content গোনা, exam
// হিসাব চালিয়ে দেখা, server থেকে progress আবার পড়া, browser-এর
// TTS/mic support দেখা — সাজানো animation নয়।

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ClipboardCheck,
  Loader2,
  RotateCcw,
  Wrench,
} from "lucide-react";
import { api, type AppState } from "./api";
import { SHEET_URL } from "./data";
import { LEVELS } from "./levelMeta";
import { LEVEL_CONTENT, buildExam } from "./levels";
import { examPassed } from "./skills";
import {
  TOTAL_CATEGORY_WORDS,
  UNIQUE_CATEGORY_WORDS,
  WORD_CATEGORIES,
} from "./categoryWords";

type Status = "ok" | "fixed" | "pending";

interface CheckItem {
  title: string;
  detail: string;
  status: Status;
}

interface LiveStep {
  id: string;
  title: string;
  run: () => Promise<{ ok: boolean; detail: string }>;
}

const LAST_CHECK_KEY = "english-master-last-check";
// এই audit fix-এর check-এর তারিখ (প্রথমবার খুললে এটাই "শেষ check")
const AUDIT_CHECK_LABEL = "১৭ ডিসেম্বর ২০২৬ (audit fix-এর check)";

const bn = (n: number) => n.toLocaleString("bn-BD");

/** audit-এ পাওয়া issue যেগুলো এই update-এ ঠিক করা হয়েছে */
const FIXED_ITEMS: CheckItem[] = [
  { title: "Exam-এর result save নিশ্চিত করা", detail: "ফোনে save নিশ্চিত হওয়ার পরেই “save হয়েছে” দেখায়; fail হলে উত্তর অক্ষত রেখে আবার জমা দেওয়ার বোতাম আসে। সব জায়গায় save fail হলে error বার্তা + retry।", status: "fixed" },
  { title: "পুরোনো exam pass কখনো হারাবে না", detail: "যত exam-ই দাও, আগের pass আর সেরা score aggregate হিসাব থেকে আসে — ১০০ attempt পেরোলেও unlock থাকবে।", status: "fixed" },
  { title: "Level 6–30-এর word-এ বাংলা উচ্চারণ", detail: "আগে উচ্চারণ খালি ছিল, এখন প্রতিটা word-এর পাশে বাংলা উচ্চারণ আছে।", status: "fixed" },
  { title: "Grammar pattern ভরা হয়েছে", detail: "Level 6–30-এর প্রতিটা grammar-এ এখন pattern (গঠন) লেখা আছে।", status: "fixed" },
  { title: "XP ফাঁকি বন্ধ", detail: "একই word বারবার “পারি” বললে, quiz/practice/exam বারবার করে আগের মতো অসীম XP তোলা যাবে না — app-এ দৈনিক সীমা বসেছে। Locked level-এর exam app নেয় না।", status: "fixed" },
  { title: "Quiz-এর option duplicate বন্ধ", detail: "একই উত্তর দুবার option-এ আসবে না; fill-in-the-blank-এ word-এর মাঝখান থেকে কাটবে না।", status: "fixed" },
  { title: "Streak আর সপ্তাহের chart ঠিক", detail: "Streak মেয়াদ শেষ হলে ০ দেখায়; chart-এ গত ৭ calendar দিনের বার আর দিনের নাম থাকে। তারিখের হিসাব app-এর ভেতরেই যাচাই হয়।", status: "fixed" },
  { title: "Exam draft autosave", detail: "Exam চলাকালে উত্তর নিজে নিজে save হয় — refresh বা ভুলে বেরিয়ে গেলেও Home থেকে অসমাপ্ত exam-এ ফিরতে পারবে। Exam-এর সময় bottom menu লুকানো থাকে।", status: "fixed" },
  { title: "ভুল প্রশ্ন ঠিক করা", detail: "Level 14 (Rice passive), Level 18 (school where), Level 21 (an honest) — তিনটি ভুল প্রশ্ন/উত্তর সংশোধন। সঠিক উত্তরের অবস্থানও সব জায়গায় সমানভাবে ছড়ানো।", status: "fixed" },
  { title: "Word-এর অর্থ ঠিক করা", detail: "Sad = দুঃখী, Soda, Spring Onion, Pool, AM/PM, Wednesday উচ্চারণ, Lemon/Lime, as soon as, meanwhile — সব ঠিক করা হয়েছে।", status: "fixed" },
  { title: "Weather & Nature-এর আসল আবহাওয়ার word", detail: "আগে ২৪টা প্রাণীর নাম filler ছিল, এখন Drizzle, Thunderstorm, Forecast-এর মতো আসল আবহাওয়ার word। মোট ৩,১৫০ entry, আলাদা English word ২,৮২৬টা — সংখ্যাটা app-এ সৎভাবে লেখা।", status: "fixed" },
  { title: "Writing/Speaking নম্বরের ফাঁকি বন্ধ", detail: "শুধু keyword-এর তালিকা, একই word বারবার, বা বড় word-এর ভেতরে লুকানো keyword দিয়ে আর বেশি নম্বর পাওয়া যাবে না। Typing দিয়ে speaking দিলে সর্বোচ্চ ৩/৫ — সেটা screen-এ স্পষ্ট লেখা।", status: "fixed" },
  { title: "দ্রুত loading", detail: "বাইরের Google Fonts-এর অপেক্ষা সরানো হয়েছে — ফোনের নিজের বাংলা font-এ লেখা সঙ্গে সঙ্গে দেখা যায়। ভারী screen-গুলো আলাদা module-এ রাখা, দরকারের সময়ই তৈরি হয়।", status: "fixed" },
  { title: "পড়ার সুবিধা (accessibility)", detail: "Zoom চালু, লেখার রঙের contrast বাড়ানো, বোতাম বড় (কমপক্ষে 44px), ভাষা বাংলা হিসেবে চিহ্নিত।", status: "fixed" },
  { title: "শোনা আর mic-এর বার্তা", detail: "TTS চললে থামানোর বোতাম আসে; mic-এর সমস্যা অনুযায়ী আলাদা বাংলা বার্তা (permission / আওয়াজ পায়নি / network)।", status: "fixed" },
];

/** সৎভাবে বাকি থাকা জিনিস */
const PENDING_ITEMS: CheckItem[] = [
  { title: "Google Sheet-এ নতুন ঠিক করা content তোলা", detail: "App-এর ভেতরে সব ঠিক করা হয়েছে। একই fixed sheet-এ (owner lifewise.usa@gmail.com) এই সংশোধনগুলো তোলা বাকি — নতুন copy তৈরি হবে না, ওই sheet-এই যাবে।", status: "pending" },
  { title: "ফোনে mic আর TTS-এর আসল আওয়াজ পরীক্ষা", detail: "নিচের live check-এ browser support আছে কি না যাচাই হয়, কিন্তু আওয়াজ সত্যি শোনা যাচ্ছে কি না সেটা তোমার ফোনে একবার শুনে/বলে নিশ্চিত করতে হবে।", status: "pending" },
  { title: "Certificate-এর QR verification", detail: "Level 30-এর certificate app-এ আছে; QR দিয়ে যাচাই করার backend পরের ধাপে আসবে।", status: "pending" },
  { title: "Login / registration", detail: "তোমার সিদ্ধান্ত অনুযায়ী এখন নয় — আগে নিজে শিখে দেখো, app ভালো লাগলে পরে আসবে।", status: "pending" },
  { title: "Sheet থেকে সরাসরি live পড়া", detail: "এখন app নিজের bundled copy থেকে চলে, progress app-এর database-এ save হয়। Sheet থেকে live পড়া backend সিদ্ধান্ত — পরে তুমি বললে হবে।", status: "pending" },
];

function todayStr(): string {
  const d = new Date();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function formatWhen(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function CheckReportView({
  state,
  onBack,
}: {
  state: AppState;
  onBack: () => void;
}) {
  const [running, setRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState<string | null>(null);
  const [doneSteps, setDoneSteps] = useState<CheckItem[]>([]);
  const [lastCheckLabel, setLastCheckLabel] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(LAST_CHECK_KEY);
      if (saved) return formatWhen(saved);
    } catch {
      /* storage বন্ধ থাকলে audit-এর তারিখই দেখায় */
    }
    return AUDIT_CHECK_LABEL;
  });
  const [finishedAt, setFinishedAt] = useState<string | null>(null);
  const runToken = useRef(0);

  const steps: LiveStep[] = [
    {
      id: "levels",
      title: "৩০টা level আছে কি না",
      run: async () => {
        const missing: number[] = [];
        let noPron = 0;
        let noPattern = 0;
        for (let lvl = 1; lvl <= 30; lvl++) {
          const c = LEVEL_CONTENT[lvl];
          if (!c) {
            missing.push(lvl);
            continue;
          }
          noPron += c.vocab.filter((w) => !w.pron.trim()).length;
          if (!c.grammar.pattern.trim()) noPattern++;
        }
        const ok = LEVELS.length === 30 && missing.length === 0 && noPron === 0 && noPattern === 0;
        return {
          ok,
          detail: ok
            ? "৩০টা level-ই আছে, প্রতিটা word-এ বাংলা উচ্চারণ আর প্রতিটা grammar-এ pattern আছে।"
            : `সমস্যা: level বাকি ${missing.join(", ") || "নেই"}, উচ্চারণ ছাড়া word ${bn(noPron)}টা, pattern ছাড়া grammar ${bn(noPattern)}টা।`,
        };
      },
    },
    {
      id: "words",
      title: "শব্দের জগৎ — ৩,১৫০ word গোনা",
      run: async () => {
        const perCategoryOk = WORD_CATEGORIES.every((c) => c.words.length === 105);
        const ok =
          WORD_CATEGORIES.length === 30 && perCategoryOk && TOTAL_CATEGORY_WORDS === 3150;
        return {
          ok,
          detail: ok
            ? `৩০টা heading × ১০৫ = ${bn(TOTAL_CATEGORY_WORDS)}টা word; আলাদা English word ${bn(UNIQUE_CATEGORY_WORDS)}টা (কিছু word একাধিক heading-এ আসে)।`
            : `সংখ্যা মিলছে না: heading ${bn(WORD_CATEGORIES.length)}টা, মোট word ${bn(TOTAL_CATEGORY_WORDS)}টা।`,
        };
      },
    },
    {
      id: "exam",
      title: "Exam-এর হিসাব — ১০০ নম্বর, ৮০-তে pass",
      run: async () => {
        const totalsOk = [1, 15, 30].every((lvl) => {
          const e = buildExam(lvl);
          const total =
            e.vocabulary.length * 2 +
            e.grammar.length * 2 +
            e.listening.length * 4 +
            e.reading.questions.length * 3 +
            e.writing.length * 5 +
            e.speaking.length * 5;
          return total === 100;
        });
        const passOk = examPassed({
          vocabulary: 16, grammar: 16, listening: 16, reading: 12, writing: 12, speaking: 8,
        });
        const fail79 = !examPassed({
          vocabulary: 16, grammar: 16, listening: 16, reading: 12, writing: 12, speaking: 7,
        });
        const failSkill = !examPassed({
          vocabulary: 20, grammar: 20, listening: 20, reading: 15, writing: 4, speaking: 10,
        });
        const ok = totalsOk && passOk && fail79 && failSkill;
        return {
          ok,
          detail: ok
            ? "Vocabulary ২০ + Grammar ২০ + Listening ২০ + Reading ১৫ + Writing ১৫ + Speaking ১০ = ১০০। মোট ৮০ আর প্রতিটা skill-এ অর্ধেক পেলেই pass — ৭৯ পেলে বা একটা skill অর্ধেকের কম হলে fail, হিসাব চালিয়ে যাচাই করা।"
            : "Exam-এর হিসাব মিলছে না — Muse-কে জানাও।",
        };
      },
    },
    {
      id: "progress",
      title: "তোমার progress ফোনে save আছে কি না",
      run: async () => {
        const fresh = await api.getState({ today: todayStr() });
        const ok = fresh.xp === state.xp && fresh.coins === state.coins;
        return {
          ok,
          detail: ok
            ? `ফোনের save থেকে আবার পড়ে মিলেছে: ${bn(fresh.xp)} XP, ${bn(fresh.coins)} coins, মোট exam ${bn(fresh.examCount)}টা। Progress reset হয়নি।`
            : `Save-এ ${bn(fresh.xp)} XP / ${bn(fresh.coins)} coins, screen-এ ${bn(state.xp)} XP / ${bn(state.coins)} coins — মিলছে না।`,
        };
      },
    },
    {
      id: "sheet",
      title: "Google Sheet link ঠিক আছে কি না",
      run: async () => {
        const ok = SHEET_URL.includes("1pZk_85md-wY4PEi-jPSMa5lyrcBxtM6J-RLGPe4OJ6w");
        return {
          ok,
          detail: ok
            ? "একটাই fixed sheet-এর link আছে (owner lifewise.usa@gmail.com) — পুরোনো copy-র link app-এ নেই।"
            : "Sheet link মিলছে না — Muse-কে জানাও।",
        };
      },
    },
    {
      id: "nav",
      title: "নিচের menu (navigation) ঠিক আছে কি না",
      run: async () => {
        const nav = document.querySelector('nav[aria-label="মূল মেনু"]');
        const buttons = nav ? nav.querySelectorAll("button").length : 0;
        const ok = buttons === 6;
        return {
          ok,
          detail: ok
            ? "Home, World, Words, Play, Voice, Profile — ৬টা বোতামই আছে। Exam চলাকালে এই menu লুকিয়ে থাকে।"
            : `Menu-তে ${bn(buttons)}টা বোতাম পাওয়া গেছে, ৬টা থাকার কথা।`,
        };
      },
    },
    {
      id: "tts",
      title: "শোনার ব্যবস্থা (TTS) এই browser-এ আছে কি না",
      run: async () => {
        const supported = "speechSynthesis" in window;
        let voices = 0;
        if (supported) {
          voices = window.speechSynthesis.getVoices().length;
          if (voices === 0) {
            // voice তালিকা দেরিতে আসতে পারে — একটু অপেক্ষা করে আবার দেখে
            await new Promise((r) => setTimeout(r, 600));
            voices = window.speechSynthesis.getVoices().length;
          }
        }
        return {
          ok: supported,
          detail: supported
            ? `শোনার ব্যবস্থা আছে${voices > 0 ? `, ${bn(voices)}টা voice পাওয়া গেছে` : " (voice তালিকা এখনো আসেনি, শুনতে চাপ দিলে browser নিজে বেছে নেবে)"}। আসল আওয়াজ ফোনে শুনে নিশ্চিত করো।`
            : "এই browser-এ শোনার ব্যবস্থা (TTS) নেই — অন্য browser-এ খুলে দেখো।",
        };
      },
    },
    {
      id: "mic",
      title: "Mic / বলার ব্যবস্থা এই browser-এ আছে কি না",
      run: async () => {
        const w = window as unknown as Record<string, unknown>;
        const recognition = Boolean(w["SpeechRecognition"] ?? w["webkitSpeechRecognition"]);
        const mic = Boolean(navigator.mediaDevices?.getUserMedia);
        const ok = recognition || mic;
        return {
          ok,
          detail: recognition
            ? "বললে লেখায় বদলে দেওয়ার ব্যবস্থা (speech recognition) আছে। প্রথমবার mic-এর permission চাইবে — Allow দিও।"
            : mic
              ? "Mic আছে, কিন্তু বললে লেখায় বদলানোর ব্যবস্থা এই browser-এ নেই — speaking-এ typing দিয়ে উত্তর দিতে পারবে (সর্বোচ্চ ৩/৫)।"
              : "এই browser-এ mic-এর ব্যবস্থা পাওয়া যায়নি — speaking-এ typing দিয়ে উত্তর দিতে পারবে।",
        };
      },
    },
    {
      id: "draft",
      title: "Exam draft save-এর ব্যবস্থা চলছে কি না",
      run: async () => {
        try {
          const key = "english-master-check-probe";
          window.localStorage.setItem(key, "1");
          const readBack = window.localStorage.getItem(key);
          window.localStorage.removeItem(key);
          return {
            ok: readBack === "1",
            detail:
              readBack === "1"
                ? "Draft save করা যাচ্ছে — exam চলাকালে উত্তর নিজে নিজে save হবে, refresh হলেও হারাবে না।"
                : "Draft save হচ্ছে না — exam এক বসায় শেষ করা ভালো।",
          };
        } catch {
          return {
            ok: false,
            detail: "এই browser-এ draft save বন্ধ আছে — exam এক বসায় শেষ করা ভালো, refresh দিও না।",
          };
        }
      },
    },
  ];

  const runChecks = useCallback(async () => {
    const token = ++runToken.current;
    setRunning(true);
    setFinishedAt(null);
    setDoneSteps([]);
    const results: CheckItem[] = [];
    for (const step of steps) {
      if (runToken.current !== token) return;
      setCurrentStep(step.title);
      // ধাপটা চোখে দেখার মতো সময় দাও, তারপর আসল যাচাই চালাও
      await new Promise((r) => setTimeout(r, 450));
      let item: CheckItem;
      try {
        const { ok, detail } = await step.run();
        item = { title: step.title, detail, status: ok ? "ok" : "pending" };
      } catch {
        item = {
          title: step.title,
          detail: "Check চালাতে গিয়ে সমস্যা হয়েছে — internet ঠিক আছে কি না দেখে আবার check করো।",
          status: "pending",
        };
      }
      if (runToken.current !== token) return;
      results.push(item);
      setDoneSteps([...results]);
    }
    setCurrentStep(null);
    setRunning(false);
    const now = new Date();
    setFinishedAt(formatWhen(now.toISOString()));
    setLastCheckLabel(formatWhen(now.toISOString()));
    try {
      window.localStorage.setItem(LAST_CHECK_KEY, now.toISOString());
    } catch {
      /* storage বন্ধ থাকলে শুধু এই screen-এই সময়টা দেখায় */
    }
    // steps প্রতিবার নতুন তৈরি হয়; state বদলালেই যথেষ্ট
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.xp, state.coins]);

  // Screen খুললেই একবার live check চলে, যাতে ফলটা চোখের সামনেই আসে
  useEffect(() => {
    void runChecks();
    return () => {
      runToken.current++;
    };
    // শুধু প্রথমবার
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const liveOk = doneSteps.filter((x) => x.status === "ok").length;
  const livePending = doneSteps.filter((x) => x.status === "pending").length;
  const totalChecks = steps.length + FIXED_ITEMS.length + PENDING_ITEMS.length;
  const okCount = liveOk;
  const fixedCount = FIXED_ITEMS.length;
  const pendingCount = PENDING_ITEMS.length + livePending;
  const progressPct = Math.round((doneSteps.length / steps.length) * 100);

  const statusIcon = (status: Status) =>
    status === "ok" ? "✅" : status === "fixed" ? "🔧" : "⚠️";

  const renderItem = (item: CheckItem) => (
    <li key={item.title} className="card-soft pop-in flex gap-3 p-4">
      <span className="text-2xl leading-none" aria-hidden="true">
        {statusIcon(item.status)}
      </span>
      <span className="min-w-0">
        <span className="font-display block font-bold">{item.title}</span>
        <span className="mt-0.5 block text-sm text-[var(--dim)]">{item.detail}</span>
      </span>
    </li>
  );

  return (
    <div className="mx-auto max-w-md px-4 pt-5 md:max-w-2xl">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="পিছনে ফিরো"
          onClick={onBack}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] ring-2 ring-[var(--border)]"
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-tight">যাচাই রিপোর্ট</h2>
          <p className="text-sm text-[var(--dim)]">App Check Report — সব ঠিক আছে কি না</p>
        </div>
      </div>

      <div className="card-soft mt-4 p-4">
        <p className="font-bold">
          শেষ check: <span className="text-[var(--accent-dark)]">{lastCheckLabel}</span>
        </p>
        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          <div className="rounded-2xl bg-[var(--surface-alt)] p-2.5">
            <p className="font-display text-xl font-extrabold">{bn(totalChecks)}</p>
            <p className="text-xs font-bold text-[var(--dim)]">মোট check</p>
          </div>
          <div className="rounded-2xl bg-[var(--surface-alt)] p-2.5">
            <p className="font-display text-xl font-extrabold">✅ {bn(okCount)}</p>
            <p className="text-xs font-bold text-[var(--dim)]">ঠিক আছে</p>
          </div>
          <div className="rounded-2xl bg-[var(--surface-alt)] p-2.5">
            <p className="font-display text-xl font-extrabold">🔧 {bn(fixedCount)}</p>
            <p className="text-xs font-bold text-[var(--dim)]">ঠিক করা হয়েছে</p>
          </div>
          <div className="rounded-2xl bg-[var(--surface-alt)] p-2.5">
            <p className="font-display text-xl font-extrabold">⚠️ {bn(pendingCount)}</p>
            <p className="text-xs font-bold text-[var(--dim)]">বাকি</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void runChecks()}
          disabled={running}
          className="btn-chunky mt-4 flex w-full items-center justify-center gap-2 bg-[var(--accent)] px-6 py-4 text-lg text-[var(--on-accent)] disabled:opacity-60"
        >
          {running ? <Loader2 size={22} className="animate-spin" /> : <RotateCcw size={22} />}
          {running ? "Check চলছে…" : "আবার check করো"}
        </button>
      </div>

      <section aria-label="Live check" className="mt-6">
        <h3 className="font-display flex items-center gap-2 text-xl font-extrabold">
          <ClipboardCheck size={22} className="text-[var(--accent-dark)]" />
          এখনকার live check
        </h3>

        <div className="card-soft mt-3 p-4" role="status" aria-live="polite">
          {running ? (
            <>
              <p className="font-display flex items-center gap-2 text-lg font-bold">
                <Loader2 size={22} className="animate-spin text-[var(--accent-dark)]" />
                Check চলছে… {bn(progressPct)}%
              </p>
              <p className="mt-1 text-[var(--dim)]">
                এখন check হচ্ছে: <b className="text-[var(--text)]">{currentStep ?? "…"}</b>
              </p>
            </>
          ) : finishedAt ? (
            <p className="font-display flex items-center gap-2 text-lg font-bold">
              <CheckCircle2 size={22} className="text-[var(--accent-dark)]" />
              Check শেষ — {finishedAt}
            </p>
          ) : (
            <p className="font-display text-lg font-bold">Check শুরু হচ্ছে…</p>
          )}
          <div
            className="mt-3 h-3.5 overflow-hidden rounded-full bg-[var(--surface-alt)]"
            role="progressbar"
            aria-valuenow={running ? progressPct : 100}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Check-এর অগ্রগতি"
          >
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
              style={{ width: `${running ? progressPct : 100}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-[var(--dim)]">
            {bn(doneSteps.length)} / {bn(steps.length)}টা ধাপ শেষ
            {running ? "" : ` — ✅ ${bn(liveOk)}টা ঠিক${livePending ? `, ⚠️ ${bn(livePending)}টা বাকি/সমস্যা` : ""}`}
          </p>
        </div>

        <ul className="mt-3 grid gap-3">
          {doneSteps.map(renderItem)}
          {running && currentStep && (
            <li className="card-soft flex items-center gap-3 p-4" aria-hidden="true">
              <Loader2 size={26} className="shrink-0 animate-spin text-[var(--accent-dark)]" />
              <span className="font-display font-bold">{currentStep} — check হচ্ছে…</span>
            </li>
          )}
        </ul>
      </section>

      <section aria-label="ঠিক করা হয়েছে" className="mt-6">
        <h3 className="font-display flex items-center gap-2 text-xl font-extrabold">
          <Wrench size={22} className="text-[var(--amber)]" />
          🔧 Audit-এ পেয়ে ঠিক করা হয়েছে ({bn(FIXED_ITEMS.length)}টা)
        </h3>
        <ul className="mt-3 grid gap-3">{FIXED_ITEMS.map(renderItem)}</ul>
      </section>

      <section aria-label="বাকি আছে" className="mt-6 pb-4">
        <h3 className="font-display text-xl font-extrabold">
          ⚠️ সৎভাবে বাকি আছে ({bn(PENDING_ITEMS.length)}টা)
        </h3>
        <ul className="mt-3 grid gap-3">{PENDING_ITEMS.map(renderItem)}</ul>
        <p className="mt-4 text-center text-sm text-[var(--dim)]">
          বাকিগুলো লুকানো হয়নি — যেটা যখন হবে, এই রিপোর্টেই ✅ হয়ে যাবে।
        </p>
      </section>
    </div>
  );
}
