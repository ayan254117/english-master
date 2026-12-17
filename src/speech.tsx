import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, Square, Volume2 } from "lucide-react";

// TTS + speaking practice — ENGLISH MASTER-এর সব screen এখান থেকে ব্যবহার করে।

export type Accent = "en-US" | "en-GB";

// Voice তালিকা অনেক browser-এ দেরিতে আসে — onvoiceschanged-এ cache refresh হয়,
// যাতে প্রথমবার ভুল/default voice-এ না পড়ে।
let voiceCache: SpeechSynthesisVoice[] = [];
function refreshVoices() {
  try {
    voiceCache = window.speechSynthesis?.getVoices() ?? [];
  } catch {
    voiceCache = [];
  }
}
if (typeof window !== "undefined" && window.speechSynthesis) {
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = refreshVoices;
}

export function speak(text: string, accent: Accent = "en-US", rate = 0.88) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = accent;
    u.rate = rate;
    if (voiceCache.length === 0) refreshVoices();
    const voices = voiceCache.length > 0 ? voiceCache : synth.getVoices();
    const exact = voices.filter((v) => v.lang.replace("_", "-").startsWith(accent));
    const en =
      exact.find((v) => v.name.includes("Female")) ??
      exact[0] ??
      voices.find((v) => v.lang.startsWith("en"));
    if (en) u.voice = en;
    synth.speak(u);
  } catch {
    /* TTS না থাকলে চুপচাপ */
  }
}

/** চলমান TTS থামায় */
export function stopSpeaking() {
  try {
    window.speechSynthesis?.cancel();
  } catch {
    /* কিছু করার নেই */
  }
}

/** TTS চললে থামানোর বোতাম — শোনার বোতামের পাশে বসে */
export function StopSpeakBtn() {
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => {
    const timer = window.setInterval(() => {
      try {
        setSpeaking(Boolean(window.speechSynthesis?.speaking));
      } catch {
        setSpeaking(false);
      }
    }, 400);
    return () => window.clearInterval(timer);
  }, []);
  if (!speaking) return null;
  return (
    <button
      type="button"
      aria-label="শোনা থামাও"
      onClick={(e) => {
        e.stopPropagation();
        stopSpeaking();
        setSpeaking(false);
      }}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--coral)] text-white shadow-[0_3px_0_rgba(0,0,0,0.18)] transition active:translate-y-0.5"
    >
      <Square size={18} />
    </button>
  );
}

export function SpeakBtn({ text, label, accent, rate }: { text: string; label?: string; accent?: Accent; rate?: number }) {
  return (
    <>
    <button
      type="button"
      aria-label={label ?? `উচ্চারণ শোনো: ${text}`}
      onClick={(e) => {
        e.stopPropagation();
        speak(text, accent, rate);
      }}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--sky)] text-white shadow-[0_3px_0_rgba(0,0,0,0.18)] transition active:translate-y-0.5"
    >
      <Volume2 size={20} />
    </button>
    <StopSpeakBtn />
    </>
  );
}


