// ENGLISH MASTER — 6 chapter, 30 level-এর adventure world। সব level-এর পূর্ণ lesson ready।
// Level 1–5-এর content এই file-এ, Level 6–30-এর content contentLevels.ts-এ
// (~/workspace/english-master/content/ch2–ch6.json থেকে হুবহু integrate করা)।
// একই database Google Sheet-এও আছে; app সরাসরি sheet পড়ে না, bundled copy থেকে চলে।

import { ALL_WORDS, LESSONS, wordKey, type Word, type WordType } from "./data";
import { RAW_LEVELS_6_30, type RawLevel, type RawMCQ } from "./contentLevels";
import { shuffle } from "./quiz";
import { CHAPTERS, LEVELS, chapterOf, levelMeta } from "./levelMeta";
export { CHAPTERS, LEVELS, chapterOf, levelMeta };
export type { Chapter, LevelMeta } from "./levelMeta";

// ---------- প্রশ্নের ধরন ----------
export interface MCQ {
  q: string;
  options: string[];
  answer: string;
  explainBn?: string;
}

export interface ListeningItem {
  text: string;
  q: string;
  options: string[];
  answer: string;
  /** প্রশ্নটার স্থির পরিচয় — পরের exam-এ একই প্রশ্ন এড়াতে (exam bank থেকে এলে মূল প্রশ্ন) */
  sourceKey?: string;
}

export interface ReadingPassage {
  title: string;
  passage: string;
  questions: MCQ[];
}

export interface WritingTask {
  promptBn: string;
  hint: string;
  /** প্রতিটা group থেকে যেকোনো একটা থাকলেই ওই অংশের নম্বর */
  keywordGroups: string[][];
  minWords: number;
  model: string;
  /** model answer থেকে নেওয়া মূল শব্দ — থাকলে overlap দিয়ে নম্বর হয় */
  modelKeywords?: string[];
}

export interface LevelContent {
  objectivesBn: string[];
  teacherBn: string[];
  alphabet?: boolean;
  vocab: Word[];
  grammar: {
    title: string;
    explainBn: string;
    pattern: string;
    examples: { en: string; bn: string }[];
  };
  listening: ListeningItem[];
  speaking: string[];
  reading: ReadingPassage[];
  writing: WritingTask[];
  grammarPool: MCQ[];
  /** Level 6–30: lesson quiz (৬টা) */
  quizPool?: MCQ[];
  /** Level 6–30: revision পয়েন্ট */
  revisionBn?: string[];
  /** Level 6–30: speaking task + model + phrases */
  speakingTask?: { task: string; model: string; phrases: string[] };
  /** Level 6–30: listening script (পুরোটা শোনার জন্য) */
  listeningScript?: string;
  /** Level 6–30: Final Exam-এর প্রশ্নভাণ্ডার */
  examBank?: RawLevel["examBank"];
}

const w = (
  en: string,
  bn: string,
  type: Word["type"],
  pron: string,
  example: string,
  exampleBn: string,
): Word => ({ en, bn, type, pron, example, exampleBn });

const mcq = (q: string, answer: string, wrong: string[], explainBn?: string): MCQ => ({
  q,
  answer,
  options: [answer, ...wrong],
  explainBn,
});

const li = (text: string, q: string, answer: string, wrong: string[]): ListeningItem => ({
  text,
  q,
  answer,
  options: [answer, ...wrong],
});

const lessonWords = (day: number): Word[] =>
  (LESSONS.find((l) => l.day === day)?.words ?? []) as Word[];

// ---------- Chapter 1 · Level 1: Alphabet World ----------
const LEVEL1: LevelContent = {
  objectivesBn: [
    "A থেকে Z পর্যন্ত ২৬টা বর্ণ চিনবে ও উচ্চারণ করতে পারবে",
    "৫টা vowel (A, E, I, O, U) আলাদা করে চিনবে",
    "a / an কোথায় বসে বুঝবে",
    "প্রথম ১০টা English word অর্থসহ শিখবে",
  ],
  teacherBn: [
    "আসসালামু আলাইকুম আয়ান! English শেখার যাত্রা শুরু হয় বর্ণমালা দিয়ে। মোট ২৬টা বর্ণ — বড় হাতের (Capital: A, B, C) আর ছোট হাতের (Small: a, b, c)। বাক্যের শুরুতে আর নামের প্রথম অক্ষরে Capital বসে: Ayan, Dhaka।",
    "২৬টার মধ্যে ৫টা হলো vowel: A, E, I, O, U। বাকি ২১টা consonant। এই ৫টা মনে রাখলেই a/an-এর নিয়ম সহজ: vowel-এর শব্দ দিয়ে শুরু হলে an (an apple, an egg), না হলে a (a ball, a cat)।",
    "নিচের প্রতিটা বর্ণে tap করে উচ্চারণ শোনো, তারপর নিজে জোরে বলো। জোরে বলাটাই আসল practice!",
  ],
  alphabet: true,
  vocab: [
    w("apple", "আপেল", "noun", "অ্যাপল", "I eat an apple every day.", "আমি প্রতিদিন একটা আপেল খাই।"),
    w("ball", "বল", "noun", "বল", "The ball is red.", "বলটা লাল।"),
    w("cat", "বিড়াল", "noun", "ক্যাট", "My cat is small.", "আমার বিড়ালটা ছোট।"),
    w("dog", "কুকুর", "noun", "ডগ", "The dog is friendly.", "কুকুরটা বন্ধুসুলভ।"),
    w("egg", "ডিম", "noun", "এগ", "I eat an egg in the morning.", "আমি সকালে একটা ডিম খাই।"),
    w("fish", "মাছ", "noun", "ফিশ", "This fish is fresh.", "এই মাছটা তাজা।"),
    w("house", "বাড়ি", "noun", "হাউস", "Our house is big.", "আমাদের বাড়ি বড়।"),
    w("book", "বই", "noun", "বুক", "This is my book.", "এটা আমার বই।"),
    w("sun", "সূর্য", "noun", "সান", "The sun is hot today.", "আজ সূর্য গরম।"),
    w("water", "পানি", "noun", "ওয়াটার", "Please give me some water.", "দয়া করে আমাকে কিছু পানি দাও।"),
  ],
  grammar: {
    title: "a / an — কোনটা বসবে?",
    explainBn:
      "একটা জিনিস বোঝাতে word-এর আগে a বা an বসে। Word-টা vowel-এর শব্দ (a, e, i, o, u) দিয়ে শুরু হলে an, না হলে a। যেমন: an apple, an egg, an umbrella — কিন্তু a ball, a cat, a house। মনে রাখো: শব্দটা শুনে ঠিক করো, বানান দেখে নয়।",
    pattern: "an + vowel-শব্দ (an apple)  •  a + অন্য শব্দ (a ball)",
    examples: [
      { en: "This is an apple.", bn: "এটা একটা আপেল।" },
      { en: "I have a book.", bn: "আমার একটা বই আছে।" },
      { en: "She eats an egg.", bn: "সে একটা ডিম খায়।" },
      { en: "It is a big house.", bn: "এটা একটা বড় বাড়ি।" },
    ],
  },
  listening: [
    li("This is an apple.", "কোন ফলের কথা বলা হলো?", "Apple (আপেল)", ["Ball (বল)", "Egg (ডিম)", "Fish (মাছ)"]),
    li("My cat is small.", "বিড়ালটা কেমন?", "Small (ছোট)", ["Big (বড়)", "Red (লাল)", "Hot (গরম)"]),
    li("The sun is hot today.", "আজ কী গরম?", "The sun (সূর্য)", ["The water (পানি)", "The house (বাড়ি)", "The book (বই)"]),
    li("I have a red ball.", "বলটার রঙ কী?", "Red (লাল)", ["Green (সবুজ)", "Blue (নীল)", "Black (কালো)"]),
    li("Please give me some water.", "কী চাওয়া হলো?", "Water (পানি)", ["Tea (চা)", "Rice (ভাত)", "A book (বই)"]),
    li("Our house is big.", "বাড়িটা কেমন?", "Big (বড়)", ["Small (ছোট)", "New (নতুন)", "Old (পুরোনো)"]),
    li("She eats an egg in the morning.", "সে সকালে কী খায়?", "An egg (ডিম)", ["An apple (আপেল)", "Fish (মাছ)", "Rice (ভাত)"]),
    li("This book is very good.", "বইটা কেমন?", "Very good (খুব ভালো)", ["Very bad (খুব খারাপ)", "Very small (খুব ছোট)", "Very old (খুব পুরোনো)"]),
  ],
  speaking: [
    "A, B, C, D, E, F, G.",
    "This is an apple.",
    "I have a book.",
    "My house is big.",
    "The sun is hot today.",
    "Please give me some water.",
  ],
  reading: [
    {
      title: "My Cat",
      passage:
        "I have a cat. My cat is small and white. Her name is Mimi. Mimi likes fish and milk. She sleeps in my house. I love my cat very much.",
      questions: [
        mcq("What does the writer have?", "A cat", ["A dog", "A ball", "A book"]),
        mcq("What colour is Mimi?", "White", ["Black", "Red", "Brown"]),
        mcq("What is the cat's name?", "Mimi", ["Rimi", "Tuni", "Pipi"]),
        mcq("What does Mimi like?", "Fish and milk", ["Rice and tea", "Apple and egg", "Water and bread"]),
        mcq("Where does Mimi sleep?", "In the house", ["In the garden", "On the road", "In the school"]),
      ],
    },
    {
      title: "A Good Morning",
      passage:
        "The sun is up. It is a good morning. Ayan eats an egg and drinks some water. He takes his book and goes to the office. He is happy today.",
      questions: [
        mcq("What time of day is it?", "Morning", ["Night", "Evening", "Noon"]),
        mcq("What does Ayan eat?", "An egg", ["An apple", "Fish", "Rice"]),
        mcq("What does he drink?", "Some water", ["Tea", "Milk", "Juice"]),
        mcq("Where does he go?", "To the office", ["To school", "To the market", "To the river"]),
        mcq("How does Ayan feel today?", "Happy", ["Sad", "Tired", "Angry"]),
      ],
    },
  ],
  writing: [
    {
      promptBn: "তোমার নাম দিয়ে একটা বাক্য লেখো। (My name is …)",
      hint: "My name is Ayan.",
      keywordGroups: [["my name is"]],
      minWords: 4,
      model: "My name is Ayan.",
    },
    {
      promptBn: "একটা আপেল নিয়ে বাক্য লেখো — an ব্যবহার করো।",
      hint: "This is an apple. / I eat an apple.",
      keywordGroups: [["an apple"], ["apple"]],
      minWords: 4,
      model: "This is an apple.",
    },
    {
      promptBn: "তোমার বাড়ি নিয়ে বাক্য লেখো। (house, big/small)",
      hint: "Our house is big.",
      keywordGroups: [["house"], ["big", "small", "good", "beautiful"]],
      minWords: 4,
      model: "Our house is big.",
    },
    {
      promptBn: "বই নিয়ে বাক্য লেখো — a ব্যবহার করো।",
      hint: "I have a book.",
      keywordGroups: [["a book"], ["book"]],
      minWords: 4,
      model: "I have a book.",
    },
    {
      promptBn: "সূর্য নিয়ে বাক্য লেখো। (sun, hot)",
      hint: "The sun is hot today.",
      keywordGroups: [["sun"], ["hot", "up", "bright"]],
      minWords: 4,
      model: "The sun is hot today.",
    },
    {
      promptBn: "পানি চেয়ে ভদ্রভাবে বাক্য লেখো। (please, water)",
      hint: "Please give me some water.",
      keywordGroups: [["please"], ["water"]],
      minWords: 5,
      model: "Please give me some water.",
    },
  ],
  grammarPool: [
    mcq("___ apple", "an", ["a", "the a", "—"], "Apple vowel-শব্দ দিয়ে শুরু, তাই an।"),
    mcq("___ ball", "a", ["an", "ans", "—"]),
    mcq("___ egg", "an", ["a", "the an", "—"]),
    mcq("___ house", "a", ["an", "a the", "—"]),
    mcq("কোনটা vowel?", "E", ["B", "C", "D"]),
    mcq("কোনটা vowel নয়?", "M", ["A", "I", "U"]),
    mcq("নামের প্রথম অক্ষর কেমন হয়?", "Capital (বড় হাতের)", ["Small (ছোট হাতের)", "যেকোনো", "সংখ্যা"]),
    mcq("___ umbrella", "an", ["a", "—", "the a"], "Umbrella 'আ' শব্দে শুরু — an।"),
    mcq("___ cat", "a", ["an", "—", "ans"]),
    mcq("English-এ মোট বর্ণ কয়টা?", "26", ["24", "28", "30"]),
    mcq("Vowel মোট কয়টা?", "5", ["4", "6", "21"]),
    mcq("___ orange", "an", ["a", "—", "a the"]),
  ],
};

