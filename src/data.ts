// Ayan English Master — curriculum data
// প্রথম ৭ দিনের পূর্ণ lesson + ৬০ দিনের roadmap + বড় word bank (unlimited quiz/flashcard-এর জন্য)

export type WordType =
  | "noun"
  | "verb"
  | "adjective"
  | "adverb"
  | "phrasal"
  | "idiom"
  | "phrase"
  | "pronoun"
  | "preposition"
  | "conjunction"
  | "interjection";

export const WORD_TYPE_LABEL: Record<WordType, string> = {
  noun: "Noun (নাম)",
  verb: "Verb (কাজ)",
  adjective: "Adjective (বিশেষণ)",
  adverb: "Adverb (ক্রিয়া-বিশেষণ)",
  phrasal: "Phrasal Verb",
  idiom: "Idiom (প্রবাদ)",
  phrase: "Phrase (বাক্যাংশ)",
  pronoun: "Pronoun (সর্বনাম)",
  preposition: "Preposition (সম্পর্কসূচক)",
  conjunction: "Conjunction (সংযোজক)",
  interjection: "Interjection (আবেগসূচক)",
};

export interface Word {
  en: string;
  bn: string;
  type: WordType;
  pron: string; // বাংলা উচ্চারণ
  example: string;
  exampleBn: string;
  office?: boolean;
  /** মূল content-এ দেওয়া আসল type লেখা (যেমন "phrasal verb / collocation") */
  typeLabel?: string;
}

const w = (
  en: string,
  bn: string,
  type: WordType,
  pron: string,
  example: string,
  exampleBn: string,
  office = false,
): Word => ({ en, bn, type, pron, example, exampleBn, office });

export interface Lesson {
  day: number;
  titleBn: string;
  titleEn: string;
  goalBn: string;
  words: Word[];
  grammar: {
    title: string;
    explainBn: string;
    pattern: string;
    examples: { en: string; bn: string }[];
  };
  sentences: { en: string; bn: string }[];
  speaking: string[];
}

