// ENGLISH MASTER — chapter/level-এর হালকা metadata (lesson content ছাড়া)।
// Home/Profile এই file থেকেই চলে; ভারী lesson content (Level 6–30) lazy load হয়।

export interface Chapter {
  id: number;
  name: string;
  nameBn: string;
  color: string;
  soft: string;
}

export const CHAPTERS: Chapter[] = [
  { id: 1, name: "Little Explorer", nameBn: "ছোট্ট অভিযাত্রী", color: "#16a34a", soft: "#dcfce7" },
  { id: 2, name: "Word Adventurer", nameBn: "শব্দের অভিযাত্রী", color: "#0284c7", soft: "#e0f2fe" },
  { id: 3, name: "Sentence Builder", nameBn: "বাক্য নির্মাতা", color: "#7c3aed", soft: "#ede9fe" },
  { id: 4, name: "Conversation Hero", nameBn: "কথোপকথনের নায়ক", color: "#db2777", soft: "#fce7f3" },
  { id: 5, name: "Fluency Warrior", nameBn: "সাবলীল যোদ্ধা", color: "#ea580c", soft: "#ffedd5" },
  { id: 6, name: "English Legend", nameBn: "ইংরেজি কিংবদন্তি", color: "#b45309", soft: "#fef3c7" },
];

export interface LevelMeta {
  level: number;
  chapter: number;
  name: string;
  nameBn: string;
  /** পূর্ণ lesson তৈরি কি না — এখন ১–৩০ সব ready */
  ready: boolean;
  /** syllabus / topic তালিকা */
  topics: string[];
}

const L = (
  level: number,
  name: string,
  nameBn: string,
  topics: string[],
): LevelMeta => ({
  level,
  chapter: Math.ceil(level / 5),
  name,
  nameBn,
  ready: true,
  topics,
});