// ---------- Chapter 1 · Level 2: Word Garden ----------
const LEVEL2: LevelContent = {
  objectivesBn: [
    "Noun, verb, adjective — তিন ধরনের word চিনবে",
    "পরিবারের সবার English নাম বলতে পারবে",
    "my / your / his / her দিয়ে কার জিনিস বোঝাবে",
    "Word জোড়া দিয়ে ছোট বাক্য বানাবে",
  ],
  teacherBn: [
    "শব্দের বাগানে স্বাগতম! প্রতিটা word-এর একটা ধরন আছে। নাম বোঝালে noun (father, book), কাজ বোঝালে verb (love, help), আর কেমন বোঝালে adjective (kind, young)। এই তিনটা চিনলেই বাক্য বানানো সহজ হয়ে যাবে।",
    "কার জিনিস বোঝাতে word-এর আগে বসে: my (আমার), your (তোমার), his (তার — ছেলে), her (তার — মেয়ে), our (আমাদের)। যেমন: my father, her name, our house।",
  ],
  vocab: lessonWords(2),
  grammar: {
    title: "my / your / his / her (কার জিনিস?)",
    explainBn:
      "কারো জিনিস বা সম্পর্ক বোঝাতে noun-এর আগে এই word-গুলো বসে: my = আমার, your = তোমার, his = তার (ছেলে), her = তার (মেয়ে), our = আমাদের, their = তাদের। খেয়াল রাখো: his/her-এর পরে সবসময় একটা noun থাকে — his brother, her sister।",
    pattern: "my / your / his / her / our / their + noun",
    examples: [
      { en: "This is my father.", bn: "ইনি আমার বাবা।" },
      { en: "Her name is Fatima.", bn: "তার নাম ফাতিমা।" },
      { en: "Our house is big.", bn: "আমাদের বাড়ি বড়।" },
      { en: "What is your name?", bn: "তোমার নাম কী?" },
    ],
  },
  listening: [
    li("This is my father.", "কার কথা বলা হলো?", "Father (বাবা)", ["Brother (ভাই)", "Teacher (শিক্ষক)", "Friend (বন্ধু)"]),
    li("My sister is a teacher.", "বোন কী করেন?", "She is a teacher", ["She is a student", "She is a doctor", "She is at home"]),
    li("We love our parents.", "তারা কাদের ভালোবাসে?", "Their parents", ["Their friends", "Their teachers", "Their neighbours"]),
    li("Please help me.", "কী করতে বলা হলো?", "Help (সাহায্য)", ["Wait (অপেক্ষা)", "Come (আসা)", "Sit (বসা)"]),
    li("Her name is Fatima.", "তার নাম কী?", "Fatima", ["Ayesha", "Mariam", "Khadija"]),
    li("My brother is tall.", "ভাই কেমন?", "Tall (লম্বা)", ["Young (তরুণ)", "Kind (দয়ালু)", "Busy (ব্যস্ত)"]),
    li("We eat together every day.", "তারা কীভাবে খায়?", "Together (একসাথে)", ["Alone (একা)", "Quickly (দ্রুত)", "Slowly (ধীরে)"]),
    li("He is a kind man.", "মানুষটা কেমন?", "Kind (দয়ালু)", ["Young (তরুণ)", "Tall (লম্বা)", "Happy (খুশি)"]),
  ],
  speaking: [
    "This is my family.",
    "I love my father and mother.",
    "My brother is my best friend.",
    "We are happy together.",
    "Her name is Fatima.",
    "Please help me.",
  ],
  reading: [
    {
      title: "My Family",
      passage:
        "This is my family. My father is a kind man. My mother loves us very much. I have one brother and two sisters. We live together in one house. We are happy together.",
      questions: [
        mcq("How is the father?", "Kind", ["Young", "Tall", "Busy"]),
        mcq("How many brothers does the writer have?", "One", ["Two", "Three", "None"]),
        mcq("How many sisters?", "Two", ["One", "Three", "Four"]),
        mcq("Where do they live?", "Together in one house", ["In two houses", "In a village", "Near the river"]),
        mcq("How is the family?", "Happy", ["Sad", "Busy", "Tired"]),
      ],
    },
    {
      title: "My Sister",
      passage:
        "My sister is a teacher. Her name is Fatima. She is young and kind. She helps me every day. I love my sister very much.",
      questions: [
        mcq("What is the sister?", "A teacher", ["A student", "A doctor", "A writer"]),
        mcq("What is her name?", "Fatima", ["Ayesha", "Rahima", "Salma"]),
        mcq("How is she?", "Young and kind", ["Old and tired", "Tall and busy", "Small and happy"]),
        mcq("What does she do every day?", "She helps me", ["She reads books", "She goes to market", "She cooks rice"]),
        mcq("How does the writer feel about her?", "He loves her", ["He is angry", "He is sad", "He is busy"]),
      ],
    },
  ],
  writing: [
    {
      promptBn: "তোমার পরিবার নিয়ে বাক্য লেখো। (my family)",
      hint: "This is my family. / I love my family.",
      keywordGroups: [["my family"], ["love", "happy", "together", "is"]],
      minWords: 4,
      model: "I love my family.",
    },
    {
      promptBn: "বাবাকে নিয়ে বাক্য লেখো। (my father, kind)",
      hint: "My father is a kind man.",
      keywordGroups: [["my father"], ["kind", "good", "tall", "happy"]],
      minWords: 5,
      model: "My father is a kind man.",
    },
    {
      promptBn: "কারো নাম জিজ্ঞেস করে প্রশ্ন লেখো। (your name)",
      hint: "What is your name?",
      keywordGroups: [["what is your name", "what's your name"]],
      minWords: 4,
      model: "What is your name?",
    },
    {
      promptBn: "বোনকে নিয়ে বাক্য লেখো — her ব্যবহার করো।",
      hint: "Her name is Fatima. / My sister helps me.",
      keywordGroups: [["sister", "her name"], ["help", "teacher", "kind", "name"]],
      minWords: 4,
      model: "My sister helps me every day.",
    },
    {
      promptBn: "সাহায্য চেয়ে ভদ্র বাক্য লেখো। (please, help)",
      hint: "Please help me.",
      keywordGroups: [["please"], ["help"]],
      minWords: 3,
      model: "Please help me.",
    },
    {
      promptBn: "একসাথে থাকা নিয়ে বাক্য লেখো। (together)",
      hint: "We live together.",
      keywordGroups: [["together"], ["live", "eat", "happy", "are"]],
      minWords: 3,
      model: "We live together in one house.",
    },
  ],
  grammarPool: [
    mcq("This is ___ father. (আমার)", "my", ["me", "I", "mine"]),
    mcq("What is ___ name? (তোমার)", "your", ["you", "yours", "me"]),
    mcq("___ name is Fatima. (তার — মেয়ে)", "Her", ["His", "She", "Hers"]),
    mcq("___ brother is tall. (তার — ছেলে)", "His", ["Her", "He", "Him"]),
    mcq("___ house is big. (আমাদের)", "Our", ["We", "Us", "Ours"]),
    mcq("কোনটা noun?", "father", ["love", "kind", "together"]),
    mcq("কোনটা verb?", "help", ["family", "young", "sister"]),
    mcq("কোনটা adjective?", "kind", ["mother", "eat", "house"]),
    mcq("I love ___ mother.", "my", ["me", "I", "mine"]),
    mcq("They love ___ parents. (তাদের)", "their", ["they", "them", "theirs"]),
    mcq("কোনটা noun নয়?", "together", ["brother", "family", "teacher"]),
    mcq("She is ___ sister. (আমার)", "my", ["me", "mine", "I"]),
  ],
};