export const LESSONS: Lesson[] = [
  {
    day: 1,
    titleBn: "পরিচয় ও সালাম",
    titleEn: "Greetings & Introduction",
    goalBn: "আজ তুমি নিজের পরিচয় English-এ দিতে পারবে — নাম, পেশা, কোথা থেকে এসেছ।",
    words: [
      w("hello", "হ্যালো / সালাম", "phrase", "হ্যালো", "Hello, how are you?", "হ্যালো, তুমি কেমন আছো?"),
      w("name", "নাম", "noun", "নেইম", "My name is Ayan.", "আমার নাম আয়ান।"),
      w("friend", "বন্ধু", "noun", "ফ্রেন্ড", "He is my friend.", "সে আমার বন্ধু।"),
      w("teacher", "শিক্ষক", "noun", "টিচার", "She is a teacher.", "তিনি একজন শিক্ষক।"),
      w("student", "ছাত্র/ছাত্রী", "noun", "স্টুডেন্ট", "I am a student.", "আমি একজন ছাত্র।", true),
      w("happy", "খুশি", "adjective", "হ্যাপি", "I am happy today.", "আমি আজ খুশি।"),
      w("busy", "ব্যস্ত", "adjective", "বিজি", "I am busy now.", "আমি এখন ব্যস্ত।", true),
      w("meet", "দেখা করা / সাক্ষাৎ", "verb", "মিট", "Nice to meet you.", "তোমার সঙ্গে দেখা হয়ে ভালো লাগলো।"),
      w("live", "বাস করা", "verb", "লিভ", "I live in Dhaka.", "আমি ঢাকায় থাকি।"),
      w("work", "কাজ / কাজ করা", "verb", "ওয়ার্ক", "I work at a university.", "আমি একটি বিশ্ববিদ্যালয়ে কাজ করি।", true),
    ],
    grammar: {
      title: "I am / You are / He-She is",
      explainBn:
        "নিজের কথা বলতে I am, অন্যের কথা বলতে You are / He is / She is। এটাই English-এর সবচেয়ে জরুরি ভিত্তি। মনে রাখো: I → am, You/We/They → are, He/She/It → is।",
      pattern: "I am + নাম/পেশা/অবস্থা  •  He/She is + …  •  You are + …",
      examples: [
        { en: "I am Ayan.", bn: "আমি আয়ান।" },
        { en: "I am happy.", bn: "আমি খুশি।" },
        { en: "She is my sister.", bn: "সে আমার বোন।" },
        { en: "You are my friend.", bn: "তুমি আমার বন্ধু।" },
        { en: "Are you busy?", bn: "তুমি কি ব্যস্ত?" },
      ],
    },
    sentences: [
      { en: "Assalamu alaikum. How are you?", bn: "আসসালামু আলাইকুম। তুমি কেমন আছো?" },
      { en: "I am fine, thank you.", bn: "আমি ভালো আছি, ধন্যবাদ।" },
      { en: "My name is Ayan. I live in Dhaka.", bn: "আমার নাম আয়ান। আমি ঢাকায় থাকি।" },
      { en: "I work at Sonargaon University.", bn: "আমি সোনারগাঁও বিশ্ববিদ্যালয়ে কাজ করি।" },
      { en: "Nice to meet you.", bn: "তোমার সঙ্গে দেখা হয়ে ভালো লাগলো।" },
      { en: "See you tomorrow, In Sha Allah.", bn: "আগামীকাল দেখা হবে, ইন শা আল্লাহ।" },
    ],
    speaking: [
      "Hello, my name is Ayan.",
      "I live in Dhaka.",
      "I am happy to meet you.",
      "How are you today?",
    ],
  },
  {
    day: 2,
    titleBn: "পরিবার ও মানুষ",
    titleEn: "Family & People",
    goalBn: "আজ পরিবারের সবার কথা English-এ বলতে শিখবে — my, your, his, her দিয়ে।",
    words: [
      w("father", "বাবা", "noun", "ফাদার", "My father is kind.", "আমার বাবা দয়ালু।"),
      w("mother", "মা", "noun", "মাদার", "I love my mother.", "আমি আমার মাকে ভালোবাসি।"),
      w("brother", "ভাই", "noun", "ব্রাদার", "My brother is tall.", "আমার ভাই লম্বা।"),
      w("sister", "বোন", "noun", "সিস্টার", "My sister is a teacher.", "আমার বোন একজন শিক্ষক।"),
      w("family", "পরিবার", "noun", "ফ্যামিলি", "I love my family.", "আমি আমার পরিবারকে ভালোবাসি।"),
      w("kind", "দয়ালু", "adjective", "কাইন্ড", "He is a kind man.", "তিনি একজন দয়ালু মানুষ।"),
      w("young", "তরুণ / ছোট", "adjective", "ইয়াং", "She is young.", "সে তরুণী।"),
      w("love", "ভালোবাসা", "verb", "লাভ", "We love our parents.", "আমরা আমাদের বাবা-মাকে ভালোবাসি।"),
      w("help", "সাহায্য করা", "verb", "হেল্প", "Please help me.", "দয়া করে আমাকে সাহায্য করো।", true),
      w("together", "একসাথে", "adverb", "টুগেদার", "We eat together.", "আমরা একসাথে খাই।"),
    ],
    grammar: {
      title: "my / your / his / her (কার জিনিস?)",
      explainBn:
        "কারো জিনিস বোঝাতে: my = আমার, your = তোমার, his = তার (ছেলে), her = তার (মেয়ে), our = আমাদের, their = তাদের। Word-এর আগে বসে: my brother, her name।",
      pattern: "my/your/his/her/our/their + noun",
      examples: [
        { en: "This is my father.", bn: "ইনি আমার বাবা।" },
        { en: "Her name is Fatima.", bn: "তার নাম ফাতিমা।" },
        { en: "Our house is big.", bn: "আমাদের বাড়ি বড়।" },
        { en: "What is your name?", bn: "তোমার নাম কী?" },
      ],
    },
    sentences: [
      { en: "This is my family.", bn: "এটা আমার পরিবার।" },
      { en: "My father is a kind man.", bn: "আমার বাবা একজন দয়ালু মানুষ।" },
      { en: "I have one brother and two sisters.", bn: "আমার এক ভাই ও দুই বোন আছে।" },
      { en: "We live together in one house.", bn: "আমরা এক বাড়িতে একসাথে থাকি।" },
      { en: "My sister helps me every day.", bn: "আমার বোন প্রতিদিন আমাকে সাহায্য করে।" },
      { en: "Family is very important to me.", bn: "পরিবার আমার কাছে খুব গুরুত্বপূর্ণ।" },
    ],
    speaking: [
      "This is my family.",
      "I love my father and mother.",
      "My brother is my best friend.",
      "We are happy together.",
    ],
  },
  {
    day: 3,
    titleBn: "প্রতিদিনের কাজ",
    titleEn: "Daily Routine",
    goalBn: "আজ সকাল থেকে রাত পর্যন্ত তোমার দিনের কথা English-এ বলতে পারবে।",
    words: [
      w("wake up", "ঘুম থেকে ওঠা", "phrasal", "ওয়েক আপ", "I wake up at 6 am.", "আমি সকাল ৬টায় উঠি।"),
      w("eat", "খাওয়া", "verb", "ইট", "I eat rice every day.", "আমি প্রতিদিন ভাত খাই।"),
      w("drink", "পান করা", "verb", "ড্রিংক", "Drink some water.", "কিছু পানি পান করো।"),
      w("go", "যাওয়া", "verb", "গো", "I go to office at 10.", "আমি ১০টায় অফিসে যাই।", true),
      w("come", "আসা", "verb", "কাম", "Come here, please.", "দয়া করে এখানে এসো।"),
      w("sleep", "ঘুমানো", "verb", "স্লিপ", "I sleep at 11 pm.", "আমি রাত ১১টায় ঘুমাই।"),
      w("morning", "সকাল", "noun", "মর্নিং", "Good morning!", "শুভ সকাল!"),
      w("night", "রাত", "noun", "নাইট", "Good night.", "শুভ রাত্রি।"),
      w("always", "সবসময়", "adverb", "অলওয়েজ", "I always pray on time.", "আমি সবসময় সময়মতো নামাজ পড়ি।"),
      w("every day", "প্রতিদিন", "phrase", "এভরি ডে", "I learn English every day.", "আমি প্রতিদিন English শিখি।"),
    ],
    grammar: {
      title: "Present Simple — প্রতিদিনের কাজ",
      explainBn:
        "যে কাজ রোজ হয়, তার জন্য verb-এর সাধারণ রূপ: I eat, I go। কিন্তু He/She হলে verb-এর শেষে s যোগ হয়: He eats, She goes। এটা ভুল হলেই সবচেয়ে বেশি ধরা পড়ে — খেয়াল রাখো!",
      pattern: "I/You/We/They + verb  •  He/She + verb+s",
      examples: [
        { en: "I wake up early.", bn: "আমি তাড়াতাড়ি উঠি।" },
        { en: "He wakes up early.", bn: "সে তাড়াতাড়ি ওঠে।" },
        { en: "She goes to school.", bn: "সে স্কুলে যায়।" },
        { en: "They play football.", bn: "তারা ফুটবল খেলে।" },
      ],
    },
    sentences: [
      { en: "I wake up at six in the morning.", bn: "আমি সকালে ছয়টায় উঠি।" },
      { en: "I pray Fajr and read some Quran.", bn: "আমি ফজর পড়ি আর কিছু কুরআন পড়ি।" },
      { en: "I eat breakfast with my family.", bn: "আমি পরিবারের সঙ্গে নাশতা খাই।" },
      { en: "I go to the office by bus.", bn: "আমি বাসে অফিসে যাই।" },
      { en: "I come home in the evening.", bn: "আমি সন্ধ্যায় বাড়ি ফিরি।" },
      { en: "I learn English every day.", bn: "আমি প্রতিদিন English শিখি।" },
    ],
    speaking: [
      "I wake up at six in the morning.",
      "I go to the office every day.",
      "I eat dinner with my family.",
      "I sleep at eleven at night.",
    ],
  },
  {
    day: 4,
    titleBn: "সময় ও দিন",
    titleEn: "Time & Days",
    goalBn: "আজ সময় বলা, দিনের নাম আর 'কখন?' প্রশ্ন করা শিখবে।",
    words: [
      w("today", "আজ", "adverb", "টুডে", "Today is a good day.", "আজ ভালো দিন।"),
      w("tomorrow", "আগামীকাল", "adverb", "টুমরো", "See you tomorrow.", "আগামীকাল দেখা হবে।"),
      w("yesterday", "গতকাল", "adverb", "ইয়েস্টারডে", "I was busy yesterday.", "গতকাল আমি ব্যস্ত ছিলাম।"),
      w("week", "সপ্তাহ", "noun", "উইক", "There are seven days in a week.", "সপ্তাহে সাত দিন।"),
      w("early", "তাড়াতাড়ি / আগে", "adjective", "আর্লি", "I come early to office.", "আমি অফিসে আগে আসি।", true),
      w("late", "দেরি", "adjective", "লেইট", "Sorry, I am late.", "দুঃখিত, আমার দেরি হয়েছে।", true),
      w("start", "শুরু করা", "verb", "স্টার্ট", "The class starts at 9.", "ক্লাস ৯টায় শুরু হয়।", true),
      w("finish", "শেষ করা", "verb", "ফিনিশ", "I finish work at 7.", "আমি ৭টায় কাজ শেষ করি।", true),
      w("now", "এখন", "adverb", "নাউ", "I am busy now.", "আমি এখন ব্যস্ত।"),
      w("soon", "শীঘ্রই", "adverb", "সুন", "I will come soon.", "আমি শীঘ্রই আসব।"),
    ],
    grammar: {
      title: "at / on / in — সময়ের আগে কোনটা?",
      explainBn:
        "ঘড়ির সময়ের আগে at (at 9 o'clock), দিনের আগে on (on Monday), মাস/বছর/সকাল-সন্ধ্যার আগে in (in June, in the morning)। ছোট জিনিসে at, বড়তে in — এভাবে মনে রাখো।",
      pattern: "at + সময়  •  on + দিন  •  in + মাস/সকাল/সন্ধ্যা",
      examples: [
        { en: "The office starts at 11.", bn: "অফিস ১১টায় শুরু হয়।" },
        { en: "Saturday is my holiday.", bn: "শনিবার আমার ছুটি।" },
        { en: "I study in the evening.", bn: "আমি সন্ধ্যায় পড়ি।" },
        { en: "What time is it now?", bn: "এখন কয়টা বাজে?" },
      ],
    },
    sentences: [
      { en: "What time is it?", bn: "কয়টা বাজে?" },
      { en: "It is three o'clock.", bn: "তিনটা বাজে।" },
      { en: "My office starts at eleven.", bn: "আমার অফিস এগারোটায় শুরু হয়।" },
      { en: "Saturday is my weekend.", bn: "শনিবার আমার সাপ্তাহিক ছুটি।" },
      { en: "I will finish this work today.", bn: "আমি আজ এই কাজ শেষ করব।" },
      { en: "Please come on time tomorrow.", bn: "দয়া করে আগামীকাল সময়মতো এসো।" },
    ],
    speaking: [
      "What time is it now?",
      "My office starts at eleven.",
      "Today is a busy day.",
      "I will come soon.",
    ],
  },
  {
    day: 5,
    titleBn: "খাবার ও বাজার",
    titleEn: "Food & Shopping",
    goalBn: "আজ বাজারে দাম জিজ্ঞেস করা আর খাবারের কথা বলতে পারবে।",
    words: [
      w("rice", "ভাত / চাল", "noun", "রাইস", "I eat rice for lunch.", "আমি দুপুরে ভাত খাই।"),
      w("water", "পানি", "noun", "ওয়াটার", "Please give me some water.", "দয়া করে আমাকে কিছু পানি দাও।"),
      w("tea", "চা", "noun", "টি", "Would you like some tea?", "তুমি কি চা খাবে?"),
      w("buy", "কেনা", "verb", "বাই", "I want to buy a shirt.", "আমি একটা শার্ট কিনতে চাই।"),
      w("sell", "বিক্রি করা", "verb", "সেল", "They sell fresh fish.", "তারা তাজা মাছ বিক্রি করে।"),
      w("price", "দাম", "noun", "প্রাইস", "What is the price?", "দাম কত?"),
      w("cheap", "সস্তা", "adjective", "চিপ", "This shirt is cheap.", "এই শার্টটা সস্তা।"),
      w("expensive", "দামি", "adjective", "এক্সপেনসিভ", "It is too expensive.", "এটা খুব দামি।"),
      w("hungry", "ক্ষুধার্ত", "adjective", "হাংরি", "I am hungry.", "আমার ক্ষুধা পেয়েছে।"),
      w("how much", "কত (দাম)?", "phrase", "হাউ মাচ", "How much is this?", "এটার দাম কত?"),
    ],
    grammar: {
      title: "some / any আর How much / How many",
      explainBn:
        "হ্যাঁ-বোধক বাক্যে some (some water), প্রশ্ন/না-বোধকে any (any sugar?)। গোনা যায় না এমন জিনিসে How much (পানি, চাল), গোনা যায় এমন জিনিসে How many (বই, মানুষ)।",
      pattern: "some + জিনিস  •  How much + গোনা যায় না  •  How many + গোনা যায়",
      examples: [
        { en: "I need some rice.", bn: "আমার কিছু চাল লাগবে।" },
        { en: "Do you have any tea?", bn: "তোমার কাছে চা আছে?" },
        { en: "How much is the fish?", bn: "মাছের দাম কত?" },
        { en: "How many students are here?", bn: "এখানে কতজন ছাত্র আছে?" },
      ],
    },
    sentences: [
      { en: "How much is this shirt?", bn: "এই শার্টের দাম কত?" },
      { en: "It is too expensive for me.", bn: "এটা আমার জন্য খুব দামি।" },
      { en: "Please give me one kilo of rice.", bn: "দয়া করে আমাকে এক কেজি চাল দাও।" },
      { en: "I am hungry. Let's eat.", bn: "আমার ক্ষুধা পেয়েছে। চলো খাই।" },
      { en: "Would you like some tea?", bn: "তুমি কি চা খাবে?" },
      { en: "This fish is fresh and cheap.", bn: "এই মাছটা তাজা আর সস্তা।" },
    ],
    speaking: [
      "How much is this?",
      "I want to buy some rice.",
      "It is too expensive.",
      "Please give me some water.",
    ],
  },
  {
    day: 6,
    titleBn: "অফিসের English — ১",
    titleEn: "Office English 1",
    goalBn: "আজ অফিসে ভদ্রভাবে কথা বলা শিখবে — Can you…? Could you please…?",
    words: [
      w("office", "অফিস", "noun", "অফিস", "I work in an office.", "আমি অফিসে কাজ করি।", true),
      w("admission", "ভর্তি", "noun", "অ্যাডমিশন", "Admission is open now.", "ভর্তি এখন চলছে।", true),
      w("form", "ফর্ম", "noun", "ফর্ম", "Please fill up this form.", "দয়া করে এই ফর্মটা পূরণ করুন।", true),
      w("document", "কাগজপত্র / নথি", "noun", "ডকুমেন্ট", "Bring your documents.", "তোমার কাগজপত্র নিয়ে এসো।", true),
      w("certificate", "সার্টিফিকেট", "noun", "সার্টিফিকেট", "I need your SSC certificate.", "আমার তোমার SSC সার্টিফিকেট লাগবে।", true),
      w("check", "যাচাই করা", "verb", "চেক", "Please check this form.", "দয়া করে এই ফর্মটা যাচাই করুন।", true),
      w("submit", "জমা দেওয়া", "verb", "সাবমিট", "Submit the form today.", "আজ ফর্মটা জমা দাও।", true),
      w("wait", "অপেক্ষা করা", "verb", "ওয়েইট", "Please wait a moment.", "দয়া করে একটু অপেক্ষা করুন।", true),
      w("important", "গুরুত্বপূর্ণ", "adjective", "ইম্পর্ট্যান্ট", "This is very important.", "এটা খুব গুরুত্বপূর্ণ।", true),
      w("please", "দয়া করে", "phrase", "প্লিজ", "Please sit down.", "দয়া করে বসুন।", true),
    ],
    grammar: {
      title: "Can you…? / Could you please…? (ভদ্র অনুরোধ)",
      explainBn:
        "অফিসে আদেশ নয়, অনুরোধ। Can you help me? সাধারণ ভদ্র, Could you please help me? আরও ভদ্র। শেষে please যোগ করলে সবসময় ভালো শোনায়। নিজে কিছু করতে চাইলে: May I come in? (আসতে পারি?)",
      pattern: "Could you please + verb …?  •  May I + verb …?",
      examples: [
        { en: "Could you please wait here?", bn: "দয়া করে এখানে অপেক্ষা করবেন?" },
        { en: "Can you show me your certificate?", bn: "তুমি কি তোমার সার্টিফিকেট দেখাতে পারো?" },
        { en: "May I come in, sir?", bn: "স্যার, আসতে পারি?" },
        { en: "Please check your documents again.", bn: "দয়া করে তোমার কাগজপত্র আবার যাচাই করো।" },
      ],
    },
    sentences: [
      { en: "Good morning. How can I help you?", bn: "শুভ সকাল। আমি কীভাবে সাহায্য করতে পারি?" },
      { en: "Please fill up this admission form.", bn: "দয়া করে এই ভর্তি ফর্মটা পূরণ করুন।" },
      { en: "I need your SSC and HSC certificates.", bn: "আমার আপনার SSC ও HSC সার্টিফিকেট লাগবে।" },
      { en: "Please wait a moment. I will check.", bn: "দয়া করে একটু অপেক্ষা করুন। আমি যাচাই করছি।" },
      { en: "Your admission is complete. Congratulations!", bn: "আপনার ভর্তি সম্পূর্ণ। অভিনন্দন!" },
      { en: "Please come tomorrow with your documents.", bn: "দয়া করে আগামীকাল কাগজপত্র নিয়ে আসুন।" },
    ],
    speaking: [
      "How can I help you?",
      "Please fill up this form.",
      "Could you please wait a moment?",
      "Your admission is complete.",
    ],
  },
  {
    day: 7,
    titleBn: "সপ্তাহের রিভিশন ও কথা বলা",
    titleEn: "Week 1 Review & Speaking",
    goalBn: "প্রথম সপ্তাহের সবকিছু ঝালাই করে আজ নিজের সম্পর্কে ১ মিনিট কথা বলবে।",
    words: [
      w("learn", "শেখা", "verb", "লার্ন", "I learn English every day.", "আমি প্রতিদিন English শিখি।"),
      w("speak", "কথা বলা", "verb", "স্পিক", "I want to speak English well.", "আমি ভালোভাবে English বলতে চাই।"),
      w("understand", "বোঝা", "verb", "আন্ডারস্ট্যান্ড", "I understand now.", "আমি এখন বুঝেছি।"),
      w("question", "প্রশ্ন", "noun", "কোয়েশ্চন", "I have a question.", "আমার একটা প্রশ্ন আছে।", true),
      w("answer", "উত্তর", "noun", "আনসার", "This is the right answer.", "এটা সঠিক উত্তর।"),
      w("easy", "সহজ", "adjective", "ইজি", "English is easy with practice.", "অনুশীলন করলে English সহজ।"),
      w("difficult", "কঠিন", "adjective", "ডিফিকাল্ট", "It is difficult but possible.", "এটা কঠিন, কিন্তু সম্ভব।"),
      w("slowly", "ধীরে ধীরে", "adverb", "স্লোলি", "Please speak slowly.", "দয়া করে ধীরে বলুন।"),
      w("again", "আবার", "adverb", "অ্যাগেইন", "Please say it again.", "দয়া করে আবার বলুন।"),
      w("well done", "খুব ভালো করেছ!", "phrase", "ওয়েল ডান", "Well done, Ayan!", "খুব ভালো করেছ, আয়ান!"),
    ],
    grammar: {
      title: "Question words — What, Where, When, Who, Why, How",
      explainBn:
        "প্রশ্ন করার ৬টা চাবি: What (কী), Where (কোথায়), When (কখন), Who (কে), Why (কেন), How (কীভাবে/কেমন)। এগুলো জানলেই যেকোনো কথা শুরু করা যায়।",
      pattern: "What/Where/When/Who/Why/How + …?",
      examples: [
        { en: "What is your name?", bn: "তোমার নাম কী?" },
        { en: "Where do you live?", bn: "তুমি কোথায় থাকো?" },
        { en: "When does the office start?", bn: "অফিস কখন শুরু হয়?" },
        { en: "How are you today?", bn: "আজ তুমি কেমন আছো?" },
      ],
    },
    sentences: [
      { en: "I am learning English step by step.", bn: "আমি ধাপে ধাপে English শিখছি।" },
      { en: "Please speak slowly. I am a learner.", bn: "দয়া করে ধীরে বলুন। আমি শিখছি।" },
      { en: "Can you say it again, please?", bn: "দয়া করে আবার বলবেন?" },
      { en: "I understand a little, but I will improve.", bn: "আমি অল্প বুঝি, কিন্তু উন্নতি করব।" },
      { en: "Practice makes English easy.", bn: "অনুশীলন English-কে সহজ করে।" },
      { en: "I will not give up, In Sha Allah.", bn: "আমি হাল ছাড়ব না, ইন শা আল্লাহ।" },
    ],
    speaking: [
      "My name is Ayan and I live in Dhaka.",
      "I work at Sonargaon University.",
      "I am learning English every day.",
      "I want to speak English well.",
    ],
  },
];