// ---------- Speaking ----------
interface SpeechRec {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

/** Mic error অনুযায়ী আলাদা বাংলা বার্তা — অনুমতি, শব্দ না পাওয়া, network আলাদা */
export function micErrorMessage(error: string | undefined): string {
  switch (error) {
    case "not-allowed":
    case "service-not-allowed":
      return "Mic-এর অনুমতি দেওয়া হয়নি — browser-এর site settings থেকে microphone Allow করো, তারপর আবার চেষ্টা করো।";
    case "no-speech":
      return "কোনো শব্দ শুনতে পাইনি — mic-এর কাছে এসে একটু জোরে বলো।";
    case "audio-capture":
      return "Mic পাওয়া যাচ্ছে না — অন্য app mic ব্যবহার করছে কি না দেখো।";
    case "network":
      return "Network সমস্যায় voice recognition হলো না — internet ঠিক আছে কি না দেখে আবার চেষ্টা করো।";
    case "aborted":
      return "শোনা বন্ধ হয়ে গেছে — আবার mic চেপে বলো।";
    default:
      return "শুনতে পাইনি — আবার চেষ্টা করো, অথবা লিখে উত্তর দাও (fallback)।";
  }
}

/**
 * বাক্য মিলের শতাংশ — word order-ও হিসাব হয় (LCS): একই শব্দ উল্টাপাল্টা
 * ক্রমে বললে পুরো নম্বর পাওয়া যাবে না।
 */
export function similarity(a: string, b: string): number {
  const norm = (s: string) =>
    s.toLowerCase().replace(/[^a-z\s]/g, "").split(/\s+/).filter(Boolean);
  const wa = norm(a);
  const wb = norm(b);
  if (wa.length === 0) return 0;
  if (wb.length === 0) return 0;
  // Longest common subsequence (ক্রম মিলিয়ে)
  const dp: number[] = Array(wb.length + 1).fill(0);
  for (const x of wa) {
    let prev = 0;
    for (let j = 0; j < wb.length; j++) {
      const tmp = dp[j + 1] as number;
      dp[j + 1] = x === wb[j] ? prev + 1 : Math.max(dp[j + 1] as number, dp[j] as number);
      prev = tmp;
    }
  }
  const lcs = dp[wb.length] as number;
  return Math.round((lcs / wa.length) * 100);
}

export function SpeakingPractice({
  sentences,
  compact = false,
  onReward,
  accent = "en-US",
  rate = 0.88,
}: {
  sentences: string[];
  compact?: boolean;
  onReward?: (xp: number) => void;
  accent?: Accent;
  rate?: number;
}) {
  const [idx, setIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const [error, setError] = useState("");
  const rewarded = useRef<Set<number>>(new Set());

  const sentence = sentences[idx % sentences.length] as string;
  const RecCtor =
    typeof window !== "undefined"
      ? ((window as unknown as Record<string, unknown>)["SpeechRecognition"] ??
        (window as unknown as Record<string, unknown>)["webkitSpeechRecognition"])
      : undefined;
  const micSupported = typeof RecCtor === "function";

  const listen = () => {
    if (!micSupported) return;
    setError("");
    setHeard(null);
    setScore(null);
    const rec = new (RecCtor as new () => SpeechRec)();
    rec.lang = accent;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      const transcript = e.results[0]?.[0]?.transcript ?? "";
      setHeard(transcript);
      const sc = similarity(sentence, transcript);
      setScore(sc);
      if (sc >= 60 && !rewarded.current.has(idx)) {
        rewarded.current.add(idx);
        onReward?.(5);
      }
    };
    rec.onerror = (e) => {
      setListening(false);
      setError(micErrorMessage(e?.error));
    };
    rec.onend = () => setListening(false);
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
      setError("Mic চালু হয়নি — আবার চেষ্টা করো।");
    }
  };

  const nextSentence = () => {
    setIdx(idx + 1);
    setHeard(null);
    setScore(null);
    setError("");
  };