// ---------- Chapter 1 · Level 3: My First Sentences ----------
const LEVEL3: LevelContent = {
  objectivesBn: [
    "I am / You are / He-She is ঠিকমতো ব্যবহার করবে",
    "নিজের নাম, পেশা আর ঠিকানা English-এ বলবে",
    "সালাম দিয়ে কুশল জিজ্ঞেস করবে",
    "Are you…? দিয়ে প্রশ্ন করবে",
  ],
  teacherBn: [
    "এবার আসল বাক্য! English-এর সবচেয়ে জরুরি তিনটা জুটি মুখস্থ করো: I am (আমি হই), You are (তুমি হও), He/She is (সে হয়)। We/They হলে are। এই তিনটা জানলেই শত শত বাক্য বানাতে পারবে: I am Ayan. I am happy. She is my sister.",
    "প্রশ্ন করতে am/is/are-কে সামনে আনো: Are you busy? Is he your brother? উত্তর ছোট: Yes, I am. / No, I am not.",
  ],
  vocab: lessonWords(1),
  grammar: {
    title: "I am / You are / He-She is",
    explainBn:
      "নিজের কথা বলতে I am, সামনের মানুষকে You are, অন্য কারো কথা বলতে He is / She is। We (আমরা) আর They (তারা) হলে are। মনে রাখো: I → am, You/We/They → are, He/She/It → is।",
    pattern: "I am + …  •  You/We/They are + …  •  He/She/It is + …",
    examples: [
      { en: "I am Ayan.", bn: "আমি আয়ান।" },
      { en: "I am happy today.", bn: "আমি আজ খুশি।" },
      { en: "She is my sister.", bn: "সে আমার বোন।" },
      { en: "Are you busy?", bn: "তুমি কি ব্যস্ত?" },
    ],
  },
  listening: [
    li("Hello, how are you?", "কী জিজ্ঞেস করা হলো?", "How are you? (কেমন আছো)", ["What is your name?", "Where do you live?", "Are you busy?"]),
    li("My name is Ayan.", "নাম কী?", "Ayan", ["Hasan", "Rahim", "Karim"]),
    li("I live in Dhaka.", "সে কোথায় থাকে?", "In Dhaka", ["In Khulna", "In a village", "Near the office"]),
    li("She is a teacher.", "তিনি কী করেন?", "She is a teacher", ["She is a student", "She is busy", "She is happy"]),
    li("I am busy now.", "সে এখন কেমন?", "Busy (ব্যস্ত)", ["Happy (খুশি)", "Tired (ক্লান্ত)", "Free (মুক্ত)"]),
    li("Nice to meet you.", "কী বলা হলো?", "Nice to meet you", ["See you tomorrow", "Thank you very much", "How are you today"]),
    li("He is my friend.", "সে কে?", "My friend", ["My brother", "My teacher", "My father"]),
    li("I work at a university.", "সে কোথায় কাজ করে?", "At a university", ["At a school", "At a shop", "At home"]),
  ],
  speaking: [
    "Hello, my name is Ayan.",
    "I live in Dhaka.",
    "I am happy to meet you.",
    "How are you today?",
    "I work at Sonargaon University.",
    "Nice to meet you.",
  ],
  reading: [
    {
      title: "Meet Ayan",
      passage:
        "Hello! My name is Ayan. I live in Dhaka. I work at Sonargaon University. I am busy, but I am happy. I learn English every day.",
      questions: [
        mcq("What is his name?", "Ayan", ["Hasan", "Mamun", "Rahim"]),
        mcq("Where does he live?", "In Dhaka", ["In Chattogram", "In a village", "Near the river"]),
        mcq("Where does he work?", "At Sonargaon University", ["At a school", "At a bank", "At home"]),
        mcq("How is he?", "Busy but happy", ["Sad and tired", "Young and tall", "Kind and quiet"]),
        mcq("What does he learn every day?", "English", ["Arabic", "Computer", "Music"]),
      ],
    },
    {
      title: "Two Friends",
      passage:
        "Rahim is my friend. He is a student. He is young and happy. We meet every day. He says, 'How are you?' I say, 'I am fine, thank you.'",
      questions: [
        mcq("Who is Rahim?", "My friend", ["My brother", "My teacher", "My father"]),
        mcq("What is Rahim?", "A student", ["A teacher", "A doctor", "A writer"]),
        mcq("How is Rahim?", "Young and happy", ["Old and busy", "Tall and kind", "Small and sad"]),
        mcq("How often do they meet?", "Every day", ["Every week", "Sometimes", "Once a month"]),
        mcq("What does the writer say?", "I am fine, thank you", ["I am busy now", "See you tomorrow", "Nice to meet you"]),
      ],
    },
  ],
  writing: [
    {
      promptBn: "নিজের পরিচয় দিয়ে দুই অংশের বাক্য লেখো — নাম ও কোথায় থাকো।",
      hint: "My name is Ayan. I live in Dhaka.",
      keywordGroups: [["my name is"], ["live in", "from"]],
      minWords: 7,
      model: "My name is Ayan. I live in Dhaka.",
    },
    {
      promptBn: "তুমি আজ খুশি — I am দিয়ে বাক্য লেখো।",
      hint: "I am happy today.",
      keywordGroups: [["i am"], ["happy", "fine", "good"]],
      minWords: 3,
      model: "I am happy today.",
    },
    {
      promptBn: "সে তোমার বন্ধু — He/She is দিয়ে বাক্য লেখো।",
      hint: "He is my friend.",
      keywordGroups: [["he is", "she is"], ["friend", "brother", "sister", "teacher"]],
      minWords: 4,
      model: "He is my friend.",
    },
    {
      promptBn: "কুশল জিজ্ঞেস করে প্রশ্ন লেখো। (How are you)",
      hint: "How are you today?",
      keywordGroups: [["how are you"]],
      minWords: 3,
      model: "How are you today?",
    },
    {
      promptBn: "তুমি কোথায় কাজ করো লেখো। (I work at)",
      hint: "I work at Sonargaon University.",
      keywordGroups: [["i work"], ["university", "office", "school"]],
      minWords: 4,
      model: "I work at Sonargaon University.",
    },
    {
      promptBn: "দেখা হয়ে ভালো লাগল — English-এ লেখো।",
      hint: "Nice to meet you.",
      keywordGroups: [["nice to meet you", "happy to meet you"]],
      minWords: 4,
      model: "Nice to meet you.",
    },
  ],
  grammarPool: [
    mcq("I ___ Ayan.", "am", ["is", "are", "be"]),
    mcq("She ___ my sister.", "is", ["am", "are", "be"]),
    mcq("You ___ my friend.", "are", ["am", "is", "be"]),
    mcq("He ___ a teacher.", "is", ["am", "are", "be"]),
    mcq("We ___ happy.", "are", ["am", "is", "be"]),
    mcq("They ___ students.", "are", ["am", "is", "be"]),
    mcq("___ you busy?", "Are", ["Am", "Is", "Be"]),
    mcq("I ___ busy now.", "am", ["is", "are", "be"]),
    mcq("It ___ a big house.", "is", ["am", "are", "be"]),
    mcq("___ he your brother?", "Is", ["Am", "Are", "Be"]),
    mcq("My name ___ Ayan.", "is", ["am", "are", "be"]),
    mcq("You and I ___ friends.", "are", ["am", "is", "be"]),
  ],
};