// ---- অতিরিক্ত word bank (সব ধরনের word — unlimited practice-এর জন্য) ----
export const EXTRA_WORDS: Word[] = [
  // noun
  w("book", "বই", "noun", "বুক", "This book is very good.", "এই বইটা খুব ভালো।"),
  w("house", "বাড়ি", "noun", "হাউস", "Our house is near the river.", "আমাদের বাড়ি নদীর কাছে।"),
  w("road", "রাস্তা", "noun", "রোড", "The road is very busy.", "রাস্তাটা খুব ব্যস্ত।"),
  w("money", "টাকা", "noun", "মানি", "I need some money.", "আমার কিছু টাকা লাগবে।"),
  w("phone", "ফোন", "noun", "ফোন", "My phone is new.", "আমার ফোনটা নতুন।"),
  w("computer", "কম্পিউটার", "noun", "কম্পিউটার", "I work on a computer.", "আমি কম্পিউটারে কাজ করি।", true),
  w("meeting", "সভা / মিটিং", "noun", "মিটিং", "We have a meeting today.", "আজ আমাদের মিটিং আছে।", true),
  w("report", "প্রতিবেদন", "noun", "রিপোর্ট", "Please send the report.", "দয়া করে রিপোর্টটা পাঠাও।", true),
  w("result", "ফলাফল", "noun", "রেজাল্ট", "Your result is very good.", "তোমার ফলাফল খুব ভালো।", true),
  w("fee", "ফি / বেতন", "noun", "ফি", "The admission fee is 12,500 taka.", "ভর্তি ফি ১২,৫০০ টাকা।", true),
  w("discount", "ছাড়", "noun", "ডিসকাউন্ট", "You will get a discount.", "তুমি ছাড় পাবে।", true),
  w("scholarship", "বৃত্তি / ওয়েভার", "noun", "স্কলারশিপ", "She got a scholarship.", "সে বৃত্তি পেয়েছে।", true),
  w("department", "বিভাগ", "noun", "ডিপার্টমেন্ট", "Which department do you want?", "তুমি কোন বিভাগ চাও?", true),
  w("semester", "সেমিস্টার", "noun", "সেমিস্টার", "The new semester starts soon.", "নতুন সেমিস্টার শীঘ্রই শুরু হবে।", true),
  w("exam", "পরীক্ষা", "noun", "এক্সাম", "The exam is next week.", "পরীক্ষা আগামী সপ্তাহে।", true),
  w("library", "লাইব্রেরি", "noun", "লাইব্রেরি", "Students read in the library.", "ছাত্ররা লাইব্রেরিতে পড়ে।", true),
  // verb
  w("read", "পড়া", "verb", "রিড", "I read books at night.", "আমি রাতে বই পড়ি।"),
  w("write", "লেখা", "verb", "রাইট", "Write your name here.", "এখানে তোমার নাম লেখো।", true),
  w("listen", "শোনা", "verb", "লিসেন", "Listen to me carefully.", "মন দিয়ে আমার কথা শোনো।"),
  w("watch", "দেখা (ভিডিও/টিভি)", "verb", "ওয়াচ", "I watch videos at night.", "আমি রাতে ভিডিও দেখি।"),
  w("make", "তৈরি করা / বানানো", "verb", "মেইক", "I make cartoon videos.", "আমি কার্টুন ভিডিও বানাই।"),
  w("give", "দেওয়া", "verb", "গিভ", "Give me your form.", "আমাকে তোমার ফর্ম দাও।", true),
  w("take", "নেওয়া", "verb", "টেইক", "Take this receipt.", "এই রসিদটা নাও।", true),
  w("send", "পাঠানো", "verb", "সেন্ড", "Send me the file.", "আমাকে ফাইলটা পাঠাও।", true),
  w("receive", "পাওয়া / গ্রহণ করা", "verb", "রিসিভ", "I received your email.", "আমি তোমার ইমেইল পেয়েছি।", true),
  w("approve", "অনুমোদন করা", "verb", "অ্যাপ্রুভ", "Sir approved the discount.", "স্যার ছাড় অনুমোদন করেছেন।", true),
  w("verify", "যাচাই করা", "verb", "ভেরিফাই", "We verify every result.", "আমরা প্রতিটি ফলাফল যাচাই করি।", true),
  w("remember", "মনে রাখা", "verb", "রিমেম্বার", "Remember this rule.", "এই নিয়মটা মনে রাখো।"),
  w("forget", "ভুলে যাওয়া", "verb", "ফরগেট", "Do not forget your ID card.", "তোমার আইডি কার্ড ভুলো না।", true),
  w("try", "চেষ্টা করা", "verb", "ট্রাই", "Try again, you can do it.", "আবার চেষ্টা করো, তুমি পারবে।"),
  w("improve", "উন্নতি করা", "verb", "ইম্প্রুভ", "I improve every day.", "আমি প্রতিদিন উন্নতি করি।"),
  // adjective
  w("big", "বড়", "adjective", "বিগ", "Dhaka is a big city.", "ঢাকা বড় শহর।"),
  w("small", "ছোট", "adjective", "স্মল", "This room is small.", "এই ঘরটা ছোট।"),
  w("new", "নতুন", "adjective", "নিউ", "I have a new phone.", "আমার নতুন ফোন আছে।"),
  w("old", "পুরোনো / বয়স্ক", "adjective", "ওল্ড", "This is an old house.", "এটা পুরোনো বাড়ি।"),
  w("good", "ভালো", "adjective", "গুড", "You are a good student.", "তুমি ভালো ছাত্র।"),
  w("beautiful", "সুন্দর", "adjective", "বিউটিফুল", "Bangladesh is beautiful.", "বাংলাদেশ সুন্দর।"),
  w("strong", "শক্তিশালী", "adjective", "স্ট্রং", "He is very strong.", "সে খুব শক্তিশালী।"),
  w("ready", "প্রস্তুত", "adjective", "রেডি", "I am ready now.", "আমি এখন প্রস্তুত।", true),
  w("correct", "সঠিক", "adjective", "কারেক্ট", "Your answer is correct.", "তোমার উত্তর সঠিক।", true),
  w("wrong", "ভুল", "adjective", "রং", "This number is wrong.", "এই নম্বরটা ভুল।", true),
  // adverb
  w("very", "খুব", "adverb", "ভেরি", "Thank you very much.", "তোমাকে অনেক ধন্যবাদ।"),
  w("carefully", "যত্নে / মন দিয়ে", "adverb", "কেয়ারফুলি", "Check the form carefully.", "ফর্মটা মন দিয়ে যাচাই করো।", true),
  w("quickly", "দ্রুত", "adverb", "কুইকলি", "Please come quickly.", "দয়া করে দ্রুত এসো।"),
  w("usually", "সাধারণত", "adverb", "ইউজুয়ালি", "I usually wake up at 6.", "আমি সাধারণত ৬টায় উঠি।"),
  w("sometimes", "মাঝে মাঝে", "adverb", "সামটাইমস", "Sometimes I feel tired.", "মাঝে মাঝে আমি ক্লান্ত বোধ করি।"),
  w("never", "কখনোই না", "adverb", "নেভার", "Never give up.", "কখনো হাল ছেড়ো না।"),
  // phrasal verb
  w("give up", "হাল ছেড়ে দেওয়া", "phrasal", "গিভ আপ", "Never give up your dream.", "কখনো স্বপ্ন ছেড়ো না।"),
  w("look for", "খোঁজা", "phrasal", "লুক ফর", "I am looking for my ID card.", "আমি আমার আইডি কার্ড খুঁজছি।", true),
  w("fill up", "পূরণ করা (ফর্ম)", "phrasal", "ফিল আপ", "Fill up the form carefully.", "মন দিয়ে ফর্মটা পূরণ করো।", true),
  w("come in", "ভেতরে আসা", "phrasal", "কাম ইন", "Please come in and sit down.", "দয়া করে ভেতরে এসে বসুন।", true),
  w("sit down", "বসা", "phrasal", "সিট ডাউন", "Please sit down.", "দয়া করে বসুন।", true),
  w("stand up", "দাঁড়ানো", "phrasal", "স্ট্যান্ড আপ", "Please stand up.", "দয়া করে দাঁড়ান।"),
  w("turn on", "চালু করা", "phrasal", "টার্ন অন", "Turn on the computer.", "কম্পিউটার চালু করো।", true),
  w("turn off", "বন্ধ করা", "phrasal", "টার্ন অফ", "Turn off the light.", "লাইট বন্ধ করো।"),
  w("go on", "চালিয়ে যাওয়া", "phrasal", "গো অন", "Go on, you are doing well.", "চালিয়ে যাও, তুমি ভালো করছ।"),
  w("find out", "জেনে নেওয়া / খুঁজে বের করা", "phrasal", "ফাইন্ড আউট", "Find out the total cost.", "মোট খরচ জেনে নাও।", true),
  // idiom
  w("piece of cake", "খুব সহজ কাজ", "idiom", "পিস অফ কেক", "This quiz is a piece of cake.", "এই কুইজটা খুব সহজ।"),
  w("break the ice", "প্রথম কথা শুরু করা", "idiom", "ব্রেক দ্য আইস", "A smile breaks the ice.", "একটা হাসি কথা শুরু করে দেয়।"),
  w("once in a blue moon", "কদাচিৎ / খুব কম", "idiom", "ওয়ান্স ইন আ ব্লু মুন", "We meet once in a blue moon.", "আমাদের দেখা হয় কদাচিৎ।"),
  w("under the weather", "শরীর খারাপ লাগা", "idiom", "আন্ডার দ্য ওয়েদার", "I feel under the weather today.", "আজ আমার শরীরটা খারাপ লাগছে।"),
  w("cost an arm and a leg", "অনেক দামি", "idiom", "কস্ট অ্যান আর্ম অ্যান্ড আ লেগ", "This phone costs an arm and a leg.", "এই ফোনটার দাম অনেক বেশি।"),
  w("hit the books", "মন দিয়ে পড়তে বসা", "idiom", "হিট দ্য বুকস", "Exam is near, hit the books!", "পরীক্ষা কাছে, মন দিয়ে পড়তে বসো!"),
  // phrase
  w("thank you", "ধন্যবাদ", "phrase", "থ্যাংক ইউ", "Thank you for your help.", "তোমার সাহায্যের জন্য ধন্যবাদ।"),
  w("excuse me", "মাফ করবেন (ডাকতে)", "phrase", "এক্সকিউজ মি", "Excuse me, where is the office?", "মাফ করবেন, অফিসটা কোথায়?", true),
  w("of course", "অবশ্যই", "phrase", "অফ কোর্স", "Of course, I will help you.", "অবশ্যই, আমি তোমাকে সাহায্য করব।"),
  w("no problem", "কোনো সমস্যা নেই", "phrase", "নো প্রবলেম", "No problem, take your time.", "কোনো সমস্যা নেই, সময় নাও।", true),
  w("as soon as possible", "যত তাড়াতাড়ি সম্ভব", "phrase", "অ্যাজ সুন অ্যাজ পসিবল", "Please reply as soon as possible.", "দয়া করে যত তাড়াতাড়ি সম্ভব উত্তর দাও।", true),
  w("in my opinion", "আমার মতে", "phrase", "ইন মাই ওপিনিয়ন", "In my opinion, practice is the key.", "আমার মতে, অনুশীলনই চাবিকাঠি।"),
];