export const LEVELS: LevelMeta[] = [
  L(1, "Alphabet World", "বর্ণমালার জগৎ", ["A–Z বর্ণ ও উচ্চারণ", "Vowel ও consonant", "a / an ব্যবহার", "প্রথম ১০টা word"]),
  L(2, "Word Garden", "শব্দের বাগান", ["Noun, verb, adjective চেনা", "পরিবার ও মানুষের word", "my / your / his / her", "শব্দ দিয়ে ছোট বাক্য"]),
  L(3, "My First Sentences", "আমার প্রথম বাক্য", ["I am / You are / He-She is", "নিজের পরিচয় দেওয়া", "সালাম ও কুশল জিজ্ঞেস", "প্রশ্ন করা: Are you…?"]),
  L(4, "Daily Life", "প্রতিদিনের জীবন", ["Present simple (রোজকার কাজ)", "He/She হলে verb+s", "সময়: at / on / in", "দিনের রুটিন বলা"]),
  L(5, "First Grammar", "প্রথম ব্যাকরণ", ["a / an / the", "some / any, How much / many", "Question words (What, Where…)", "বাজার ও দামের কথা"]),
  L(6, "Parts of Speech", "পদ পরিচয়", ["Noun, pronoun, verb, adjective", "Adverb ও preposition", "Conjunction ও interjection", "বাক্যে পদ চেনার practice"]),
  L(7, "Article Master", "আর্টিকেল মাস্টার", ["a / an / the গভীরে", "কোথায় article বসে না", "the-এর বিশেষ ব্যবহার", "ভুল ধরার practice"]),
  L(8, "Present Tense", "বর্তমান কাল", ["Present simple ও continuous", "am/is/are + verb-ing", "always, now, every day", "এখন কী হচ্ছে বলা"]),
  L(9, "Past & Future", "অতীত ও ভবিষ্যৎ", ["was / were, verb-এর past রূপ", "will / going to", "গতকাল ও আগামীকালের গল্প", "পরিকল্পনা বলা"]),
  L(10, "Grammar Kingdom", "ব্যাকরণের রাজ্য", ["Chapter 2-এর সব grammar ঝালাই", "বড় quiz ও ভুল সংশোধন", "বাক্য সাজানোর খেলা", "রাজ্যের চূড়ান্ত পরীক্ষা"]),
  L(11, "Tense Mastery", "কালের দক্ষতা", ["সব tense একসাথে", "Present perfect (have done)", "Past continuous", "Tense বেছে নেওয়ার কৌশল"]),
  L(12, "Modal Magic", "মোডালের জাদু", ["can / could / may / might", "must / should / have to", "ভদ্র অনুরোধ ও পরামর্শ", "অফিসের modal ব্যবহার"]),
  L(13, "Question Builder", "প্রশ্ন নির্মাতা", ["Yes/No ও Wh- প্রশ্ন", "do / does / did দিয়ে প্রশ্ন", "Tag question", "সাক্ষাৎকারের প্রশ্ন"]),
  L(14, "Sentence Transformation", "বাক্য রূপান্তর", ["Active ↔ passive voice", "Reported speech (He said…)", "শর্তের বাক্য (If…)", "তুলনা: bigger, the best"]),
  L(15, "Conversation Starter", "কথা শুরু করা", ["ছোট আলাপ (small talk)", "পছন্দ-অপছন্দ বলা", "মতামত: I think… because…", "অপরিচিতের সঙ্গে কথা"]),
  L(16, "Everyday Conversation", "রোজকার কথোপকথন", ["বাজার, রাস্তা, ফোনের কথা", "ডাক্তার ও অফিসের সংলাপ", "সমস্যা বলা ও সমাধান", "আসল গতিতে কথা বলা"]),
  L(17, "Listening Academy", "শোনার একাডেমি", ["ধীর থেকে আসল গতি", "American ও British accent", "সংখ্যা, তারিখ শুনে ধরা", "গান ও ভিডিও বোঝা"]),
  L(18, "Reading Adventure", "পড়ার অভিযান", ["ছোট গল্প ও খবর পড়া", "মূল ভাব ধরা", "অজানা word আন্দাজ করা", "দ্রুত পড়ার কৌশল"]),
  L(19, "Writing Academy", "লেখার একাডেমি", ["Paragraph লেখা", "Email ও আবেদনপত্র", "Caption ও script লেখা", "ভুল নিজে ধরা"]),
  L(20, "Real English World", "আসল ইংরেজির জগৎ", ["ভর্তি অফিসের পূর্ণ সংলাপ", "Meeting-এ মতামত", "Interview-এর প্রস্তুতি", "Chapter 4-এর চূড়ান্ত পরীক্ষা"]),
  L(21, "Complex Grammar", "জটিল ব্যাকরণ", ["Relative clause (who/which)", "Conditionals গভীরে", "Passive-এর সব রূপ", "কঠিন বাক্য ভাঙা"]),
  L(22, "Vocabulary Power", "শব্দভাণ্ডারের শক্তি", ["সবচেয়ে দরকারি ১০০০ word", "Phrasal verb ৫০টা", "Idiom ও প্রবাদ", "এক word-এর অনেক অর্থ"]),
  L(23, "Fluent Conversation", "সাবলীল কথোপকথন", ["না থেমে ২ মিনিট বলা", "হঠাৎ প্রশ্ন সামলানো", "গল্প বলা English-এ", "ভদ্রভাবে দ্বিমত করা"]),
  L(24, "Professional English", "পেশাদার ইংরেজি", ["Presentation দেওয়া", "Report ও হিসাব উপস্থাপন", "আনুষ্ঠানিক চিঠি", "কর্মক্ষেত্রের আত্মবিশ্বাস"]),
  L(25, "Fluency Championship", "সাবলীলতার চ্যাম্পিয়নশিপ", ["পূর্ণাঙ্গ mock test", "শোনা+পড়া+লেখা+বলা", "সময় ধরে practice", "Championship পরীক্ষা"]),
  L(26, "Advanced Grammar", "উন্নত ব্যাকরণ", ["সূক্ষ্ম grammar-এর ফাঁক", "Formal ও informal পার্থক্য", "লেখায় নিখুঁত বাক্য", "নিজের ভুল নিজে ধরা"]),
  L(27, "Vocabulary Legend", "শব্দের কিংবদন্তি", ["উন্নত শব্দভাণ্ডার", "বিষয়ভিত্তিক word (অফিস, প্রযুক্তি)", "Synonym ও antonym", "শব্দের সঠিক জায়গায় ব্যবহার"]),
  L(28, "Critical Reading", "গভীর পাঠ", ["লেখকের উদ্দেশ্য বোঝা", "যুক্তি ও প্রমাণ খোঁজা", "খবর ও প্রবন্ধ বিশ্লেষণ", "নিজের মত গড়া"]),
  L(29, "Public Speaking", "জনসমক্ষে বলা", ["সবার সামনে আত্মবিশ্বাস", "Video-র জন্য বলা", "প্রশ্নোত্তর সামলানো", "নিজের গল্প উপস্থাপন"]),
  L(30, "Ultimate English Master", "চূড়ান্ত ইংরেজি মাস্টার", ["সব skill-এর মহাপরীক্ষা", "আসল জীবনের সব পরিস্থিতি", "Premium certificate", "English Master সনদ"]),
];

export const levelMeta = (level: number): LevelMeta =>
  LEVELS[level - 1] as LevelMeta;

export const chapterOf = (level: number): Chapter =>
  CHAPTERS[Math.ceil(level / 5) - 1] as Chapter;