// ---------- Chapter 1 · Level 4: Daily Life ----------
const LEVEL4: LevelContent = {
  objectivesBn: [
    "সকাল থেকে রাতের রুটিন English-এ বলবে",
    "Present simple ব্যবহার করবে (I go, She goes)",
    "He/She হলে verb-এর শেষে s যোগ করতে ভুলবে না",
    "সময়ের আগে at / on / in ঠিকমতো বসাবে",
  ],
  teacherBn: [
    "যে কাজ রোজ হয়, তার জন্য present simple: I wake up, I eat, I go to office। কিন্তু He/She হলে verb-এর শেষে s যোগ হয়: He wakes up, She goes। এই ছোট্ট s-টাই সবচেয়ে বেশি ভুল হয় — খেয়াল রাখো!",
    "সময়ের নিয়ম: ঘড়ির সময়ে at (at 6 am), দিনে on (on Saturday), মাসে আর সকাল-সন্ধ্যায় in (in the morning, in June)। ছোট জায়গায় at, বড়তে in — এভাবে মনে রাখো।",
  ],
  vocab: [...lessonWords(3), ...lessonWords(4).slice(0, 0)],
  grammar: {
    title: "Present Simple — প্রতিদিনের কাজ",
    explainBn:
      "রোজকার কাজে verb-এর সাধারণ রূপ: I eat, I go, They play। কিন্তু He/She/It হলে verb-এর শেষে s বা es: He eats, She goes, It starts। always, every day, usually — এই word-গুলো present simple-এর বন্ধু।",
    pattern: "I/You/We/They + verb  •  He/She/It + verb+s",
    examples: [
      { en: "I wake up at six.", bn: "আমি ছয়টায় উঠি।" },
      { en: "He wakes up early.", bn: "সে তাড়াতাড়ি ওঠে।" },
      { en: "She goes to school.", bn: "সে স্কুলে যায়।" },
      { en: "The office starts at eleven.", bn: "অফিস এগারোটায় শুরু হয়।" },
    ],
  },
  listening: [
    li("I wake up at six in the morning.", "সে কয়টায় ওঠে?", "At six", ["At seven", "At five", "At eight"]),
    li("I go to the office by bus.", "সে কীভাবে অফিসে যায়?", "By bus", ["By car", "On foot", "By rickshaw"]),
    li("She goes to school every day.", "সে প্রতিদিন কোথায় যায়?", "To school", ["To office", "To market", "To the river"]),
    li("The office starts at eleven.", "অফিস কয়টায় শুরু হয়?", "At eleven", ["At ten", "At nine", "At twelve"]),
    li("I eat dinner with my family.", "সে কার সঙ্গে রাতের খাবার খায়?", "With his family", ["Alone", "With friends", "At office"]),
    li("Saturday is my weekend.", "কোন দিন ছুটি?", "Saturday", ["Friday", "Sunday", "Monday"]),
    li("He sleeps at eleven at night.", "সে কয়টায় ঘুমায়?", "At eleven", ["At ten", "At twelve", "At nine"]),
    li("I learn English every day.", "সে প্রতিদিন কী শেখে?", "English", ["Arabic", "Computer", "Driving"]),
  ],
  speaking: [
    "I wake up at six in the morning.",
    "I go to the office every day.",
    "I eat dinner with my family.",
    "I sleep at eleven at night.",
    "My office starts at eleven.",
    "I learn English every day.",
  ],
  reading: [
    {
      title: "Ayan's Day",
      passage:
        "Ayan wakes up at six in the morning. He prays Fajr and eats breakfast with his family. He goes to the office by bus. The office starts at eleven. In the evening, he comes home and learns English. He sleeps at eleven at night.",
      questions: [
        mcq("When does Ayan wake up?", "At six in the morning", ["At seven", "At five", "At eight"]),
        mcq("Who does he eat breakfast with?", "His family", ["His friends", "Alone", "His teacher"]),
        mcq("How does he go to the office?", "By bus", ["By car", "On foot", "By train"]),
        mcq("When does the office start?", "At eleven", ["At ten", "At nine", "At twelve"]),
        mcq("What does he do in the evening?", "He learns English", ["He watches TV", "He goes to market", "He plays football"]),
      ],
    },
    {
      title: "Fatima's Routine",
      passage:
        "Fatima is a teacher. She wakes up early every day. She goes to school at eight. She teaches English. On Saturday, she stays at home with her family.",
      questions: [
        mcq("What is Fatima?", "A teacher", ["A student", "A doctor", "A writer"]),
        mcq("When does she go to school?", "At eight", ["At seven", "At nine", "At eleven"]),
        mcq("What does she teach?", "English", ["Math", "Bangla", "Science"]),
        mcq("Where is she on Saturday?", "At home", ["At school", "At the market", "At office"]),
        mcq("Who is she with on Saturday?", "Her family", ["Her students", "Her friends", "Alone"]),
      ],
    },
  ],
  writing: [
    {
      promptBn: "তুমি কয়টায় ওঠো লেখো। (I wake up at …)",
      hint: "I wake up at six in the morning.",
      keywordGroups: [["wake up"], ["at"]],
      minWords: 5,
      model: "I wake up at six in the morning.",
    },
    {
      promptBn: "সে প্রতিদিন স্কুলে যায় — She দিয়ে লেখো (verb+s খেয়াল করো)।",
      hint: "She goes to school every day.",
      keywordGroups: [["she goes"], ["school"]],
      minWords: 5,
      model: "She goes to school every day.",
    },
    {
      promptBn: "তোমার অফিস কয়টায় শুরু হয় লেখো। (starts at)",
      hint: "My office starts at eleven.",
      keywordGroups: [["office"], ["starts at", "start at"]],
      minWords: 5,
      model: "My office starts at eleven.",
    },
    {
      promptBn: "পরিবারের সঙ্গে খাওয়া নিয়ে বাক্য লেখো।",
      hint: "I eat dinner with my family.",
      keywordGroups: [["eat"], ["family"]],
      minWords: 5,
      model: "I eat dinner with my family.",
    },
    {
      promptBn: "শনিবার তোমার ছুটি — English-এ লেখো।",
      hint: "Saturday is my weekend.",
      keywordGroups: [["saturday"], ["weekend", "holiday", "off"]],
      minWords: 4,
      model: "Saturday is my weekend.",
    },
    {
      promptBn: "প্রতিদিন English শেখা নিয়ে বাক্য লেখো।",
      hint: "I learn English every day.",
      keywordGroups: [["learn english"], ["every day", "daily"]],
      minWords: 5,
      model: "I learn English every day.",
    },
  ],
  grammarPool: [
    mcq("I ___ up at six. (wake)", "wake", ["wakes", "waking", "woke up always"]),
    mcq("He ___ up early. (wake)", "wakes", ["wake", "waking", "wakees"]),
    mcq("She ___ to school. (go)", "goes", ["go", "going", "gos"]),
    mcq("They ___ football. (play)", "play", ["plays", "playing", "plaies"]),
    mcq("The office ___ at eleven. (start)", "starts", ["start", "starting", "startes"]),
    mcq("I go to office ___ 10. (সময়)", "at", ["on", "in", "by the"]),
    mcq("___ Saturday is my holiday.", "On", ["At", "In", "By"]),
    mcq("I study ___ the evening.", "in", ["at", "on", "by"]),
    mcq("She ___ English every day. (learn)", "learns", ["learn", "learning", "learnes"]),
    mcq("We ___ together. (eat)", "eat", ["eats", "eating", "eates"]),
    mcq("He ___ at eleven at night. (sleep)", "sleeps", ["sleep", "sleeping", "sleepes"]),
    mcq("My class starts ___ Monday.", "on", ["at", "in", "by"]),
  ],
};