export const ALL_WORDS: Word[] = [
  ...LESSONS.flatMap((l) => l.words),
  ...EXTRA_WORDS,
];

export const wordKey = (word: Word) => word.en.toLowerCase();

// ---- ৬০ দিনের roadmap ----
export interface RoadmapDay {
  day: number;
  titleBn: string;
  titleEn: string;
  focusBn: string;
  phase: string;
}

const PHASES: { upTo: number; name: string }[] = [
  { upTo: 10, name: "ধাপ ১ · ভিত্তি (Foundation)" },
  { upTo: 20, name: "ধাপ ২ · দৈনন্দিন জীবন (Daily Life)" },
  { upTo: 30, name: "ধাপ ৩ · অফিস ও কাজ (Office English)" },
  { upTo: 40, name: "ধাপ ৪ · Grammar গভীরে (Grammar Deep)" },
  { upTo: 50, name: "ধাপ ৫ · শোনা ও বলা (Listening & Speaking)" },
  { upTo: 60, name: "ধাপ ৬ · সাবলীলতা (Fluency)" },
];

const ROADMAP_RAW: [string, string, string][] = [
  ["পরিচয় ও সালাম", "Greetings & Introduction", "I am / You are, নিজের পরিচয়"],
  ["পরিবার ও মানুষ", "Family & People", "my/your/his/her, পরিবারের কথা"],
  ["প্রতিদিনের কাজ", "Daily Routine", "Present simple, রোজকার কাজ"],
  ["সময় ও দিন", "Time & Days", "at/on/in, সময় বলা"],
  ["খাবার ও বাজার", "Food & Shopping", "some/any, দাম জিজ্ঞেস করা"],
  ["অফিসের English — ১", "Office English 1", "Can/Could you please, ভদ্র অনুরোধ"],
  ["সপ্তাহের রিভিশন ও কথা বলা", "Week 1 Review", "Question words, ১ মিনিট বলা"],
  ["সংখ্যা, তারিখ ও টাকা", "Numbers & Money", "সংখ্যা, তারিখ, টাকার হিসাব"],
  ["বাড়ি ও আশপাশ", "Home & Places", "there is/are, জায়গার বর্ণনা"],
  ["ধাপ ১ পরীক্ষা", "Phase 1 Test", "প্রথম ৯ দিনের বড় quiz + speaking"],
  ["যাতায়াত ও রাস্তা", "Travel & Directions", "রাস্তা জিজ্ঞেস করা, বাস/রিকশা"],
  ["শরীর ও স্বাস্থ্য", "Body & Health", "ডাক্তারের কাছে কথা বলা"],
  ["আবহাওয়া ও ঋতু", "Weather & Seasons", "আবহাওয়ার কথা, ছোট আলাপ"],
  ["পছন্দ-অপছন্দ", "Likes & Dislikes", "I like / I don't like"],
  ["অতীতের কথা — ১", "Past Tense 1", "was/were, গতকালের গল্প"],
  ["অতীতের কথা — ২", "Past Tense 2", "verb-এর past রূপ (went, saw)"],
  ["ভবিষ্যতের পরিকল্পনা", "Future Plans", "will / going to"],
  ["ফোনে কথা বলা", "Phone English", "ফোন ধরা, message রাখা"],
  ["কেনাকাটা গভীরে", "Shopping Deep", "দরদাম, size, রঙ"],
  ["ধাপ ২ পরীক্ষা", "Phase 2 Test", "দৈনন্দিন English-এর বড় quiz"],
  ["ভর্তি অফিসের কথা", "Admission Office", "ছাত্র-অভিভাবকের সঙ্গে কথা"],
  ["Email লেখা", "Writing Emails", "ভদ্র email-এর কাঠামো"],
  ["Meeting-এর English", "Meeting English", "মতামত দেওয়া, একমত/দ্বিমত"],
  ["Report ও হিসাব", "Reports & Numbers", "সংখ্যা উপস্থাপন, তুলনা"],
  ["সমস্যা ও সমাধান", "Problems & Solutions", "অভিযোগ শোনা, সমাধান বলা"],
  ["Interview-এর প্রস্তুতি", "Job Interview", "নিজেকে উপস্থাপন করা"],
  ["Present Perfect", "Present Perfect", "have done / has gone"],
  ["শর্তের বাক্য (If)", "Conditionals", "If it rains, I will stay"],
  ["Passive Voice", "Passive Voice", "The form was submitted"],
  ["ধাপ ৩ পরীক্ষা", "Phase 3 Test", "অফিস English-এর বড় quiz"],
  ["Article: a/an/the", "Articles", "কোথায় the, কোথায় a"],
  ["Preposition গভীরে", "Prepositions Deep", "in/on/at/by/for-এর সব ব্যবহার"],
  ["তুলনা করা", "Comparatives", "bigger, more important, the best"],
  ["Modal Verb", "Modals", "must, should, might, have to"],
  ["Reported Speech", "Reported Speech", "He said that…"],
  ["Relative Clause", "Relative Clauses", "the man who…, the book which…"],
  ["Phrasal Verb — ৫০টা", "50 Phrasal Verbs", "রোজকার phrasal verb"],
  ["Idiom ও প্রবাদ", "Idioms", "কথায় প্রাণ আনা"],
  ["লেখা: Paragraph", "Writing Paragraphs", "ছোট অনুচ্ছেদ লেখা"],
  ["ধাপ ৪ পরীক্ষা", "Phase 4 Test", "Grammar-এর বড় quiz"],
  ["শোনা: ধীর সংলাপ", "Listening 1", "ধীরে বলা কথা বোঝা"],
  ["শোনা: আসল গতি", "Listening 2", "স্বাভাবিক গতির English"],
  ["উচ্চারণ ঠিক করা", "Pronunciation", "কঠিন শব্দের সঠিক উচ্চারণ"],
  ["গল্প বলা", "Storytelling", "ছোট গল্প English-এ বলা"],
  ["মতামত ও যুক্তি", "Opinions", "I think…, because…"],
  ["Video বানানোর English", "Creator English", "caption, hook, description"],
  ["English-এ video script", "Script Writing", "ছোট script লেখা"],
  ["বিদেশির সঙ্গে আলাপ", "Small Talk", "অপরিচিতের সঙ্গে কথা"],
  ["ভুল ধরা ও ঠিক করা", "Fix Your Mistakes", "নিজের ভুল নিজে ধরা"],
  ["ধাপ ৫ পরীক্ষা", "Phase 5 Test", "শোনা-বলার বড় পরীক্ষা"],
  ["দ্রুত কথা বলা", "Speaking Fast", "না থেমে ২ মিনিট বলা"],
  ["কঠিন প্রশ্নের উত্তর", "Tough Questions", "হঠাৎ প্রশ্ন সামলানো"],
  ["Presentation দেওয়া", "Presentation", "সবার সামনে বলা"],
  ["আলোচনা ও বিতর্ক", "Discussion", "ভদ্রভাবে দ্বিমত করা"],
  ["লেখা: আনুষ্ঠানিক চিঠি", "Formal Letters", "আবেদনপত্র লেখা"],
  ["শব্দভাণ্ডার ১০০০", "1000 Words", "সবচেয়ে দরকারি ১০০০ শব্দ ঝালাই"],
  ["আসল জীবনের অনুশীলন", "Real Life Practice", "সারাদিন English-এ ভাবা"],
  ["Mock Test — ১", "Mock Test 1", "পূর্ণাঙ্গ পরীক্ষা: শোনা+পড়া+লেখা"],
  ["Mock Test — ২ ও speaking", "Mock Test 2", "speaking পরীক্ষা ও feedback"],
  ["স্নাতক দিন", "Graduation Day", "৬০ দিন শেষ — নিজের অগ্রগতি দেখা ও পরের লক্ষ্য"],
];

export const ROADMAP: RoadmapDay[] = ROADMAP_RAW.map(([titleBn, titleEn, focusBn], i) => {
  const day = i + 1;
  const phase = PHASES.find((p) => day <= p.upTo)?.name ?? "";
  return { day, titleBn, titleEn, focusBn, phase };
});

export const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1pZk_85md-wY4PEi-jPSMa5lyrcBxtM6J-RLGPe4OJ6w/edit";

export const ENCOURAGEMENTS = [
  "কোনো সমস্যা নেই! ভুল থেকেই শেখা হয়।",
  "আরেকটু হলেই হতো — চেষ্টাটাই আসল!",
  "ভালো চেষ্টা! এই word-টা আবার practice হবে।",
  "হাল ছেড়ো না, তুমি ঠিক পথেই আছো।",
];

export const PRAISES = [
  "মাশা আল্লাহ! একদম ঠিক!",
  "খুব ভালো! এগিয়ে যাও!",
  "দারুণ! তুমি পারছো!",
  "সঠিক উত্তর! Well done!",
];