  return (
    <div className={compact ? "" : "mx-auto max-w-md px-4 pt-4"}>
      {!compact && (
        <>
          <h2 className="font-display text-2xl font-extrabold">বলার practice</h2>
          <p className="mt-1 text-[var(--dim)]">
            আগে শোনো, তারপর mic চেপে নিজে বলো। ভুল হলেও সমস্যা নেই!
          </p>
        </>
      )}
      <div className="card-soft pop-in mt-4 p-6 text-center" key={idx}>
        <p className="text-sm font-semibold text-[var(--dim)]">
          বাক্য {(idx % sentences.length) + 1} / {sentences.length}
        </p>
        <p className="font-display mt-3 text-3xl font-extrabold leading-snug">{sentence}</p>
        <div className="mt-5 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => speak(sentence, accent, rate)}
            className="btn-chunky flex items-center gap-2 bg-[var(--sky)] px-5 py-3.5 text-lg text-white"
          >
            <Volume2 size={22} /> শোনো
          </button>
          {micSupported ? (
            <button
              type="button"
              onClick={listen}
              disabled={listening}
              aria-label="Mic চেপে বলো"
              className={`btn-chunky flex items-center gap-2 px-5 py-3.5 text-lg text-white ${
                listening ? "bg-[var(--coral)]" : "bg-[var(--accent)]"
              }`}
            >
              <Mic size={22} /> {listening ? "শুনছি… বলো!" : "বলো"}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (!rewarded.current.has(idx)) {
                  rewarded.current.add(idx);
                  onReward?.(3);
                }
                setScore(100);
                setHeard("(mic check ছাড়া নিজে বলেছ)");
              }}
              className="btn-chunky flex items-center gap-2 bg-[var(--accent)] px-5 py-3.5 text-lg text-[var(--on-accent)]"
            >
              <MicOff size={22} /> বলেছি
            </button>
          )}
        </div>
        {!micSupported && (
          <p className="mt-3 text-sm text-[var(--dim)]">
            এই browser-এ mic check নেই — জোরে জোরে বলে "বলেছি" চাপো, তাতেই practice হবে।
          </p>
        )}
        {error && (
          <p role="alert" className="mt-4 rounded-2xl bg-orange-50 p-3 font-medium text-orange-800 dark:bg-orange-950 dark:text-orange-200">
            {error}
          </p>
        )}
        {heard !== null && score !== null && (
          <div role="status" className="pop-in mt-5 rounded-2xl bg-[var(--surface-alt)] p-4">
            <p className="text-[var(--dim)]">তুমি বললে:</p>
            <p className="font-display text-xl font-bold">“{heard}”</p>
            <p className="font-display mt-2 text-2xl font-extrabold text-[var(--accent-dark)]">
              {score}% মিলেছে
            </p>
            <p className="mt-1 font-medium">
              {score >= 90
                ? "মাশা আল্লাহ, প্রায় নিখুঁত!"
                : score >= 60
                  ? "খুব ভালো! আরেকবার বললে আরও পরিষ্কার হবে।"
                  : "ভালো চেষ্টা! আগে শুনে নাও, তারপর ধীরে ধীরে বলো।"}
            </p>
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={nextSentence}
        className="btn-chunky mt-5 w-full bg-[var(--surface)] px-6 py-4 text-lg ring-2 ring-[var(--border)]"
      >
        পরের বাক্য
      </button>
    </div>
  );
}


export function AccentSpeedPicker({
  accent,
  setAccent,
  rate,
  setRate,
}: {
  accent: Accent;
  setAccent: (a: Accent) => void;
  rate: number;
  setRate: (r: number) => void;
}) {
  const btn = (active: boolean) =>
    `font-display rounded-full px-4 py-2 font-bold ring-2 transition ${
      active
        ? "bg-[var(--accent)] text-[var(--on-accent)] ring-[var(--accent)]"
        : "bg-[var(--surface)] ring-[var(--border)]"
    }`;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex gap-2" role="group" aria-label="Accent বেছে নাও">
        <button type="button" aria-pressed={accent === "en-US"} onClick={() => setAccent("en-US")} className={btn(accent === "en-US")}>
          American
        </button>
        <button type="button" aria-pressed={accent === "en-GB"} onClick={() => setAccent("en-GB")} className={btn(accent === "en-GB")}>
          British
        </button>
      </div>
      <div className="flex gap-2" role="group" aria-label="শোনার গতি বেছে নাও">
        {[0.5, 0.75, 1.0].map((r) => (
          <button
            key={r}
            type="button"
            aria-label={`গতি ${r}x`}
            aria-pressed={rate === r}
            onClick={() => setRate(r)}
            className={btn(rate === r)}
          >
            {r}x
          </button>
        ))}
      </div>
    </div>
  );
}