// ---------- Chapter 1 · Level 5: First Grammar ----------
const LEVEL5: LevelContent = {
  objectivesBn: [
    "a / an / the — কোনটা কোথায় বসে বুঝবে",
    "some / any আর How much / How many ব্যবহার করবে",
    "What, Where, When, Who, Why, How দিয়ে প্রশ্ন করবে",
    "বাজারে দাম জিজ্ঞেস করে কথা বলবে",
  ],
  teacherBn: [
    "Chapter 1-এর শেষ level — অভিনন্দন, তুমি এতদূর এসেছ! আজ তিনটা জিনিস পাকাপোক্ত করব: article (a/an/the), পরিমাণ (some/any, How much/many), আর প্রশ্নের ৬টা চাবি (What, Where, When, Who, Why, How)।",
    "the বসে নির্দিষ্ট জিনিসে: the sun (একটাই), the office (যেটার কথা হচ্ছে)। প্রথমবার বললে a, আবার বললে the: I have a book. The book is good.",
  ],
  vocab: lessonWords(5),
  grammar: {
    title: "some / any আর How much / How many",
    explainBn:
      "হ্যাঁ-বোধক বাক্যে some (some water, some rice), প্রশ্ন আর না-বোধকে any (Do you have any tea?)। গোনা যায় না এমন জিনিসের দাম/পরিমাণে How much (How much is the fish?), গোনা যায় এমন জিনিসে How many (How many students?)।",
    pattern: "some + জিনিস  •  How much + গোনা যায় না  •  How many + গোনা যায়",
    examples: [
      { en: "I need some rice.", bn: "আমার কিছু চাল লাগবে।" },
      { en: "Do you have any tea?", bn: "তোমার কাছে চা আছে?" },
      { en: "How much is the fish?", bn: "মাছের দাম কত?" },
      { en: "How many students are here?", bn: "এখানে কতজন ছাত্র আছে?" },
    ],
  },
  listening: [
    li("How much is this shirt?", "কী জিজ্ঞেস করা হলো?", "The price of the shirt", ["The colour of the shirt", "The size of the shirt", "The name of the shop"]),
    li("It is too expensive for me.", "জিনিসটা কেমন?", "Too expensive (খুব দামি)", ["Very cheap (খুব সস্তা)", "Very good (খুব ভালো)", "Too small (খুব ছোট)"]),
    li("Please give me one kilo of rice.", "কতটুকু চাল চাওয়া হলো?", "One kilo", ["Two kilos", "Half a kilo", "Five kilos"]),
    li("Would you like some tea?", "কী অফার করা হলো?", "Some tea", ["Some rice", "Some water", "A book"]),
    li("This fish is fresh and cheap.", "মাছটা কেমন?", "Fresh and cheap", ["Old and expensive", "Big and red", "Small and hot"]),
    li("I am hungry. Let's eat.", "সে কেমন বোধ করছে?", "Hungry (ক্ষুধার্ত)", ["Tired (ক্লান্ত)", "Happy (খুশি)", "Busy (ব্যস্ত)"]),
    li("How many students are here?", "কী জানতে চাওয়া হলো?", "The number of students", ["The price of books", "The name of the teacher", "The time of class"]),
    li("Where do you live?", "কী জিজ্ঞেস করা হলো?", "Where he lives", ["What his name is", "How old he is", "When he comes"]),
  ],
  speaking: [
    "How much is this?",
    "I want to buy some rice.",
    "It is too expensive.",
    "Please give me some water.",
    "Where do you live?",
    "What is your name?",
  ],
  reading: [
    {
      title: "At the Market",
      passage:
        "Ayan goes to the market. He wants to buy some rice and fish. 'How much is the fish?' he asks. 'Five hundred taka,' says the seller. 'It is too expensive,' says Ayan. The seller smiles and says, 'Okay, four hundred.' Ayan buys the fish and goes home happy.",
      questions: [
        mcq("Where does Ayan go?", "To the market", ["To the office", "To school", "To the river"]),
        mcq("What does he want to buy?", "Rice and fish", ["Tea and sugar", "A shirt", "Books"]),
        mcq("What is the first price of the fish?", "Five hundred taka", ["Four hundred taka", "Three hundred taka", "One thousand taka"]),
        mcq("Why does Ayan not buy at first?", "It is too expensive", ["It is not fresh", "It is too small", "He has no money"]),
        mcq("How does Ayan go home?", "Happy", ["Sad", "Angry", "Tired"]),
      ],
    },
    {
      title: "Questions",
      passage:
        "What is your name? Where do you live? When does the office start? Who is your teacher? Why do you learn English? How are you today? These six questions can start any conversation.",
      questions: [
        mcq("How many questions are in the passage?", "Six", ["Five", "Seven", "Four"]),
        mcq("Which question asks about a place?", "Where do you live?", ["What is your name?", "Who is your teacher?", "How are you today?"]),
        mcq("Which question asks about a person?", "Who is your teacher?", ["When does the office start?", "Why do you learn English?", "Where do you live?"]),
        mcq("Which question asks about time?", "When does the office start?", ["What is your name?", "How are you today?", "Who is your teacher?"]),
        mcq("What can these questions do?", "Start any conversation", ["End a class", "Buy things", "Write a letter"]),
      ],
    },
  ],
  writing: [
    {
      promptBn: "শার্টের দাম জিজ্ঞেস করে প্রশ্ন লেখো। (How much)",
      hint: "How much is this shirt?",
      keywordGroups: [["how much"], ["shirt", "this", "it"]],
      minWords: 4,
      model: "How much is this shirt?",
    },
    {
      promptBn: "কিছু চাল কেনার কথা লেখো — some ব্যবহার করো।",
      hint: "I want to buy some rice.",
      keywordGroups: [["some rice"], ["buy", "want", "need"]],
      minWords: 5,
      model: "I want to buy some rice.",
    },
    {
      promptBn: "জিনিসটা খুব দামি — English-এ লেখো।",
      hint: "It is too expensive.",
      keywordGroups: [["expensive"], ["too", "very"]],
      minWords: 4,
      model: "It is too expensive for me.",
    },
    {
      promptBn: "কতজন ছাত্র আছে জিজ্ঞেস করো। (How many)",
      hint: "How many students are here?",
      keywordGroups: [["how many"], ["students"]],
      minWords: 4,
      model: "How many students are here?",
    },
    {
      promptBn: "কোথায় থাকো জিজ্ঞেস করে প্রশ্ন লেখো। (Where)",
      hint: "Where do you live?",
      keywordGroups: [["where do you live", "where are you from"]],
      minWords: 4,
      model: "Where do you live?",
    },
    {
      promptBn: "চা অফার করে ভদ্র বাক্য লেখো। (Would you like)",
      hint: "Would you like some tea?",
      keywordGroups: [["would you like"], ["tea", "water"]],
      minWords: 5,
      model: "Would you like some tea?",
    },
  ],
  grammarPool: [
    mcq("I need ___ rice.", "some", ["any", "a", "an"]),
    mcq("Do you have ___ tea?", "any", ["some", "a", "an the"]),
    mcq("___ is the fish? (দাম)", "How much", ["How many", "How old", "How long"]),
    mcq("___ students are here?", "How many", ["How much", "How old", "How far"]),
    mcq("___ is your name?", "What", ["Where", "When", "Who"]),
    mcq("___ do you live?", "Where", ["What", "When", "Why"]),
    mcq("___ does the office start?", "When", ["What", "Who", "Where"]),
    mcq("___ is your teacher?", "Who", ["What", "When", "How much"]),
    mcq("___ are you today?", "How", ["What", "Who", "When"]),
    mcq("I have a book. ___ book is good.", "The", ["A", "An", "Some"]),
    mcq("___ sun is hot today.", "The", ["A", "An", "Any"]),
    mcq("She wants ___ water.", "some", ["any", "a", "an"]),
  ],
};

// ---------- Level 6–30 content normalize (JSON → LevelContent) ----------
const STOPWORDS = new Set(
  "the a an and or but if then else when while of at by for with about into through after over between out against during without before under around among is are was were be been being have has had do does did will would shall should can could may might must i you he she it we they me him her us them my your his its our their mine yours this that these those am as to in on from not no yes so very too also just than there here what which who whom whose where why how all any both each few more most other some such only own same don should now".split(" "),
);

/** model answer থেকে মূল শব্দ (writing/speaking scoring-এর জন্য) */
export function modelKeywords(model: string): string[] {
  const words = model
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, " ")
    .split(/\s+/)
    .map((x) => x.replace(/^[-']+|[-']+$/g, ""))
    .filter((x) => x.length >= 4 && !STOPWORDS.has(x));
  return [...new Set(words)];
}

function writingTaskFrom(prompt: string, model: string, hint: string): WritingTask {
  const keywords = modelKeywords(model);
  const modelWords = model.split(/\s+/).filter(Boolean).length;
  return {
    promptBn: prompt,
    hint,
    keywordGroups: [keywords.slice(0, 8), keywords.slice(8, 16), keywords.slice(16, 24)].filter(
      (g) => g.length > 0,
    ),
    minWords:
      modelWords < 20
        ? Math.max(5, Math.round(modelWords * 0.7))
        : Math.max(15, Math.min(45, Math.round(modelWords * 0.45))),
    model,
    modelKeywords: keywords,
  };
}

function coarseType(type: string): WordType {
  const t = type.toLowerCase();
  if (t.includes("phrasal")) return "phrasal";
  if (t.includes("idiom")) return "idiom";
  if (t.includes("pronoun")) return "pronoun";
  if (t.includes("preposition")) return "preposition";
  if (t.includes("conjunction") || t.includes("linker") || t.includes("linking")) return "conjunction";
  if (t.includes("interjection")) return "interjection";
  if (t.includes("adverb")) return "adverb";
  if (t.includes("adjective")) return "adjective";
  if (t.includes("verb")) return "verb";
  if (t.includes("noun")) return "noun";
  return "phrase";
}

const rawMcq = (q: RawMCQ): MCQ => ({
  q: q.q,
  options: q.options,
  answer: q.options[q.answer] as string,
});

function splitSentences(text: string): string[] {
  const parts = text.match(/[^.!?]+[.!?]+["']?/g)?.map((x) => x.trim()).filter(Boolean) ?? [];
  return parts.length ? parts : [text];
}

function rawToContent(raw: RawLevel): LevelContent {
  return {
    objectivesBn: raw.objectives,
    teacherBn: raw.teacherLesson.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean),
    vocab: raw.vocabulary.map((v) => ({
      en: v.word,
      bn: v.bangla,
      type: coarseType(v.type),
      typeLabel: v.type,
      pron: v.pronunciation,
      example: v.example,
      exampleBn: v.exampleBangla,
    })),
    grammar: {
      title: raw.grammar.title,
      explainBn: raw.grammar.ruleBangla,
      pattern: raw.grammar.pattern,
      examples: raw.grammar.examples,
    },
    listening: raw.listening.questions.map((q) => ({
      text: raw.listening.script,
      q: q.q,
      options: q.options,
      answer: q.options[q.answer] as string,
    })),
    listeningScript: raw.listening.script,
    speaking: splitSentences(raw.speaking.modelAnswer),
    speakingTask: {
      task: raw.speaking.task,
      model: raw.speaking.modelAnswer,
      phrases: raw.speaking.phrases,
    },
    reading: [
      {
        title: `${raw.title} — Reading`,
        passage: raw.reading.passage,
        questions: raw.reading.questions.map(rawMcq),
      },
    ],
    writing: [
      writingTaskFrom(
        raw.writing.task,
        raw.writing.modelAnswer,
        "আগে নিজে লেখো — check করলেই model answer দেখতে পাবে।",
      ),
    ],
    grammarPool: raw.quiz.map(rawMcq),
    quizPool: raw.quiz.map(rawMcq),
    revisionBn: raw.revision,
    examBank: raw.examBank,
  };
}

export const LEVEL_CONTENT: Record<number, LevelContent> = {
  1: LEVEL1,
  2: LEVEL2,
  3: LEVEL3,
  4: LEVEL4,
  5: LEVEL5,
  ...Object.fromEntries(RAW_LEVELS_6_30.map((raw) => [raw.level, rawToContent(raw)])),
};

/** সব level-এর vocabulary একসাথে (flashcard/quiz-এর জন্য, duplicate বাদ) */
export const ALL_LEVEL_WORDS: Word[] = (() => {
  const seen = new Set<string>();
  const out: Word[] = [];
  for (const word of [
    ...ALL_WORDS,
    ...Object.values(LEVEL_CONTENT).flatMap((c) => c.vocab),
  ]) {
    const key = wordKey(word);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(word);
  }
  return out;
})();

// ---------- Final Exam তৈরি (প্রতিবার shuffle / নতুন set) ----------
export interface ExamSpeaking {
  /** repeat=true হলে বাক্যটা হুবহু বলতে হয়; না হলে prompt অনুযায়ী নিজে বলতে হয় */
  prompt: string;
  model: string;
  repeat: boolean;
}

export interface ExamSet {
  vocabulary: (MCQ & { wordKey: string })[];
  grammar: MCQ[];
  listening: ListeningItem[];
  reading: ReadingPassage;
  writing: WritingTask[];
  speaking: ExamSpeaking[];
}

function shuffledOptions(q: MCQ): MCQ {
  // option dedupe: একই লেখা দুবার থাকলে একবারই রাখে (সঠিক উত্তর সবসময় থাকে)
  const seen = new Set<string>();
  const options = q.options.filter((o) => {
    const key = o.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return { ...q, options: shuffle(options) };
}

/** Distractor বাছাই: সঠিক উত্তরের সমান বা পরস্পর duplicate লেখা বাদ দিয়ে ৩টা আলাদা */
export function pickDistractors(
  candidates: string[],
  answer: string,
  count = 3,
): string[] {
  const seen = new Set([answer.trim().toLowerCase()]);
  const out: string[] = [];
  for (const cand of shuffle(candidates)) {
    const key = cand.trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(cand);
    if (out.length >= count) break;
  }
  return out;
}

/** Fill-blank: word boundary দিয়ে বসায় — "art" যেন "party"-র ভেতরে না কাটে */
export function blankOutWord(example: string, word: string): string {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return example.replace(new RegExp(`\\b${escaped}\\b`, "i"), "_____");
}

function generatedVocabQuestions(
  content: LevelContent,
  count: number,
  exclude: Set<string>,
  avoid: Set<string> = new Set(),
  prefer: Set<string> = new Set(),
): (MCQ & { wordKey: string })[] {
  // Exam bank-এ আসেনি এমন word (সাধারণত শেষ ২টা) সবার আগে, তারপর আগের
  // attempt-এ আসেনি এমন word; প্রশ্নের ধরনও আগেরবারেরটা এড়িয়ে
  const pool = shuffle(content.vocab.filter((word) => !exclude.has(wordKey(word))));
  const rank = (word: Word) =>
    (prefer.has(wordKey(word)) ? 0 : 2) + (avoid.has(`v:${wordKey(word)}`) ? 1 : 0);
  const ordered = [...pool].sort((a, b) => rank(a) - rank(b));
  return ordered.slice(0, count).map((word) => {
    const others = ALL_LEVEL_WORDS.filter((x) => wordKey(x) !== wordKey(word));
    const candidates = [
      {
        q: `“${word.en}”${word.pron ? ` (${word.pron})` : ""} — এর বাংলা অর্থ কোনটি?`,
        options: shuffle([word.bn, ...pickDistractors(others.map((x) => x.bn), word.bn)]),
        answer: word.bn,
        wordKey: wordKey(word),
      },
      {
        q: `“${word.bn}” — এর English কোনটি?`,
        options: shuffle([word.en, ...pickDistractors(others.map((x) => x.en), word.en)]),
        answer: word.en,
        wordKey: wordKey(word),
      },
    ];
    const fresh = shuffle(candidates).filter((c) => !avoid.has(`vq:${c.q}`));
    return (fresh[0] ?? shuffle(candidates)[0]) as (typeof candidates)[number];
  });
}

function bankVocabKey(content: LevelContent, q: RawMCQ): string {
  const answer = q.options[q.answer] as string;
  const hit = content.vocab.find(
    (word) =>
      word.en.toLowerCase() === answer.toLowerCase() ||
      word.bn === answer ||
      q.q.toLowerCase().includes(word.en.toLowerCase()),
  );
  return hit ? wordKey(hit) : `exam-vocab-${q.q.slice(0, 40).toLowerCase()}`;
}

/** Listening bank-এর প্রশ্ন থেকে শোনার অংশটা আলাদা করে (quote থাকলে সেটাই, না হলে lesson script) */
function bankListeningItem(content: LevelContent, raw: RawMCQ): ListeningItem {
  const m = raw.q.match(/['‘]([^'’]{8,})['’]/);
  const answer = raw.options[raw.answer] as string;
  if (m) {
    const quote = m[1] as string;
    const rest = raw.q
      .replace(m[0], "")
      .replace(/^(listen|you hear|speaker( begins)?|a speaker says|a man asks|in)\s*:?\s*/i, "")
      .trim();
    return {
      text: quote,
      q: rest || "শুনে সঠিক উত্তর বেছে নাও।",
      options: shuffle(raw.options),
      answer,
      sourceKey: raw.q,
    };
  }
  return {
    text: content.listeningScript ?? content.listening[0]?.text ?? raw.q,
    q: raw.q,
    options: shuffle(raw.options),
    answer,
    sourceKey: raw.q,
  };
}

/**
 * আগের attempt-এর প্রশ্ন যতটা সম্ভব এড়িয়ে বাছাই করে: নতুন প্রশ্ন আগে,
 * pool শেষ হয়ে গেলেই কেবল পুরোনো প্রশ্ন আসে (ক্রম আর option তখনো shuffle হয়)।
 */
function pickAvoiding<T>(
  pool: T[],
  count: number,
  keyOf: (item: T) => string,
  avoid: Set<string>,
): T[] {
  const shuffledPool = shuffle(pool);
  const fresh = shuffledPool.filter((item) => !avoid.has(keyOf(item)));
  const stale = shuffledPool.filter((item) => avoid.has(keyOf(item)));
  return shuffle([...fresh, ...stale].slice(0, count));
}

/**
 * Exam-এর প্রশ্ন আগে exam bank থেকে; lesson-এর practice প্রশ্ন আসবে শুধু
 * bank-এ যথেষ্ট প্রশ্ন না থাকলে (আগে practice হুবহু exam-এ চলে আসত)।
 * একই প্রশ্ন bank ও practice দুই জায়গায় থাকলে একবারই আসে।
 */
function pickBankFirst<T>(
  bank: T[],
  practice: T[],
  count: number,
  keyOf: (item: T) => string,
  avoid: Set<string>,
): T[] {
  const seen = new Set<string>();
  const dedupe = (items: T[]) =>
    shuffle(items).filter((item) => {
      const key = keyOf(item);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  const bankItems = dedupe(bank);
  const practiceItems = dedupe(practice);
  const freshBank = bankItems.filter((i) => !avoid.has(keyOf(i)));
  const staleBank = bankItems.filter((i) => avoid.has(keyOf(i)));
  const freshPractice = practiceItems.filter((i) => !avoid.has(keyOf(i)));
  const stalePractice = practiceItems.filter((i) => avoid.has(keyOf(i)));
  return shuffle(
    [...freshBank, ...staleBank, ...freshPractice, ...stalePractice].slice(0, count),
  );
}

/** একটা exam set-এ কোন কোন প্রশ্ন এলো তার key — পরের attempt-এ এড়ানোর জন্য save হয় */
export function examQuestionKeys(exam: ExamSet): string[] {
  return [
    ...exam.vocabulary.flatMap((q) => [`v:${q.wordKey}`, `vq:${q.q}`]),
    ...exam.grammar.map((q) => `g:${q.q}`),
    ...exam.listening.map((item) => `l:${item.sourceKey ?? `${item.text}|${item.q}`}`),
    `rp:${exam.reading.title}`,
    ...exam.reading.questions.map((q) => `r:${q.q}`),
    ...exam.writing.map((task) => `w:${task.promptBn}`),
    ...exam.speaking.map((item) => `s:${item.prompt}`),
  ];
}

/**
 * Final Exam সাজায়। avoidKeys-এ আগের attempt-এর প্রশ্নের key দিলে সেগুলো
 * যতটা সম্ভব এড়িয়ে নতুন set আসে — একই level আবার দিলেও সব হুবহু এক থাকে না:
 * প্রশ্ন বদলায়, ক্রম বদলায়, option-এর ক্রমও প্রতিবার shuffle হয়।
 * (কিছু pool ছোট — যেমন Level 1-এ vocabulary-র ১০টা word-ই সব — সেখানে
 * word একই থাকলেও প্রশ্নের ধরন, ক্রম আর option বদলে যায়।)
 */
export function buildExam(level: number, avoidKeys: string[] = []): ExamSet {
  const content = LEVEL_CONTENT[level];
  if (!content) throw new Error("এই level-এর exam তৈরি নয়");
  const avoid = new Set(avoidKeys);

  // Level 6–30: examBank থেকে প্রশ্ন (আগের attempt-এরগুলো এড়িয়ে)
  if (content.examBank) {
    const bank = content.examBank;

    // Vocabulary: নতুন bank প্রশ্ন আগে, তারপর নতুন word দিয়ে তৈরি প্রশ্ন,
    // pool শেষ হলেই কেবল পুরোনো প্রশ্ন ফিরে আসে
    const toVocab = (q: RawMCQ) => ({
      q: q.q,
      options: shuffle(q.options),
      answer: q.options[q.answer] as string,
      wordKey: bankVocabKey(content, q),
    });
    const bankShuffled = shuffle(bank.vocabulary);
    const freshBank = bankShuffled.filter((q) => !avoid.has(`vq:${q.q}`));
    const staleBank = bankShuffled.filter((q) => avoid.has(`vq:${q.q}`));
    const vocabulary = freshBank.slice(0, 8).map(toVocab);
    // Bank-এর কোনো প্রশ্নে আসেনি এমন vocab word (শেষেরগুলো) top-up-এ আগে আসবে
    const bankText = bank.vocabulary
      .map((q) => `${q.q} ${q.options.join(" ")}`.toLowerCase())
      .join(" | ");
    const uncovered = new Set(
      content.vocab
        .filter(
          (word) =>
            !bankText.includes(word.en.toLowerCase()) && !bankText.includes(word.bn),
        )
        .map((word) => wordKey(word)),
    );
    if (vocabulary.length < 10) {
      const used = new Set(vocabulary.map((q) => q.wordKey));
      vocabulary.push(
        ...generatedVocabQuestions(content, 10 - vocabulary.length, used, avoid, uncovered),
      );
    }
    if (vocabulary.length < 10) {
      for (const q of staleBank) {
        if (vocabulary.length >= 10) break;
        if (!vocabulary.some((x) => x.q === q.q)) vocabulary.push(toVocab(q));
      }
    }
    if (vocabulary.length < 10) {
      const used = new Set(vocabulary.map((q) => q.wordKey));
      vocabulary.push(
        ...generatedVocabQuestions(content, 10 - vocabulary.length, used, avoid, uncovered),
      );
    }

    const bankGrammar: MCQ[] = bank.grammar.map((raw) => ({
      q: raw.q,
      options: raw.options,
      answer: raw.options[raw.answer] as string,
    }));
    const bankListening: ListeningItem[] = bank.listening.map((q) =>
      bankListeningItem(content, q),
    );
    const lessonListening: ListeningItem[] = content.listening.map((item) => ({
      ...item,
      options: shuffle(item.options),
      sourceKey: `lesson:${item.q}`,
    }));
    const bankReading: MCQ[] = bank.reading.map((raw) => ({
      q: raw.q,
      options: raw.options,
      answer: raw.options[raw.answer] as string,
    }));
    const writingPool: WritingTask[] = [
      ...bank.writing.map((task) =>
        writingTaskFrom(task.prompt, task.model, "নিজের ভাষায় লেখো — model answer জমা দেওয়ার পর result review-তে দেখতে পাবে।"),
      ),
      ...content.writing,
    ];
    const speakingPool: ExamSpeaking[] = [
      ...bank.speaking.map((task) => ({
        prompt: task.prompt,
        model: task.model,
        repeat: false,
      })),
      ...content.speaking.map((sentence) => ({
        prompt: sentence,
        model: sentence,
        repeat: true,
      })),
    ];

    return {
      vocabulary: shuffle(vocabulary).slice(0, 10),
      grammar: pickBankFirst(
        bankGrammar,
        content.quizPool ?? [],
        10,
        (q) => `g:${q.q}`,
        avoid,
      ).map(shuffledOptions),
      listening: pickBankFirst(
        bankListening,
        lessonListening,
        5,
        (item) => `l:${item.q}`,
        avoid,
      ),
      reading: {
        title: `${levelMeta(level).name} — Reading`,
        passage: (content.reading[0] as ReadingPassage).passage,
        questions: pickBankFirst(
          bankReading,
          (content.reading[0] as ReadingPassage).questions,
          5,
          (q) => `r:${q.q}`,
          avoid,
        ).map(shuffledOptions),
      },
      writing: pickAvoiding(writingPool, 3, (task) => `w:${task.promptBn}`, avoid),
      speaking: pickAvoiding(speakingPool, 2, (item) => `s:${item.prompt}`, avoid),
    };
  }

  // Level 1–5: level-এর নিজের pool থেকে, আগের attempt-এর প্রশ্ন এড়িয়ে।
  // Vocabulary-তে ১০টা word-ই সব, তাই word একই থাকে — কিন্তু প্রতিটা word-এর
  // প্রশ্নের ধরন (অর্থ / English / শূন্যস্থান) আগেরবারেরটা এড়িয়ে বদলে যায়।
  const vocabulary = shuffle(content.vocab).map((word) => {
    const others = ALL_WORDS.filter((x) => wordKey(x) !== wordKey(word));
    const blanked = blankOutWord(word.example, word.en);
    const candidates: { q: string; answer: string; options: string[] }[] = [
      {
        q: `“${word.en}” (${word.pron}) — এর বাংলা অর্থ কোনটি?`,
        answer: word.bn,
        options: shuffle([word.bn, ...pickDistractors(others.map((x) => x.bn), word.bn)]),
      },
      {
        q: `“${word.bn}” — এর English কোনটি?`,
        answer: word.en,
        options: shuffle([word.en, ...pickDistractors(others.map((x) => x.en), word.en)]),
      },
    ];
    if (blanked !== word.example) {
      candidates.push({
        q: `${blanked}  (${word.exampleBn})`,
        answer: word.en,
        options: shuffle([word.en, ...pickDistractors(others.map((x) => x.en), word.en)]),
      });
    }
    const fresh = shuffle(candidates).filter((c) => !avoid.has(`vq:${c.q}`));
    const chosen = (fresh[0] ?? shuffle(candidates)[0]) as (typeof candidates)[number];
    return { ...chosen, wordKey: wordKey(word) };
  });

  const passage = pickAvoiding(content.reading, 1, (p) => `rp:${p.title}`, avoid)[0] as ReadingPassage;

  return {
    vocabulary,
    grammar: pickAvoiding(content.grammarPool, 10, (q) => `g:${q.q}`, avoid).map(
      shuffledOptions,
    ),
    listening: pickAvoiding(
      content.listening,
      5,
      (item) => `l:${item.text}|${item.q}`,
      avoid,
    ).map((item) => ({ ...item, options: shuffle(item.options) })),
    reading: {
      ...passage,
      questions: shuffle(passage.questions).map(shuffledOptions),
    },
    writing: pickAvoiding(content.writing, 3, (task) => `w:${task.promptBn}`, avoid),
    speaking: pickAvoiding(content.speaking, 2, (sentence) => `s:${sentence}`, avoid).map(
      (sentence) => ({ prompt: sentence, model: sentence, repeat: true }),
    ),
  };
}

/** লেখাকে ছোট হাতের word-এ ভাঙে (punctuation বাদ) */
export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, " ")
    .split(/\s+/)
    .map((x) => x.replace(/^[-']+|[-']+$/g, ""))
    .filter(Boolean);
}

/** একটা word আরেকটার রূপভেদ কি না (plural / -ing / -ed) — substring মিল নয় */
function wordFormMatch(token: string, keyword: string): boolean {
  if (token === keyword) return true;
  const variants = [
    `${keyword}s`,
    `${keyword}es`,
    `${keyword}ing`,
    `${keyword}ed`,
    keyword.endsWith("e") ? `${keyword.slice(0, -1)}ing` : "",
    keyword.endsWith("y") ? `${keyword.slice(0, -1)}ies` : "",
  ];
  return variants.includes(token);
}

/**
 * Keyword/phrase লেখায় আছে কি না — পুরো word হিসেবে, সঠিক ক্রমে।
 * "art" লিখলে "party"-র ভেতরের art গণনা হবে না; "name my is" লিখলে
 * "my name is" phrase-এর নম্বর পাওয়া যাবে না (word order জরুরি)।
 */
export function phraseInTokens(tokens: string[], phrase: string): boolean {
  const parts = tokenize(phrase);
  if (parts.length === 0) return false;
  for (let i = 0; i + parts.length <= tokens.length; i++) {
    if (parts.every((part, j) => wordFormMatch(tokens[i + j] as string, part))) {
      return true;
    }
  }
  return false;
}

const COMMON_VERBS = new Set(
  "am is are was were be been have has had do does did will would can could should may might must go goes went come comes came make makes made take takes took get gets got see sees saw know knows think thinks want wants need needs like likes love loves work works live lives study studies help helps give gives say says tell tells ask asks learn learns speak speaks write writes read reads eat eats drink drinks buy buys sell sells play plays visit visits meet meets start starts finish finishes".split(" "),
);

function hasVerb(tokens: string[]): boolean {
  return tokens.some(
    (t) => COMMON_VERBS.has(t) || (t.length > 4 && (t.endsWith("ed") || t.endsWith("ing"))),
  );
}

/** একই word বারবার লিখে দৈর্ঘ্য বাড়ানোর ফাঁকি ধরে: কার্যকর শব্দসংখ্যা */
function effectiveLength(tokens: string[]): number {
  const unique = new Set(tokens).size;
  return Math.min(tokens.length, unique + Math.ceil(unique * 0.5));
}

/** Writing task-এর নম্বর (০–৫): keyword group (সঠিক ক্রমে) + দৈর্ঘ্য + গঠন */
export function scoreWriting(task: WritingTask, text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const tokens = tokenize(trimmed);
  if (tokens.length === 0) return 0;
  const effLen = effectiveLength(tokens);
  const verbOk = hasVerb(tokens);
  let score: number;
  if (task.modelKeywords && task.modelKeywords.length > 0) {
    const matched = task.modelKeywords.filter((k) => phraseInTokens(tokens, k));
    const keywordScore =
      Math.min(1, matched.length / Math.min(10, task.modelKeywords.length)) * 3;
    const lengthScore =
      effLen >= task.minWords ? 1 : effLen >= task.minWords / 2 ? 0.5 : 0;
    const sentences = trimmed.split(/[.!?]+/).filter((x) => x.trim().length > 0).length;
    const structureScore =
      (/^[A-Z]/.test(trimmed) ? 0.25 : 0) +
      (/[.!?]$/.test(trimmed) ? 0.25 : 0) +
      (verbOk ? 0.25 : 0) +
      (task.minWords < 15 || sentences >= 2 ? 0.25 : 0);
    score = keywordScore + lengthScore + structureScore;
    // শুধু keyword-এর তালিকা (verb নেই / বাক্য নয়) হলে নম্বর আটকে থাকে
    if (!verbOk) score = Math.min(score, 2);
  } else {
    let keyword = 0;
    const perGroup = 3 / task.keywordGroups.length;
    for (const group of task.keywordGroups) {
      if (group.some((k) => phraseInTokens(tokens, k))) keyword += perGroup;
    }
    score = keyword;
    if (effLen >= task.minWords) score += 1;
    else if (effLen >= Math.max(2, task.minWords - 2)) score += 0.5;
    if (/^[A-Z]/.test(trimmed)) score += 0.25;
    if (/[.!?]$/.test(trimmed)) score += 0.25;
    if (verbOk) score += 0.5;
    if (!verbOk) score = Math.min(score, 2);
  }
  return Math.max(0, Math.min(5, Math.round(score)));
}

/**
 * Free speaking-এর নম্বর (০–৫): কতটা বললে + model-এর মূল শব্দ কতটা এলো।
 * একই word বারবার বললে দৈর্ঘ্যের নম্বর বাড়ে না (repetition ফাঁকি বন্ধ)।
 */
export function scoreFreeSpeaking(text: string, model: string): number {
  const tokens = tokenize(text);
  if (tokens.length === 0) return 0;
  if (tokens.length < 3) return 1;
  const keywords = modelKeywords(model);
  const matched = keywords.filter((k) => phraseInTokens(tokens, k)).length;
  const modelWords = model.split(/\s+/).filter(Boolean).length;
  const effLen = effectiveLength(tokens);
  const lengthScore =
    Math.min(1, effLen / Math.min(35, Math.max(12, modelWords * 0.8))) * 2.5;
  const keywordScore =
    Math.min(1, matched / Math.min(8, Math.max(1, keywords.length))) * 2.5;
  let score = lengthScore + keywordScore;
  if (!hasVerb(tokens)) score = Math.min(score, 2);
  return Math.max(1, Math.min(5, Math.round(score)));
}

/** Chapter-end Boss Battle: ওই chapter-এর ৫ level থেকে মিশিয়ে ১০টা challenge প্রশ্ন */
export function buildBossBattle(chapter: number): MCQ[] {
  const pool: MCQ[] = [];
  for (const meta of LEVELS.filter((l) => l.chapter === chapter)) {
    const content = LEVEL_CONTENT[meta.level];
    if (!content) continue;
    pool.push(...content.grammarPool);
    if (content.examBank) {
      pool.push(...content.examBank.grammar.map(rawMcq));
      pool.push(...content.examBank.vocabulary.map(rawMcq));
    }
  }
  const seen = new Set<string>();
  const unique = pool.filter((q) => {
    if (seen.has(q.q)) return false;
    seen.add(q.q);
    return true;
  });
  return shuffle(unique).slice(0, 10).map(shuffledOptions);
}
