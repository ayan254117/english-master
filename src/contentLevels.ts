// ENGLISH MASTER — Level 6-30-এর পূর্ণ lesson content।
// উৎস: ~/workspace/english-master/content/ch2.json … ch6.json (হুবহু integrate করা)।
// একই content-এর database Google Sheet-এ আছে (Words/Grammar/Levels/Chapters/Lessons/Quiz_Bank/Exam_Bank);
// app সরাসরি sheet পড়ে না — এই bundled copy থেকে lesson চলে, progress app-এ save হয়।
// 2026-12-17 audit fix: প্রতিটা vocabulary-তে বাংলা উচ্চারণ (pronunciation), grammar-এ pattern,
// examples একই schema-তে ({en, bn}), answer index balance (option shuffle-এর পাশাপাশি source-এও),
// আর তিনটি ভুল প্রশ্ন সংশোধন (L14 Rice passive, L18 school where, L21 an honest)।

export interface RawMCQ { q: string; options: string[]; answer: number }
export interface RawPrompt { prompt: string; model: string }
export interface RawLevel {
  level: number;
  title: string;
  objectives: string[];
  teacherLesson: string;
  vocabulary: { word: string; bangla: string; type: string; pronunciation: string; example: string; exampleBangla: string }[];
  grammar: { title: string; ruleBangla: string; pattern: string; examples: { en: string; bn: string }[] };
  listening: { script: string; questions: RawMCQ[] };
  speaking: { task: string; modelAnswer: string; phrases: string[] };
  reading: { passage: string; questions: RawMCQ[] };
  writing: { task: string; modelAnswer: string };
  quiz: RawMCQ[];
  revision: string[];
  examBank: {
    vocabulary: RawMCQ[]; grammar: RawMCQ[]; listening: RawMCQ[]; reading: RawMCQ[];
    writing: RawPrompt[]; speaking: RawPrompt[];
  };
}

export const RAW_LEVELS_6_30: RawLevel[] = [
 {
  "level": 6,
  "title": "Parts of Speech",
  "objectives": [
   "আটটি Parts of Speech-এর নাম ও কাজ বাংলায় বুঝতে পারবে।",
   "একটি বাক্যে noun, verb, adjective, adverb ও preposition চিনতে পারবে।",
   "নিজের সম্পর্কে বলতে গিয়ে সঠিক ধরনের শব্দ বেছে বাক্য বানাতে পারবে।"
  ],
  "teacherLesson": "ইংরেজিতে প্রতিটা শব্দ বাক্যে একটা কাজ করে। এই কাজ অনুযায়ী শব্দকে আট ভাগে ভাগ করা হয় — এগুলোই Parts of Speech। Noun হলো কোনো ব্যক্তি, জায়গা, জিনিস বা ভাবের নাম: teacher, Dhaka, book, happiness। Pronoun noun-এর বদলে বসে: I, you, he, she, it, we, they। Verb কাজ বা অবস্থা বোঝায়: run, eat, is, decide। Adjective noun-কে বর্ণনা করে: a beautiful garden, an honest boy।\n\nAdverb verb-কে বর্ণনা করে — কীভাবে, কখন বা কতটা: She speaks slowly. He came yesterday. Preposition noun বা pronoun-এর সঙ্গে বাক্যের অন্য অংশের সম্পর্ক দেখায়: on the table, under the tree, between two chairs। Conjunction দুটি শব্দ বা বাক্যাংশ জোড়া দেয়: and, but, because, so। Interjection হঠাৎ অনুভূতি প্রকাশ করে: Wow! Oh! Alas!\n\nএকটা উদাহরণ দেখো: 'The honest teacher speaks slowly and kindly.' এখানে teacher = noun, honest = adjective, speaks = verb, slowly/kindly = adverb, and = conjunction। আরেকটা: 'Wow! She put the book under the table because it was heavy.' এখানে Wow = interjection, she/it = pronoun, put = verb, under = preposition, because = conjunction, heavy = adjective।\n\nমনে রাখবে, একই শব্দ বাক্য অনুযায়ী ভিন্ন ভূমিকা নিতে পারে। যেমন 'play' কখনো verb (They play cricket), কখনো noun (We watched a play)। তাই শব্দ মুখস্থ না করে বাক্যে তার কাজ দেখে চেনার অভ্যাস করো। এই দক্ষতাই পরের সব grammar-এর ভিত্তি।",
  "vocabulary": [
   {
    "word": "journey",
    "bangla": "ভ্রমণ",
    "type": "noun",
    "example": "Our journey to Cox's Bazar was long but enjoyable.",
    "exampleBangla": "কক্সবাজারে আমাদের ভ্রমণ লম্বা হলেও উপভোগ্য ছিল।",
    "pronunciation": "জার্নি"
   },
   {
    "word": "honest",
    "bangla": "সৎ",
    "type": "adjective",
    "example": "An honest student never copies in the exam.",
    "exampleBangla": "একজন সৎ ছাত্র পরীক্ষায় কখনো নকল করে না।",
    "pronunciation": "অনেস্ট"
   },
   {
    "word": "decide",
    "bangla": "সিদ্ধান্ত নেওয়া",
    "type": "verb",
    "example": "We must decide today.",
    "exampleBangla": "আমাদের আজই সিদ্ধান্ত নিতে হবে।",
    "pronunciation": "ডিসাইড"
   },
   {
    "word": "slowly",
    "bangla": "ধীরে ধীরে",
    "type": "adverb",
    "example": "The old man walks slowly.",
    "exampleBangla": "বৃদ্ধ লোকটি ধীরে ধীরে হাঁটেন।",
    "pronunciation": "স্লোলি"
   },
   {
    "word": "between",
    "bangla": "মাঝখানে",
    "type": "preposition",
    "example": "The shop is between the bank and the school.",
    "exampleBangla": "দোকানটি ব্যাংক ও স্কুলের মাঝখানে।",
    "pronunciation": "বিটউইন"
   },
   {
    "word": "because",
    "bangla": "কারণ",
    "type": "conjunction",
    "example": "I stayed home because I was ill.",
    "exampleBangla": "আমি বাড়িতে ছিলাম কারণ আমি অসুস্থ ছিলাম।",
    "pronunciation": "বিকজ"
   },
   {
    "word": "happiness",
    "bangla": "সুখ",
    "type": "noun",
    "example": "Happiness comes from a kind heart.",
    "exampleBangla": "সুখ আসে দয়ালু মন থেকে।",
    "pronunciation": "হ্যাপিনেস"
   },
   {
    "word": "carefully",
    "bangla": "সতর্কভাবে",
    "type": "adverb",
    "example": "Read the question carefully.",
    "exampleBangla": "প্রশ্নটি সতর্কভাবে পড়ো।",
    "pronunciation": "কেয়ারফুলি"
   },
   {
    "word": "beautiful",
    "bangla": "সুন্দর",
    "type": "adjective",
    "example": "Dhaka has many beautiful parks.",
    "exampleBangla": "ঢাকায় অনেক সুন্দর পার্ক আছে।",
    "pronunciation": "বিউটিফুল"
   },
   {
    "word": "under",
    "bangla": "নিচে",
    "type": "preposition",
    "example": "The cat is sleeping under the chair.",
    "exampleBangla": "বিড়ালটি চেয়ারের নিচে ঘুমাচ্ছে।",
    "pronunciation": "আন্ডার"
   }
  ],
  "grammar": {
   "title": "বাক্যে শব্দের কাজ চেনা (Identifying Parts of Speech)",
   "ruleBangla": "শব্দের অর্থ নয়, বাক্যে তার কাজ দেখে ভাগ ঠিক করো: নাম হলে noun, নামের বদলে pronoun, কাজ হলে verb, noun-এর বর্ণনা adjective, verb-এর বর্ণনা adverb, সম্পর্ক বোঝালে preposition, জোড়া দিলে conjunction, হঠাৎ অনুভূতি হলে interjection।",
   "examples": [
    {
     "en": "Rahim reads a story book every night.",
     "bn": "Rahim/book/night = noun, reads = verb, story = adjective-এর মতো বর্ণনা দিচ্ছে।"
    },
    {
     "en": "She sings beautifully.",
     "bn": "She = pronoun, sings = verb, beautifully = adverb।"
    },
    {
     "en": "The keys are on the table near the door.",
     "bn": "on/near = preposition, keys/table/door = noun।"
    },
    {
     "en": "Oh! I forgot my umbrella, so I got wet.",
     "bn": "Oh = interjection, so = conjunction, forgot/got = verb।"
    }
   ],
   "pattern": "Noun = নাম · Verb = কাজ · Adjective = কেমন · Adverb = কীভাবে/কখন"
  },
  "listening": {
   "script": "Rina is a careful student. Every morning she walks quickly to her school. Her school is between a big park and a small river. She carries her books in a blue bag. Wow, she never comes late!",
   "questions": [
    {
     "q": "How does Rina walk to school?",
     "options": [
      "Quickly",
      "Sadly",
      "Quietly",
      "Slowly"
     ],
     "answer": 0
    },
    {
     "q": "Where is her school?",
     "options": [
      "Behind a market",
      "Between a park and a river",
      "Under a tree",
      "Near the sea"
     ],
     "answer": 1
    },
    {
     "q": "What colour is her bag?",
     "options": [
      "Green",
      "Black",
      "Blue",
      "Red"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "তোমার একজন প্রিয় শিক্ষক বা বন্ধুকে ৫-৬ বাক্যে বর্ণনা করো। অন্তত দুটি adjective ও একটি adverb ব্যবহার করো।",
   "modelAnswer": "My favourite teacher is Mr. Karim. He is kind and honest. He explains every lesson carefully. He speaks slowly so that we can understand. I respect him very much.",
   "phrases": [
    "My favourite teacher is...",
    "He/She is kind and...",
    "He/She always... carefully.",
    "I respect him/her because..."
   ]
  },
  "reading": {
   "passage": "Arif has a small garden behind his house. Every morning he waters the green plants carefully. There are red roses, yellow marigolds and a tall mango tree in the garden. Birds sing sweetly in the tree, and butterflies fly happily over the flowers. Arif sits on a wooden chair and reads his English book there. He feels calm and fresh in the garden. On Fridays, his little sister helps him, and they clean the garden together. Arif loves his garden because it makes his home beautiful and peaceful.",
   "questions": [
    {
     "q": "Where is Arif's garden?",
     "options": [
      "Near a river",
      "On the roof",
      "In front of his school",
      "Behind his house"
     ],
     "answer": 3
    },
    {
     "q": "What does Arif do in the garden?",
     "options": [
      "He reads his English book",
      "He sleeps all day",
      "He plays football",
      "He cooks rice"
     ],
     "answer": 0
    },
    {
     "q": "Who helps Arif on Fridays?",
     "options": [
      "His teacher",
      "His little sister",
      "His neighbour",
      "His father"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "তোমার ঘর বা পড়ার টেবিল নিয়ে ৬-৮ বাক্য লেখো। adjective, adverb ও preposition ব্যবহার করো।",
   "modelAnswer": "My study table is near the window. There is a small lamp on the table. My English books are under the lamp. I keep my pens in a blue box. I study quietly every evening. My room is clean and peaceful, so I can learn happily."
  },
  "quiz": [
   {
    "q": "Which word is a noun?",
    "options": [
     "under",
     "quickly",
     "happiness",
     "beautiful"
    ],
    "answer": 2
   },
   {
    "q": "In 'She runs fast', 'fast' is a/an —",
    "options": [
     "pronoun",
     "noun",
     "verb",
     "adverb"
    ],
    "answer": 3
   },
   {
    "q": "'The book is on the desk.' The word 'on' is a —",
    "options": [
     "preposition",
     "conjunction",
     "adjective",
     "interjection"
    ],
    "answer": 0
   },
   {
    "q": "Which word is an adjective?",
    "options": [
     "decide",
     "honest",
     "slowly",
     "because"
    ],
    "answer": 1
   },
   {
    "q": "In 'Wow! What a goal!', 'Wow' is a/an —",
    "options": [
     "verb",
     "noun",
     "interjection",
     "adverb"
    ],
    "answer": 2
   },
   {
    "q": "'I stayed home because it rained.' The word 'because' is a —",
    "options": [
     "preposition",
     "noun",
     "pronoun",
     "conjunction"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "আটটি Parts of Speech: noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection।",
   "Adjective noun-কে, adverb verb-কে বর্ণনা করে — এই পার্থক্যটা সবচেয়ে জরুরি।",
   "Preposition সম্পর্ক দেখায় (on, under, between), conjunction জোড়া দেয় (and, but, because)।",
   "একই শব্দ বাক্য অনুযায়ী ভিন্ন ভূমিকা নিতে পারে, তাই বাক্যে কাজ দেখে চেনো।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the Bangla meaning of 'journey'?",
     "options": [
      "ভ্রমণ",
      "বই",
      "বন্ধু",
      "বাড়ি"
     ],
     "answer": 0
    },
    {
     "q": "Which word means 'সৎ'?",
     "options": [
      "happy",
      "honest",
      "hungry",
      "heavy"
     ],
     "answer": 1
    },
    {
     "q": "Choose the correct meaning of 'carefully'.",
     "options": [
      "তাড়াতাড়ি",
      "জোরে",
      "সতর্কভাবে",
      "চুপচাপ"
     ],
     "answer": 2
    },
    {
     "q": "'Between' means —",
     "options": [
      "পাশে",
      "দূরে",
      "উপরে",
      "মাঝখানে"
     ],
     "answer": 3
    },
    {
     "q": "Which word means 'সিদ্ধান্ত নেওয়া'?",
     "options": [
      "decide",
      "deliver",
      "depend",
      "describe"
     ],
     "answer": 0
    },
    {
     "q": "What is the meaning of 'happiness'?",
     "options": [
      "রাগ",
      "সুখ",
      "ভয়",
      "দুঃখ"
     ],
     "answer": 1
    },
    {
     "q": "'Slowly' is the opposite of —",
     "options": [
      "kindly",
      "sadly",
      "quickly",
      "quietly"
     ],
     "answer": 2
    },
    {
     "q": "Which sentence uses 'beautiful' correctly?",
     "options": [
      "He runs beautiful.",
      "They beautiful play.",
      "She sings beautiful.",
      "It is a beautiful flower."
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "In 'The tall boy plays football', 'tall' is a/an —",
     "options": [
      "adjective",
      "verb",
      "adverb",
      "noun"
     ],
     "answer": 0
    },
    {
     "q": "Which word is a pronoun?",
     "options": [
      "table",
      "they",
      "quickly",
      "and"
     ],
     "answer": 1
    },
    {
     "q": "In 'Birds fly over the river', 'over' is a —",
     "options": [
      "verb",
      "noun",
      "preposition",
      "conjunction"
     ],
     "answer": 2
    },
    {
     "q": "Choose the verb: 'My mother ___ rice every day.'",
     "options": [
      "cook",
      "cooking rice",
      "cookedly",
      "cooks"
     ],
     "answer": 3
    },
    {
     "q": "In 'He speaks English well', 'well' is a/an —",
     "options": [
      "adverb",
      "noun",
      "pronoun",
      "adjective"
     ],
     "answer": 0
    },
    {
     "q": "Which is a conjunction?",
     "options": [
      "wow",
      "but",
      "under",
      "she"
     ],
     "answer": 1
    },
    {
     "q": "In 'Alas! The old man died', 'Alas' is a/an —",
     "options": [
      "noun",
      "verb",
      "interjection",
      "adjective"
     ],
     "answer": 2
    },
    {
     "q": "Which word is a noun in 'Kindness makes us happy'?",
     "options": [
      "us",
      "makes",
      "happy",
      "kindness"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "Listen: 'Nabil is a good player. He plays cricket every Friday.' When does Nabil play cricket?",
     "options": [
      "Every Friday",
      "Every Sunday",
      "At night",
      "Every day"
     ],
     "answer": 0
    },
    {
     "q": "Listen: 'The cat jumped over the wall quickly.' How did the cat jump?",
     "options": [
      "Slowly",
      "Quickly",
      "Quietly",
      "Sadly"
     ],
     "answer": 1
    },
    {
     "q": "Listen: 'Sara put her pen in the red bag.' Where is the pen?",
     "options": [
      "On the table",
      "Under the chair",
      "In the red bag",
      "Near the door"
     ],
     "answer": 2
    },
    {
     "q": "Listen: 'My father works in a bank near our house.' Where does his father work?",
     "options": [
      "In a shop",
      "In a hospital",
      "In a school",
      "In a bank"
     ],
     "answer": 3
    },
    {
     "q": "Listen: 'Wow! The baby is smiling at me.' How does the speaker feel?",
     "options": [
      "Surprised and happy",
      "Tired",
      "Hungry",
      "Angry"
     ],
     "answer": 0
    },
    {
     "q": "Listen: 'We stayed inside because it was raining heavily.' Why did they stay inside?",
     "options": [
      "It was hot",
      "It was raining",
      "It was dark",
      "They were ill"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'Tania has a white cat. It sleeps under her bed and drinks milk happily.' What colour is the cat?",
     "options": [
      "Grey",
      "Black",
      "White",
      "Brown"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'Tania has a white cat. It sleeps under her bed.' Where does the cat sleep?",
     "options": [
      "Near the door",
      "In the garden",
      "On the bed",
      "Under the bed"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'Imran reads story books because he loves adventure.' Why does Imran read story books?",
     "options": [
      "He loves adventure",
      "He has an exam",
      "His teacher forces him",
      "He cannot sleep"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'The library is quiet and clean. Students read there carefully.' How is the library?",
     "options": [
      "Noisy and dirty",
      "Quiet and clean",
      "Small and dark",
      "Hot and crowded"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'Rafi and his brother play football together every evening.' When do they play?",
     "options": [
      "At noon",
      "Every morning",
      "Every evening",
      "On Fridays only"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write 5 sentences about your best friend using adjectives.",
     "model": "My best friend is Hasan. He is kind, honest and helpful. He studies carefully and speaks politely. We play together every evening. I am lucky to have such a good friend."
    },
    {
     "prompt": "Write 5 sentences about your school bag and the things in it. Use prepositions.",
     "model": "My school bag is blue and strong. My books are inside the bag. A pen box is on the books. My water bottle is beside the bag. I carry it carefully to school."
    },
    {
     "prompt": "Write 5 sentences about a place you like. Use adjectives and adverbs.",
     "model": "I like the park near my house. It has tall trees and beautiful flowers. Birds sing sweetly there. I walk slowly and feel calm. It is a peaceful place."
    },
    {
     "prompt": "Write 5 sentences about your daily morning using verbs and adverbs.",
     "model": "I wake up early every morning. I brush my teeth carefully. Then I eat breakfast quickly. I read English for ten minutes. Finally, I go to school happily."
    }
   ],
   "speaking": [
    {
     "prompt": "Describe your mother or father in 4-5 sentences.",
     "model": "My mother is kind and caring. She cooks delicious food for us. She works carefully all day. I love and respect her very much."
    },
    {
     "prompt": "Talk about your favourite game for 30 seconds.",
     "model": "My favourite game is cricket. I play it with my friends every Friday. I bat carefully and run quickly. Cricket keeps me healthy and happy."
    },
    {
     "prompt": "Describe your classroom in 4-5 sentences.",
     "model": "My classroom is big and clean. There is a board on the wall. Our teacher's table is near the door. We sit quietly and learn happily."
    },
    {
     "prompt": "Say what you do in the evening, using adverbs.",
     "model": "In the evening I study English carefully. Then I read a story book slowly. I eat dinner with my family happily. Finally, I go to bed early."
    }
   ]
  }
 },
 {
  "level": 7,
  "title": "Article Master",
  "objectives": [
   "a, an ও the-এর ব্যবহারের নিয়ম বাংলায় ব্যাখ্যা করতে পারবে।",
   "vowel sound দেখে a নাকি an হবে তা ঠিক করতে পারবে, শুধু বানান দেখে নয়।",
   "কোথায় article বসে না (zero article) তা চিনে ভুল এড়াতে পারবে।"
  ],
  "teacherLesson": "Article হলো noun-এর আগে বসা ছোট শব্দ: a, an, the। 'A' ও 'an' বসে অনির্দিষ্ট একটি জিনিসের আগে: I saw a dog. She is a teacher. কোন dog বা কোন teacher তা নির্দিষ্ট নয়, যেকোনো একজন। কিন্তু যখন দুজনেই জানে কোনটির কথা বলা হচ্ছে, তখন 'the' বসে: I saw a dog. The dog was black. প্রথম বাক্যে a dog (নতুন তথ্য), দ্বিতীয় বাক্যে the dog (আগেই পরিচিত)।\n\nA নাকি an — তা ঠিক হয় পরের শব্দের উচ্চারণের প্রথম ধ্বনি দিয়ে, বানান দিয়ে নয়। Vowel sound (অ, আ, ই, উ, এ-জাতীয়) হলে an: an apple, an egg, an umbrella, an hour (hour-এর h উচ্চারিত হয় না)। Consonant sound হলে a: a book, a university (university শুরু হয় 'ইউ' ধ্বনি দিয়ে, তাই a), a one-eyed man ('ওয়া' ধ্বনি)। এই দুটি ব্যতিক্রম পরীক্ষায় বারবার আসে।\n\nThe বসে আরও কিছু জায়গায়: পৃথিবীতে একটাই এমন জিনিসের আগে (the sun, the moon, the earth), নদী-সমুদ্র-পর্বতমালার নামের আগে (the Padma, the Bay of Bengal, the Himalayas), superlative-এর আগে (the best student, the tallest building), এবং ordinal number-এর আগে (the first day, the second chapter)।\n\nকিছু জায়গায় article বসেই না — এটাকে zero article বলে। সাধারণ অর্থে plural noun (Dogs are loyal), uncountable noun (Water is life. I love music), ভাষা ও বিষয়ের নাম (English, mathematics), খাবারের নাম (We eat breakfast at 7), খেলার নাম (play cricket/football) এবং বেশিরভাগ দেশ-শহরের নামের (Bangladesh, Dhaka) আগে article বসে না। পেশার আগে a/an বসে মনে রাখো: He is a doctor. She wants to be an engineer।",
  "vocabulary": [
   {
    "word": "umbrella",
    "bangla": "ছাতা",
    "type": "noun",
    "example": "Take an umbrella; it may rain.",
    "exampleBangla": "একটা ছাতা নাও; বৃষ্টি হতে পারে।",
    "pronunciation": "আমব্রেলা"
   },
   {
    "word": "hour",
    "bangla": "ঘণ্টা",
    "type": "noun",
    "example": "We waited for an hour.",
    "exampleBangla": "আমরা এক ঘণ্টা অপেক্ষা করেছিলাম।",
    "pronunciation": "আওয়ার"
   },
   {
    "word": "university",
    "bangla": "বিশ্ববিদ্যালয়",
    "type": "noun",
    "example": "She studies at a university in Dhaka.",
    "exampleBangla": "সে ঢাকার একটি বিশ্ববিদ্যালয়ে পড়ে।",
    "pronunciation": "ইউনিভার্সিটি"
   },
   {
    "word": "engineer",
    "bangla": "প্রকৌশলী",
    "type": "noun",
    "example": "My brother is an engineer.",
    "exampleBangla": "আমার ভাই একজন প্রকৌশলী।",
    "pronunciation": "ইঞ্জিনিয়ার"
   },
   {
    "word": "river",
    "bangla": "নদী",
    "type": "noun",
    "example": "The Padma is a big river.",
    "exampleBangla": "পদ্মা একটি বড় নদী।",
    "pronunciation": "রিভার"
   },
   {
    "word": "breakfast",
    "bangla": "সকালের নাস্তা",
    "type": "noun",
    "example": "We eat breakfast at seven.",
    "exampleBangla": "আমরা সাতটায় সকালের নাস্তা খাই।",
    "pronunciation": "ব্রেকফাস্ট"
   },
   {
    "word": "music",
    "bangla": "সংগীত",
    "type": "noun",
    "example": "I love music very much.",
    "exampleBangla": "আমি সংগীত খুব ভালোবাসি।",
    "pronunciation": "মিউজিক"
   },
   {
    "word": "doctor",
    "bangla": "চিকিৎসক",
    "type": "noun",
    "example": "He wants to be a doctor.",
    "exampleBangla": "সে চিকিৎসক হতে চায়।",
    "pronunciation": "ডক্টর"
   },
   {
    "word": "apple",
    "bangla": "আপেল",
    "type": "noun",
    "example": "She eats an apple every day.",
    "exampleBangla": "সে প্রতিদিন একটি আপেল খায়।",
    "pronunciation": "অ্যাপল"
   },
   {
    "word": "sun",
    "bangla": "সূর্য",
    "type": "noun",
    "example": "The sun rises in the east.",
    "exampleBangla": "সূর্য পূর্ব দিকে ওঠে।",
    "pronunciation": "সান"
   }
  ],
  "grammar": {
   "title": "a / an / the / zero article",
   "ruleBangla": "অনির্দিষ্ট একটি হলে a/an (vowel sound-এর আগে an), নির্দিষ্ট বা একমাত্র হলে the, আর সাধারণ plural/uncountable, ভাষা, খাবার, খেলা ও বেশিরভাগ জায়গার নামের আগে কোনো article নয়।",
   "examples": [
    {
     "en": "I bought a pen. The pen is blue.",
     "bn": "প্রথমে অনির্দিষ্ট a pen, পরে পরিচিত বলে the pen।"
    },
    {
     "en": "She is an honest girl and a university student.",
     "bn": "honest-এ vowel sound তাই an; university-তে 'ইউ' ধ্বনি তাই a।"
    },
    {
     "en": "The sun gives us light and heat.",
     "bn": "পৃথিবীতে একটাই, তাই the sun।"
    },
    {
     "en": "We play football and listen to music after breakfast.",
     "bn": "খেলা, music ও breakfast-এর আগে article বসে না।"
    }
   ],
   "pattern": "a/an + অনির্দিষ্ট একটা · the + পরিচিত/নির্দিষ্ট · zero article + সাধারণ অর্থে"
  },
  "listening": {
   "script": "Yesterday I went to a market near my house. I bought an umbrella and a notebook. The umbrella was green, and the notebook had a picture of a river on it. On my way home, I met an old friend. We drank tea together for an hour.",
   "questions": [
    {
     "q": "What did the speaker buy?",
     "options": [
      "An umbrella and a notebook",
      "A shirt and shoes",
      "Rice and fish",
      "A bag and a pen"
     ],
     "answer": 0
    },
    {
     "q": "What colour was the umbrella?",
     "options": [
      "Red",
      "Green",
      "Black",
      "Blue"
     ],
     "answer": 1
    },
    {
     "q": "How long did they drink tea together?",
     "options": [
      "Ten minutes",
      "Half an hour",
      "An hour",
      "Two hours"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "তুমি বড় হয়ে কী হতে চাও এবং কেন — a/an ঠিকমতো ব্যবহার করে ৫ বাক্যে বলো।",
   "modelAnswer": "I want to be an engineer in the future. An engineer builds bridges and buildings. I love mathematics and science. I study at a good school now. One day I will work for my country, Bangladesh.",
   "phrases": [
    "I want to be a/an...",
    "A/An ... helps people by...",
    "I study at a...",
    "In the future, I will..."
   ]
  },
  "reading": {
   "passage": "Last Friday, Tanvir visited a zoo with his cousin. At the gate, he bought a ticket and a map of the zoo. First, they saw an elephant near a big tree. The elephant was eating leaves slowly. Then they watched a tiger in a cage. The tiger looked strong and beautiful. Tanvir took a photo of a monkey with a banana. At noon, they sat under a tree and ate lunch. It was a happy day, and Tanvir promised to visit the zoo again with his family.",
   "questions": [
    {
     "q": "Who went to the zoo with Tanvir?",
     "options": [
      "His teacher",
      "His father",
      "His sister",
      "His cousin"
     ],
     "answer": 3
    },
    {
     "q": "What was the elephant doing?",
     "options": [
      "Eating leaves",
      "Running",
      "Sleeping",
      "Drinking water"
     ],
     "answer": 0
    },
    {
     "q": "What did Tanvir photograph?",
     "options": [
      "An elephant",
      "A monkey with a banana",
      "A bird",
      "A tiger"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "গতকাল তুমি যা কিনেছ বা দেখেছ তা নিয়ে ৬ বাক্য লেখো। a/an দিয়ে শুরু করে পরে the ব্যবহার করো।",
   "modelAnswer": "Yesterday I bought a story book from a shop. The book has a beautiful cover. There is a picture of the moon on it. I also saw an old man near the shop. The man was selling flowers. I bought a rose for my mother."
  },
  "quiz": [
   {
    "q": "She is ___ honest girl.",
    "options": [
     "no article",
     "a",
     "an",
     "the"
    ],
    "answer": 2
   },
   {
    "q": "He studies at ___ university.",
    "options": [
     "no article",
     "an",
     "the",
     "a"
    ],
    "answer": 3
   },
   {
    "q": "___ sun rises in the east.",
    "options": [
     "The",
     "No article",
     "A",
     "An"
    ],
    "answer": 0
   },
   {
    "q": "We play ___ football every Friday.",
    "options": [
     "the",
     "no article",
     "a",
     "an"
    ],
    "answer": 1
   },
   {
    "q": "I waited for ___ hour.",
    "options": [
     "no article",
     "a",
     "an",
     "the"
    ],
    "answer": 2
   },
   {
    "q": "Rahim is ___ best student in our class.",
    "options": [
     "no article",
     "a",
     "an",
     "the"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "অনির্দিষ্ট একটি = a/an; নির্দিষ্ট বা আগে বলা জিনিস = the।",
   "A/an ঠিক হয় ধ্বনি দিয়ে: an hour, an honest man, কিন্তু a university, a one-eyed man।",
   "The বসে: the sun, the Padma, the best, the first।",
   "Article বসে না: music, breakfast, football, English, Bangladesh (সাধারণ অর্থে)।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the Bangla meaning of 'umbrella'?",
     "options": [
      "ছাতা",
      "জুতা",
      "টুপি",
      "ব্যাগ"
     ],
     "answer": 0
    },
    {
     "q": "Which word means 'প্রকৌশলী'?",
     "options": [
      "teacher",
      "engineer",
      "driver",
      "doctor"
     ],
     "answer": 1
    },
    {
     "q": "'Breakfast' is eaten in the —",
     "options": [
      "night",
      "afternoon",
      "morning",
      "evening"
     ],
     "answer": 2
    },
    {
     "q": "Which word means 'নদী'?",
     "options": [
      "sea",
      "pond",
      "lake",
      "river"
     ],
     "answer": 3
    },
    {
     "q": "An 'hour' has — minutes.",
     "options": [
      "60",
      "100",
      "24",
      "30"
     ],
     "answer": 0
    },
    {
     "q": "Which sentence is correct?",
     "options": [
      "She is a engineer.",
      "She is an engineer.",
      "She is engineer.",
      "She is the engineer a."
     ],
     "answer": 1
    },
    {
     "q": "What does 'university' mean in Bangla?",
     "options": [
      "স্কুল",
      "কলেজ",
      "বিশ্ববিদ্যালয়",
      "লাইব্রেরি"
     ],
     "answer": 2
    },
    {
     "q": "Choose the correct sentence.",
     "options": [
      "I love a music.",
      "I love an music.",
      "I love the music always.",
      "I love music."
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "He is ___ one-eyed man.",
     "options": [
      "a",
      "an",
      "the",
      "no article"
     ],
     "answer": 0
    },
    {
     "q": "Dhaka is ___ capital of Bangladesh.",
     "options": [
      "an",
      "the",
      "no article",
      "a"
     ],
     "answer": 1
    },
    {
     "q": "She wants to be ___ doctor.",
     "options": [
      "the",
      "no article",
      "a",
      "an"
     ],
     "answer": 2
    },
    {
     "q": "___ Padma is a big river.",
     "options": [
      "No article",
      "A",
      "An",
      "The"
     ],
     "answer": 3
    },
    {
     "q": "I speak ___ English at school.",
     "options": [
      "no article",
      "a",
      "an",
      "the"
     ],
     "answer": 0
    },
    {
     "q": "This is ___ apple. ___ apple is sweet.",
     "options": [
      "a / The",
      "an / The",
      "the / A",
      "an / A"
     ],
     "answer": 1
    },
    {
     "q": "He came here ___ hour ago.",
     "options": [
      "no article",
      "a",
      "an",
      "the"
     ],
     "answer": 2
    },
    {
     "q": "Water is essential for life. Here 'water' takes —",
     "options": [
      "a",
      "an",
      "the",
      "no article"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "Listen: 'I saw an elephant at the zoo. The elephant was huge.' What did he see first?",
     "options": [
      "An elephant",
      "A monkey",
      "A lion",
      "A tiger"
     ],
     "answer": 0
    },
    {
     "q": "Listen: 'She is a teacher at a primary school.' What is her job?",
     "options": [
      "Nurse",
      "Teacher",
      "Engineer",
      "Doctor"
     ],
     "answer": 1
    },
    {
     "q": "Listen: 'We eat breakfast at seven every day.' When do they eat breakfast?",
     "options": [
      "At noon",
      "At six",
      "At seven",
      "At eight"
     ],
     "answer": 2
    },
    {
     "q": "Listen: 'The moon looks beautiful tonight.' What looks beautiful?",
     "options": [
      "A cloud",
      "The sun",
      "A star",
      "The moon"
     ],
     "answer": 3
    },
    {
     "q": "Listen: 'He bought a pen and an eraser.' What did he buy?",
     "options": [
      "A pen and an eraser",
      "A book and a bag",
      "A ruler and a pencil",
      "Paper and glue"
     ],
     "answer": 0
    },
    {
     "q": "Listen: 'My brother plays cricket on Fridays.' When does he play cricket?",
     "options": [
      "On Mondays",
      "On Fridays",
      "Every day",
      "At night"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'Mina bought a dress. The dress was pink and pretty.' What colour was the dress?",
     "options": [
      "White",
      "Blue",
      "Pink",
      "Green"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'The Himalayas are the highest mountains in the world.' The Himalayas are —",
     "options": [
      "lakes",
      "forests",
      "rivers",
      "mountains"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'He is an honest boy. Everyone trusts him.' Why does everyone trust him?",
     "options": [
      "He is honest",
      "He is tall",
      "He is funny",
      "He is rich"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'We had rice for lunch. After lunch we played football.' What did they do after lunch?",
     "options": [
      "Studied",
      "Played football",
      "Went home",
      "Slept"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'This is the first chapter of the book.' Which chapter is it?",
     "options": [
      "The last",
      "The second",
      "The first",
      "The tenth"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write 5 sentences about a shop you visited. Use a/an and the correctly.",
     "model": "Yesterday I went to a small shop near my house. I bought a notebook and an eraser. The notebook was blue. The shopkeeper was an old man. He smiled and thanked me."
    },
    {
     "prompt": "Write 5 sentences about your dream job. Use a/an before the job name.",
     "model": "I want to be a teacher. A teacher helps students learn new things. I love English and mathematics. I study hard every day. One day I will teach in a school in my village."
    },
    {
     "prompt": "Write 5 sentences about the sun, the moon and nature.",
     "model": "The sun rises in the east every morning. It gives us light and heat. At night, the moon shines in the sky. Stars look beautiful beside the moon. Nature is a great gift for us."
    },
    {
     "prompt": "Write 5 sentences about your breakfast and morning habits. Remember: no article before breakfast.",
     "model": "I wake up early in the morning. I wash my face and brush my teeth. Then I eat breakfast with my family. After breakfast, I read English for some time. Finally, I go to school."
    }
   ],
   "speaking": [
    {
     "prompt": "Talk about a place you visited. Use a/an first, then the.",
     "model": "Last month I visited a park with my family. The park had a big lake. We saw a boat on the lake. The boat was red and beautiful. We enjoyed the day very much."
    },
    {
     "prompt": "Introduce your family members and their jobs using a/an.",
     "model": "My father is a farmer. My mother is a housewife. My elder brother is an engineer. My sister is a student. We are a happy family."
    },
    {
     "prompt": "Describe an animal you saw, using a/an and the.",
     "model": "I saw an elephant at the zoo. The elephant was very big. It had a long trunk. The elephant ate leaves and bananas. I took a photo of it."
    },
    {
     "prompt": "Say what you eat and play every day. Use zero article where needed.",
     "model": "I eat breakfast at seven. I eat rice and vegetables for lunch. In the afternoon, I play football with my friends. At night, I listen to music before sleeping."
    }
   ]
  }
 },
 {
  "level": 8,
  "title": "Present Tense",
  "objectives": [
   "Present Simple দিয়ে অভ্যাস ও চিরন্তন সত্য বলতে পারবে, he/she-এর সঙ্গে verb-এ s/es যোগসহ।",
   "Present Continuous দিয়ে এখন চলমান কাজ বর্ণনা করতে পারবে।",
   "Present Perfect দিয়ে just/already/ever/never/since/for ব্যবহার করে অভিজ্ঞতা বলতে পারবে।"
  ],
  "teacherLesson": "Present Tense-এর তিনটি প্রধান রূপ এই level-এ শিখবে। প্রথমটি Present Simple: অভ্যাস, রুটিন আর চিরন্তন সত্যের জন্য। I/you/we/they-এর সঙ্গে verb-এর মূল রূপ (I play, they go), কিন্তু he/she/it বা একজনের নামের সঙ্গে verb-এ s বা es যোগ হয়: He plays, She watches, The sun rises. Always, usually, often, every day — এই শব্দগুলো Present Simple-এর সংকেত। প্রশ্ন ও না-বোধকে do/does আসে: Does he play? He does not play. খেয়াল করো, does এলে মূল verb-এ আর s থাকে না।\n\nদ্বিতীয়টি Present Continuous: ঠিক এখন চলছে এমন কাজের জন্য। গঠন: am/is/are + verb-ing। I am reading now. She is cooking. They are playing. Now, at this moment, Look!, Listen! — এগুলো এর সংকেত। তবে know, love, want, believe-এর মতো অবস্থা বোঝানো verb সাধারণত continuous হয় না: I know him (I am knowing him নয়)।\n\nতৃতীয়টি Present Perfect: অতীতে ঘটেছে কিন্তু ফল এখনো আছে, বা জীবনের অভিজ্ঞতা বোঝাতে। গঠন: have/has + verb-এর past participle (V3)। I have finished my homework. She has visited Cox's Bazar. সংকেত শব্দ: just, already, yet, ever, never, since, for। Since বসে নির্দিষ্ট সময়ের আগে (since 2020, since morning), for বসে সময়ের ব্যাপ্তির আগে (for two years, for three days)।\n\nতিনটির পার্থক্য একসঙ্গে দেখো: 'He reads English every day' (অভ্যাস)। 'He is reading English now' (এখন চলছে)। 'He has read this book already' (কাজ শেষ, ফল আছে)। কোনটা ব্যবহার করবে তা ঠিক করে সময়ের ভাব — অভ্যাস, চলমান, নাকি সম্পন্ন।",
  "vocabulary": [
   {
    "word": "usually",
    "bangla": "সাধারণত",
    "type": "adverb",
    "example": "I usually wake up at six.",
    "exampleBangla": "আমি সাধারণত ছয়টায় ঘুম থেকে উঠি।",
    "pronunciation": "ইউজুয়ালি"
   },
   {
    "word": "routine",
    "bangla": "দৈনন্দিন কাজের ধারা",
    "type": "noun",
    "example": "My daily routine is very simple.",
    "exampleBangla": "আমার দৈনন্দিন রুটিন খুব সহজ।",
    "pronunciation": "রুটিন"
   },
   {
    "word": "practise",
    "bangla": "অনুশীলন করা",
    "type": "verb",
    "example": "She practises English every day.",
    "exampleBangla": "সে প্রতিদিন ইংরেজি অনুশীলন করে।",
    "pronunciation": "প্র্যাকটিস"
   },
   {
    "word": "already",
    "bangla": "ইতিমধ্যে",
    "type": "adverb",
    "example": "I have already finished my homework.",
    "exampleBangla": "আমি ইতিমধ্যে আমার বাড়ির কাজ শেষ করেছি।",
    "pronunciation": "অলরেডি"
   },
   {
    "word": "since",
    "bangla": "থেকে (নির্দিষ্ট সময়)",
    "type": "preposition",
    "example": "He has lived here since 2020.",
    "exampleBangla": "সে ২০২০ সাল থেকে এখানে বাস করছে।",
    "pronunciation": "সিন্স"
   },
   {
    "word": "habit",
    "bangla": "অভ্যাস",
    "type": "noun",
    "example": "Reading is a good habit.",
    "exampleBangla": "বই পড়া একটি ভালো অভ্যাস।",
    "pronunciation": "হ্যাবিট"
   },
   {
    "word": "arrive",
    "bangla": "পৌঁছানো",
    "type": "verb",
    "example": "The train arrives at nine.",
    "exampleBangla": "ট্রেনটি নয়টায় পৌঁছায়।",
    "pronunciation": "অ্যারাইভ"
   },
   {
    "word": "never",
    "bangla": "কখনোই না",
    "type": "adverb",
    "example": "I have never seen snow.",
    "exampleBangla": "আমি কখনো বরফ দেখিনি।",
    "pronunciation": "নেভার"
   },
   {
    "word": "brush",
    "bangla": "ব্রাশ করা",
    "type": "verb",
    "example": "He brushes his teeth twice a day.",
    "exampleBangla": "সে দিনে দুবার দাঁত ব্রাশ করে।",
    "pronunciation": "ব্রাশ"
   },
   {
    "word": "often",
    "bangla": "প্রায়ই",
    "type": "adverb",
    "example": "We often play in the afternoon.",
    "exampleBangla": "আমরা প্রায়ই বিকেলে খেলি।",
    "pronunciation": "অফেন"
   }
  ],
  "grammar": {
   "title": "Present Simple / Continuous / Perfect",
   "ruleBangla": "অভ্যাসে Present Simple (he/she হলে verb+s/es), এখন চলমান কাজে am/is/are + verb-ing, আর সম্পন্ন কাজ/অভিজ্ঞতায় have/has + V3। Since + নির্দিষ্ট সময়, for + ব্যাপ্তি।",
   "examples": [
    {
     "en": "She goes to school by bus every day.",
     "bn": "অভ্যাস, তাই Present Simple; she বলে goes।"
    },
    {
     "en": "Look! The baby is smiling at you.",
     "bn": "এখন ঘটছে, তাই is + smiling।"
    },
    {
     "en": "I have just finished my lunch.",
     "bn": "just-সহ সম্পন্ন কাজ, তাই have + finished।"
    },
    {
     "en": "They have lived in Dhaka for five years.",
     "bn": "ব্যাপ্তি five years, তাই for; have + lived।"
    }
   ],
   "pattern": "Present Simple: subject + verb(s/es) · Continuous: am/is/are + verb-ing · Perfect: have/has + past participle"
  },
  "listening": {
   "script": "Farhan usually gets up at six in the morning. He brushes his teeth and eats breakfast with his family. Right now, he is reading an English story in his room. He has already finished his homework. In the evening, he often plays football with his friends.",
   "questions": [
    {
     "q": "When does Farhan usually get up?",
     "options": [
      "At six",
      "At seven",
      "At eight",
      "At five"
     ],
     "answer": 0
    },
    {
     "q": "What is he doing right now?",
     "options": [
      "Eating breakfast",
      "Reading a story",
      "Doing homework",
      "Playing football"
     ],
     "answer": 1
    },
    {
     "q": "What has he already finished?",
     "options": [
      "His bath",
      "His lunch",
      "His homework",
      "His game"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "তোমার দৈনন্দিন রুটিন বলো, তারপর এখন তুমি কী করছ এবং আজ ইতিমধ্যে কী শেষ করেছ তাও বলো।",
   "modelAnswer": "I usually wake up at six. I brush my teeth and eat breakfast. Then I go to my office by bus. Right now, I am practising English. I have already finished my morning work.",
   "phrases": [
    "I usually...",
    "Every day I...",
    "Right now, I am...-ing.",
    "I have already..."
   ]
  },
  "reading": {
   "passage": "Sumaiya is a student of class eight. She gets up early and helps her mother in the kitchen. She goes to school at eight and returns home at two. In the afternoon, she does her homework and practises English speaking with her sister. She has learned many new words this year. Right now, she is preparing for a school debate competition. Her teachers say she speaks confidently. Sumaiya believes that daily practice makes a person perfect, so she never wastes her time.",
   "questions": [
    {
     "q": "When does Sumaiya go to school?",
     "options": [
      "At nine",
      "At ten",
      "At seven",
      "At eight"
     ],
     "answer": 3
    },
    {
     "q": "What has she learned this year?",
     "options": [
      "Many new words",
      "Swimming",
      "Drawing",
      "Cooking"
     ],
     "answer": 0
    },
    {
     "q": "What is she preparing for now?",
     "options": [
      "An exam",
      "A debate competition",
      "A picnic",
      "A football match"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "তোমার একজন বন্ধুর দৈনন্দিন জীবন নিয়ে ৭ বাক্য লেখো। Present Simple ও একটি Present Perfect বাক্য ব্যবহার করো।",
   "modelAnswer": "My friend Sakib gets up at dawn every day. He says his prayers and reads the Quran. Then he goes for a morning walk. He works in a shop and helps customers politely. In the evening, he studies English at home. He has improved his speaking a lot this year. I admire his discipline very much."
  },
  "quiz": [
   {
    "q": "She ___ to school every day.",
    "options": [
     "gone",
     "go",
     "goes",
     "going"
    ],
    "answer": 2
   },
   {
    "q": "Look! The children ___ in the field.",
    "options": [
     "play yesterday",
     "plays",
     "is playing",
     "are playing"
    ],
    "answer": 3
   },
   {
    "q": "I have ___ finished my work.",
    "options": [
     "already",
     "ever",
     "since",
     "yet"
    ],
    "answer": 0
   },
   {
    "q": "He has lived here ___ 2019.",
    "options": [
     "from",
     "since",
     "at",
     "for"
    ],
    "answer": 1
   },
   {
    "q": "___ he speak English well?",
    "options": [
     "Has",
     "Do",
     "Does",
     "Is"
    ],
    "answer": 2
   },
   {
    "q": "They ___ in Dhaka for ten years.",
    "options": [
     "is living yesterday",
     "live last year",
     "lives",
     "have lived"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Present Simple = অভ্যাস/সত্য; he/she/it হলে verb-এ s/es, প্রশ্নে does এলে s উঠে যায়।",
   "Present Continuous = am/is/are + verb-ing, এখন চলমান কাজে।",
   "Present Perfect = have/has + V3, just/already/ever/never-এর সঙ্গে।",
   "Since + নির্দিষ্ট সময় (since 2020), for + ব্যাপ্তি (for two years)।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What does 'usually' mean?",
     "options": [
      "সাধারণত",
      "হঠাৎ",
      "দেরিতে",
      "কখনো না"
     ],
     "answer": 0
    },
    {
     "q": "Which word means 'অভ্যাস'?",
     "options": [
      "honour",
      "habit",
      "hobby horse",
      "harvest"
     ],
     "answer": 1
    },
    {
     "q": "'Already' is used to say something is —",
     "options": [
      "forbidden",
      "not started",
      "finished before now",
      "impossible"
     ],
     "answer": 2
    },
    {
     "q": "Which word means 'পৌঁছানো'?",
     "options": [
      "avoid",
      "allow",
      "answer",
      "arrive"
     ],
     "answer": 3
    },
    {
     "q": "'Never' is the opposite of —",
     "options": [
      "always",
      "sometimes",
      "usually",
      "often"
     ],
     "answer": 0
    },
    {
     "q": "Choose the correct sentence.",
     "options": [
      "She practise English daily.",
      "She practises English daily.",
      "She practising English daily.",
      "She practise yesterday."
     ],
     "answer": 1
    },
    {
     "q": "What is a 'routine'?",
     "options": [
      "A school subject",
      "A game",
      "A daily pattern of activities",
      "A type of food"
     ],
     "answer": 2
    },
    {
     "q": "'Often' means —",
     "options": [
      "কখনো না",
      "এখনই",
      "কদাচিৎ",
      "প্রায়ই"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "The sun ___ in the east.",
     "options": [
      "rises",
      "rising",
      "risen",
      "rise"
     ],
     "answer": 0
    },
    {
     "q": "I ___ my homework now. Don't disturb me.",
     "options": [
      "does",
      "am doing",
      "did yesterday",
      "do"
     ],
     "answer": 1
    },
    {
     "q": "She has ___ her lunch just now.",
     "options": [
      "eat",
      "eats",
      "eaten",
      "eating"
     ],
     "answer": 2
    },
    {
     "q": "We have known each other ___ five years.",
     "options": [
      "from",
      "at",
      "since",
      "for"
     ],
     "answer": 3
    },
    {
     "q": "He does not ___ tea.",
     "options": [
      "drink",
      "drinking",
      "drank",
      "drinks"
     ],
     "answer": 0
    },
    {
     "q": "___ you ever visited Saint Martin?",
     "options": [
      "Does",
      "Have",
      "Is",
      "Do"
     ],
     "answer": 1
    },
    {
     "q": "Listen! Someone ___ at the door.",
     "options": [
      "knock",
      "knocks",
      "is knocking",
      "knocked yesterday"
     ],
     "answer": 2
    },
    {
     "q": "My father ___ in a bank. (habit)",
     "options": [
      "working",
      "worked now",
      "work",
      "works"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "Listen: 'Rina gets up at five and reads her books.' When does Rina get up?",
     "options": [
      "At five",
      "At six",
      "At seven",
      "At four"
     ],
     "answer": 0
    },
    {
     "q": "Listen: 'The boys are playing cricket in the field now.' What are the boys doing?",
     "options": [
      "Studying",
      "Playing cricket",
      "Sleeping",
      "Eating"
     ],
     "answer": 1
    },
    {
     "q": "Listen: 'I have just received your letter.' What has he received?",
     "options": [
      "A book",
      "A gift",
      "A letter",
      "A call"
     ],
     "answer": 2
    },
    {
     "q": "Listen: 'She usually drinks tea in the morning.' What does she usually drink?",
     "options": [
      "Juice",
      "Coffee",
      "Milk",
      "Tea"
     ],
     "answer": 3
    },
    {
     "q": "Listen: 'We have lived in this house since 2015.' Since when have they lived there?",
     "options": [
      "Since 2015",
      "Since 2020",
      "For five years",
      "Since 2010"
     ],
     "answer": 0
    },
    {
     "q": "Listen: 'The teacher is writing on the board.' Where is the teacher writing?",
     "options": [
      "On paper",
      "On the board",
      "On the wall",
      "In a book"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'Karim works in a shop. He opens it at nine every morning.' When does Karim open the shop?",
     "options": [
      "At noon",
      "At eight",
      "At nine",
      "At ten"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'Nusrat is cooking rice now. Her mother is helping her.' Who is helping Nusrat?",
     "options": [
      "Her friend",
      "Her sister",
      "Her father",
      "Her mother"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'I have read this story three times.' How many times has he read it?",
     "options": [
      "Three times",
      "Never",
      "Once",
      "Twice"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'Birds fly south in winter.' This sentence shows a —",
     "options": [
      "past event",
      "general truth/habit",
      "future plan",
      "command"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'They have never visited the sea.' What have they never done?",
     "options": [
      "Gone to school",
      "Eaten fish",
      "Visited the sea",
      "Seen a river"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write 6 sentences about your daily routine in Present Simple.",
     "model": "I wake up at six every morning. I brush my teeth and take a shower. Then I eat breakfast with my family. I go to work by bus. In the evening, I study English. I go to bed at eleven."
    },
    {
     "prompt": "Write 5 sentences about what people in your family are doing now (Present Continuous).",
     "model": "My mother is cooking in the kitchen now. My father is reading a newspaper. My sister is doing her homework. My little brother is playing with a ball. I am writing English sentences."
    },
    {
     "prompt": "Write 5 sentences about things you have done this year (Present Perfect).",
     "model": "I have learned many English words this year. I have read three story books. I have visited my village twice. I have made some new friends. I have also improved my speaking."
    },
    {
     "prompt": "Write 6 sentences about your best friend's habits. Remember verb+s/es.",
     "model": "My best friend gets up early. He reads English every morning. He goes to the office by rickshaw. He helps everyone politely. In the evening, he plays football. He never wastes his time."
    }
   ],
   "speaking": [
    {
     "prompt": "Talk about your daily routine for 40 seconds.",
     "model": "I usually wake up at six. I brush my teeth and eat breakfast. Then I go to work. In the evening, I study English and spend time with my family. I sleep at eleven."
    },
    {
     "prompt": "Describe what is happening around you now.",
     "model": "Right now, I am sitting in my room. The fan is moving slowly. My mother is cooking in the kitchen. Birds are singing outside. I am practising English speaking."
    },
    {
     "prompt": "Say three things you have already done today and one thing you have not done yet.",
     "model": "I have already eaten breakfast. I have finished my morning work. I have also read some English. But I have not done my exercise yet."
    },
    {
     "prompt": "Talk about your hobbies using usually/often/never.",
     "model": "I usually read books in the evening. I often listen to English songs. I sometimes watch English videos. I never miss my daily practice."
    }
   ]
  }
 },
 {
  "level": 9,
  "title": "Past & Future",
  "objectives": [
   "Past Simple দিয়ে অতীতের ঘটনা বলতে পারবে, regular ও irregular verb-সহ।",
   "Past Continuous দিয়ে অতীতে চলমান কাজ ও when/while-এর ব্যবহার বুঝবে।",
   "will ও going to দিয়ে ভবিষ্যতের সিদ্ধান্ত ও পরিকল্পনা প্রকাশ করতে পারবে।"
  ],
  "teacherLesson": "Past Simple দিয়ে অতীতে শেষ হয়ে যাওয়া ঘটনা বলা হয়। Regular verb-এ ed যোগ হয়: play → played, watch → watched, study → studied। কিন্তু অনেক সাধারণ verb irregular: go → went, eat → ate, see → saw, buy → bought, teach → taught। এগুলো মুখস্থ করা ছাড়া উপায় নেই, তবে প্রতিদিনের গল্পে ব্যবহার করলেই মনে থাকে। সংকেত: yesterday, last night/week/year, ago। প্রশ্ন ও না-বোধকে did আসে এবং মূল verb ফিরে আসে: Did you go? I did not go. (did went কখনো নয়)।\n\nPast Continuous হলো অতীতের কোনো মুহূর্তে চলমান কাজ: was/were + verb-ing। I was reading at 9 pm. They were playing when it started to rain. খেয়াল করো, লম্বা চলমান কাজটা continuous-এ, আর মাঝখানে ঘটা ছোট ঘটনাটা Past Simple-এ থাকে। While-এর পর সাধারণত continuous (While I was cooking, he came), when-এর পর simple আসতে পারে (When he came, I was cooking)।\n\nভবিষ্যতের জন্য দুটি প্রধান রূপ। Will ব্যবহার হয় হঠাৎ সিদ্ধান্ত, প্রতিশ্রুতি ও ভবিষ্যদ্বাণীতে: I will help you. It will rain tomorrow. Going to ব্যবহার হয় আগে থেকে ঠিক করা পরিকল্পনা ও চোখে দেখা লক্ষণ থেকে অনুমানে: We are going to visit our village next week. Look at the clouds! It is going to rain. গঠন: am/is/are + going to + verb-এর মূল রূপ।\n\nএকটা ছোট গল্পে তিনটিই দেখো: 'Yesterday I went to the market. While I was walking home, it started to rain. Tomorrow I will take an umbrella, and next Friday we are going to visit my uncle.' অতীত, চলমান অতীত আর ভবিষ্যৎ — সময়ের এই তিন দিক ধরতে পারলেই গল্প বলা সহজ হয়ে যাবে।",
  "vocabulary": [
   {
    "word": "yesterday",
    "bangla": "গতকাল",
    "type": "adverb",
    "example": "I met him yesterday.",
    "exampleBangla": "আমি গতকাল তার সঙ্গে দেখা করেছিলাম।",
    "pronunciation": "ইয়েস্টারডে"
   },
   {
    "word": "suddenly",
    "bangla": "হঠাৎ",
    "type": "adverb",
    "example": "Suddenly, the light went out.",
    "exampleBangla": "হঠাৎ বাতি নিভে গেল।",
    "pronunciation": "সাডেনলি"
   },
   {
    "word": "tomorrow",
    "bangla": "আগামীকাল",
    "type": "adverb",
    "example": "We will start tomorrow.",
    "exampleBangla": "আমরা আগামীকাল শুরু করব।",
    "pronunciation": "টুমরো"
   },
   {
    "word": "plan",
    "bangla": "পরিকল্পনা",
    "type": "noun",
    "example": "We have a plan for the holiday.",
    "exampleBangla": "ছুটির জন্য আমাদের একটি পরিকল্পনা আছে।",
    "pronunciation": "প্ল্যান"
   },
   {
    "word": "borrow",
    "bangla": "ধার নেওয়া",
    "type": "verb",
    "example": "I borrowed a book from the library.",
    "exampleBangla": "আমি লাইব্রেরি থেকে একটি বই ধার নিয়েছিলাম।",
    "pronunciation": "বরো"
   },
   {
    "word": "win",
    "bangla": "জেতা",
    "type": "verb",
    "example": "Our team won the match yesterday.",
    "exampleBangla": "আমাদের দল গতকাল ম্যাচটি জিতেছিল।",
    "pronunciation": "উইন"
   },
   {
    "word": "promise",
    "bangla": "প্রতিশ্রুতি দেওয়া",
    "type": "verb",
    "example": "I promise I will help you.",
    "exampleBangla": "আমি প্রতিশ্রুতি দিচ্ছি, তোমাকে সাহায্য করব।",
    "pronunciation": "প্রমিস"
   },
   {
    "word": "visit",
    "bangla": "পরিদর্শন করা/বেড়াতে যাওয়া",
    "type": "verb",
    "example": "We visited our grandparents last week.",
    "exampleBangla": "আমরা গত সপ্তাহে দাদা-দাদির কাছে বেড়াতে গিয়েছিলাম।",
    "pronunciation": "ভিজিট"
   },
   {
    "word": "prepare",
    "bangla": "প্রস্তুত করা/হওয়া",
    "type": "verb",
    "example": "She prepared for the exam carefully.",
    "exampleBangla": "সে সতর্কভাবে পরীক্ষার জন্য প্রস্তুতি নিয়েছিল।",
    "pronunciation": "প্রিপেয়ার"
   },
   {
    "word": "next",
    "bangla": "পরবর্তী",
    "type": "adjective",
    "example": "We will meet next Friday.",
    "exampleBangla": "আমরা আগামী শুক্রবার দেখা করব।",
    "pronunciation": "নেক্সট"
   }
  ],
  "grammar": {
   "title": "Past Simple / Past Continuous / will / going to",
   "ruleBangla": "শেষ হওয়া অতীত ঘটনায় Past Simple (did এলে মূল verb), অতীতে চলমান কাজে was/were + verb-ing, হঠাৎ সিদ্ধান্তে will, আগের পরিকল্পনায় going to।",
   "examples": [
    {
     "en": "We visited our village last month.",
     "bn": "last month = শেষ হওয়া অতীত, তাই visited।"
    },
    {
     "en": "While she was cooking, the phone rang.",
     "bn": "লম্বা কাজ was cooking, মাঝের ছোট ঘটনা rang।"
    },
    {
     "en": "Don't worry, I will carry your bag.",
     "bn": "হঠাৎ সিদ্ধান্ত/সাহায্যের প্রস্তাব, তাই will।"
    },
    {
     "en": "They are going to buy a new house next year.",
     "bn": "আগে থেকে ঠিক পরিকল্পনা, তাই going to।"
    }
   ],
   "pattern": "Past Simple: verb-ed/went · Past Continuous: was/were + verb-ing · will / am-is-are going to + verb"
  },
  "listening": {
   "script": "Last Sunday, Rafi went to his village by bus. While he was travelling, he saw green fields and rivers. In the village, he played with his cousins and ate mangoes. Next month, he is going to visit the village again with his parents. He will take a camera with him.",
   "questions": [
    {
     "q": "When did Rafi go to his village?",
     "options": [
      "Last Sunday",
      "Yesterday",
      "Next month",
      "Last Friday"
     ],
     "answer": 0
    },
    {
     "q": "What did he eat in the village?",
     "options": [
      "Oranges",
      "Mangoes",
      "Apples",
      "Bananas"
     ],
     "answer": 1
    },
    {
     "q": "What will he take next time?",
     "options": [
      "A ball",
      "An umbrella",
      "A camera",
      "A book"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "গত সপ্তাহান্তে তুমি কী করেছিলে এবং আগামী সপ্তাহান্তে কী করবে — দুটোই ৩ বাক্য করে বলো।",
   "modelAnswer": "Last weekend, I visited my friend's house. We watched a football match together and ate dinner. It was a happy day. Next weekend, I am going to visit my village. I will meet my grandparents. I will also take some gifts for them.",
   "phrases": [
    "Last weekend, I...",
    "We ... together.",
    "Next weekend, I am going to...",
    "I will also..."
   ]
  },
  "reading": {
   "passage": "When Shanto was a child, he lived in a small village near a river. Every afternoon, he swam in the river with his friends. One day, while they were swimming, a big fish jumped out of the water and everyone laughed. Shanto studied hard at the village school and later moved to Dhaka for college. Now he works in an office in the city. Next year, he is going to build a small library in his village so that children can read good books.",
   "questions": [
    {
     "q": "Where did Shanto live as a child?",
     "options": [
      "Near the sea",
      "In a big city",
      "In Dhaka",
      "In a village near a river"
     ],
     "answer": 3
    },
    {
     "q": "What happened while they were swimming one day?",
     "options": [
      "A big fish jumped out",
      "A boat came",
      "Shanto fell ill",
      "It rained"
     ],
     "answer": 0
    },
    {
     "q": "What is Shanto going to build next year?",
     "options": [
      "A house",
      "A library",
      "A bridge",
      "A school"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "তোমার ছোটবেলার একটি স্মরণীয় দিন নিয়ে ৭ বাক্য লেখো। Past Simple ও একটি Past Continuous বাক্য ব্যবহার করো।",
   "modelAnswer": "When I was ten years old, I went to a fair with my father. The fair was full of colours and music. While we were walking around, I saw a big toy train. My father bought it for me. We ate sweets and drank sugarcane juice. I felt very happy that day. I still remember that fair clearly."
  },
  "quiz": [
   {
    "q": "She ___ to the market yesterday.",
    "options": [
     "go",
     "goes",
     "went",
     "gone"
    ],
    "answer": 2
   },
   {
    "q": "___ you watch the match last night?",
    "options": [
     "Are",
     "Do",
     "Does",
     "Did"
    ],
    "answer": 3
   },
   {
    "q": "While I ___ , the phone rang.",
    "options": [
     "was sleeping",
     "sleeps",
     "sleeping yesterday",
     "sleep"
    ],
    "answer": 0
   },
   {
    "q": "Look at the clouds! It ___ rain.",
    "options": [
     "go",
     "is going to",
     "goes",
     "went"
    ],
    "answer": 1
   },
   {
    "q": "Don't worry. I ___ help you.",
    "options": [
     "did",
     "was",
     "will",
     "am"
    ],
    "answer": 2
   },
   {
    "q": "They ___ football when it started to rain.",
    "options": [
     "play tomorrow",
     "played now",
     "plays",
     "were playing"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Past Simple: regular verb+ed, irregular মুখস্থ (went, ate, saw, bought); did এলে মূল verb।",
   "Past Continuous: was/were + verb-ing; লম্বা কাজ continuous, মাঝের ঘটনা simple।",
   "Will = হঠাৎ সিদ্ধান্ত/প্রতিশ্রুতি; going to = আগের পরিকল্পনা/লক্ষণ দেখে অনুমান।",
   "সংকেত: yesterday/last/ago = past; tomorrow/next = future।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the past form of 'buy'?",
     "options": [
      "bought",
      "buys",
      "buying",
      "buyed"
     ],
     "answer": 0
    },
    {
     "q": "'Suddenly' means —",
     "options": [
      "ধীরে",
      "হঠাৎ",
      "প্রায়ই",
      "সবসময়"
     ],
     "answer": 1
    },
    {
     "q": "Which word means 'ধার নেওয়া'?",
     "options": [
      "keep",
      "lend",
      "borrow",
      "return"
     ],
     "answer": 2
    },
    {
     "q": "The past form of 'teach' is —",
     "options": [
      "teaches",
      "teaching",
      "teached",
      "taught"
     ],
     "answer": 3
    },
    {
     "q": "'Promise' means —",
     "options": [
      "প্রতিশ্রুতি",
      "অভিযোগ",
      "অনুরোধ",
      "ধন্যবাদ"
     ],
     "answer": 0
    },
    {
     "q": "Which sentence is correct?",
     "options": [
      "We winning yesterday.",
      "We won the match yesterday.",
      "We win the match yesterday.",
      "We wins the match yesterday."
     ],
     "answer": 1
    },
    {
     "q": "'Tomorrow' is the day —",
     "options": [
      "next year",
      "before today",
      "after today",
      "last week"
     ],
     "answer": 2
    },
    {
     "q": "The past form of 'eat' is —",
     "options": [
      "eats",
      "eating",
      "eated",
      "ate"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "I ___ a letter last night.",
     "options": [
      "wrote",
      "writing",
      "write",
      "writes"
     ],
     "answer": 0
    },
    {
     "q": "He did not ___ to school yesterday.",
     "options": [
      "went",
      "go",
      "goes",
      "gone"
     ],
     "answer": 1
    },
    {
     "q": "At 8 pm last night, we ___ dinner.",
     "options": [
      "will eat",
      "eat",
      "were eating",
      "eats"
     ],
     "answer": 2
    },
    {
     "q": "We ___ visit Cox's Bazar next month. (plan)",
     "options": [
      "goes",
      "went",
      "going yesterday",
      "are going to"
     ],
     "answer": 3
    },
    {
     "q": "She ___ me a gift on my birthday.",
     "options": [
      "gave",
      "giving",
      "give",
      "gives"
     ],
     "answer": 0
    },
    {
     "q": "While the teacher was speaking, the students ___ quietly.",
     "options": [
      "listen",
      "were listening",
      "listens",
      "will listen"
     ],
     "answer": 1
    },
    {
     "q": "I think Bangladesh ___ win the match.",
     "options": [
      "was",
      "does yesterday",
      "will",
      "did"
     ],
     "answer": 2
    },
    {
     "q": "___ she come here yesterday?",
     "options": [
      "Is",
      "Has",
      "Does",
      "Did"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "Listen: 'We went to the zoo last Friday.' When did they go to the zoo?",
     "options": [
      "Last Friday",
      "Tomorrow",
      "Yesterday morning",
      "Last Monday"
     ],
     "answer": 0
    },
    {
     "q": "Listen: 'While I was sleeping, my friend called me.' What was he doing when his friend called?",
     "options": [
      "Eating",
      "Sleeping",
      "Reading",
      "Walking"
     ],
     "answer": 1
    },
    {
     "q": "Listen: 'Tomorrow we will start our journey early.' When will they start?",
     "options": [
      "Last night",
      "Today",
      "Tomorrow",
      "Next week"
     ],
     "answer": 2
    },
    {
     "q": "Listen: 'She bought a new dress for Eid.' What did she buy?",
     "options": [
      "A bag",
      "A watch",
      "Shoes",
      "A dress"
     ],
     "answer": 3
    },
    {
     "q": "Listen: 'They are going to build a house next year.' What are they going to build?",
     "options": [
      "A house",
      "A bridge",
      "A shop",
      "A school"
     ],
     "answer": 0
    },
    {
     "q": "Listen: 'The children were playing when their mother came home.' What were the children doing?",
     "options": [
      "Studying",
      "Playing",
      "Sleeping",
      "Eating"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'Last year, Kamal learned to swim. Now he swims very well.' When did Kamal learn to swim?",
     "options": [
      "Next year",
      "This year",
      "Last year",
      "Yesterday"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'While we were walking in the park, we saw a rainbow.' What did they see?",
     "options": [
      "A river",
      "A train",
      "A bird",
      "A rainbow"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'Next Friday, our school will arrange a sports day.' When is the sports day?",
     "options": [
      "Next Friday",
      "Tomorrow",
      "Today",
      "Last Friday"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'He did not go to office because he was ill.' Why did he not go?",
     "options": [
      "He was busy",
      "He was ill",
      "It rained",
      "He forgot"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'We are going to plant trees around our school.' What are they going to plant?",
     "options": [
      "Grass",
      "Flowers",
      "Trees",
      "Vegetables"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write 6 sentences about your last holiday in Past Simple.",
     "model": "Last holiday, I went to my village. I met my grandparents and cousins. We played in the field every afternoon. My grandmother cooked delicious food. I also visited the river near our house. It was a wonderful holiday."
    },
    {
     "prompt": "Write 5 sentences about your plans for next month using going to.",
     "model": "Next month, I am going to start a new English course. I am going to read one story book every week. I am also going to practise speaking daily. My friend and I are going to study together. We are going to improve step by step."
    },
    {
     "prompt": "Write a short story of 6 sentences. Use Past Continuous once with while.",
     "model": "One evening, I was walking home from the market. While I was crossing the road, I saw an old man with heavy bags. I helped him carry the bags. He smiled and thanked me warmly. Then he gave me a mango. I felt very happy."
    },
    {
     "prompt": "Write 5 sentences: what you did yesterday and what you will do tomorrow.",
     "model": "Yesterday I finished my office work early. Then I studied English for one hour. In the evening, I talked with my family. Tomorrow I will wake up early and exercise. I will also visit my friend."
    }
   ],
   "speaking": [
    {
     "prompt": "Talk about your last birthday for 40 seconds.",
     "model": "My last birthday was very special. My family arranged a small party at home. My friends came and gave me gifts. We ate cake and took photos. I felt very happy and grateful."
    },
    {
     "prompt": "Say your plans for next Eid or next holiday.",
     "model": "Next Eid, I am going to visit my village. I will meet my relatives and friends. We will eat together and enjoy the day. I am also going to give gifts to my parents."
    },
    {
     "prompt": "Tell a short past story using while + Past Continuous.",
     "model": "Yesterday evening, while I was reading a book, the electricity went out. I lit a candle and continued reading. After some time, the light came back. It was a quiet and peaceful evening."
    },
    {
     "prompt": "Make three promises for your English learning using will.",
     "model": "I will practise English every day. I will learn ten new words every week. I will speak without fear, even if I make mistakes."
    }
   ]
  }
 },
 {
  "level": 10,
  "title": "Grammar Kingdom",
  "objectives": [
   "Chapter 2-এর সব নিয়ম (Parts of Speech, Article, Present/Past/Future) একসঙ্গে ব্যবহার করতে পারবে।",
   "Subject-Verb Agreement মেনে সঠিক verb বেছে নিতে পারবে।",
   "যেকোনো tense-এ প্রশ্ন ও না-বোধক বাক্য নিজে বানাতে পারবে।"
  ],
  "teacherLesson": "Grammar Kingdom-এ তুমি এই chapter-এর রাজা। এখানে নতুন নিয়মের চেয়ে বড় কাজ হলো শেখা সবকিছু এক বাক্যে ঠিকমতো বসানো। প্রতিটা পূর্ণ বাক্যের দুটি মূল অংশ: Subject (কে/কী) ও Predicate (কী করে/কেমন)। 'The honest boy reads a story book carefully.' — subject হলো The honest boy, predicate হলো reads a story book carefully। এর ভেতরে adjective (honest), article (the, a), verb (reads), adverb (carefully) — সবই তুমি চেনো।\n\nSubject-Verb Agreement মানে subject অনুযায়ী verb বদলায়। Subject একবচন (he/she/it/একটি নাম) হলে Present Simple-এ verb-এ s/es: She plays. The bird sings. Subject বহুবচন হলে মূল verb: They play. The birds sing. 'Everyone, somebody, each' একবচন ধরা হয়: Everyone is present. আবার 'a pair of shoes' একবচন, কিন্তু 'shoes' বহুবচন। There is / there are-ও একই নিয়মে: There is a book on the table. There are two books on the table।\n\nপ্রশ্ন ও না-বোধক বানানোর চাবিকাঠি হলো auxiliary verb। Present Simple-এ do/does, Past Simple-এ did, Continuous-এ am/is/are/was/were, Perfect-এ have/has, Future-এ will। প্রশ্নে auxiliary subject-এর আগে আসে: Does she play? Did they go? Are you reading? Have you finished? Will he come? না-বোধকে auxiliary-এর পরে not: She does not play. They did not go. I am not reading. He will not come. মনে রাখো, do/does/did এলে মূল verb সবসময় মূল রূপে ফেরে।\n\nশেষ ধাপে নিজের বাক্য নিজে পরীক্ষা করার অভ্যাস করো: subject ঠিক আছে তো? verb subject-এর সঙ্গে মিলেছে তো? article ঠিক বসেছে তো? tense সময়ের সঙ্গে মিলেছে তো? এই চার প্রশ্নের উত্তর হ্যাঁ হলেই বাক্য প্রায় নিখুঁত। এই অভ্যাস নিয়েই তুমি পরের chapter, Sentence Builder-এ যাবে।",
  "vocabulary": [
   {
    "word": "kingdom",
    "bangla": "রাজ্য",
    "type": "noun",
    "example": "The king ruled the kingdom wisely.",
    "exampleBangla": "রাজা বিচক্ষণতার সঙ্গে রাজ্য শাসন করতেন।",
    "pronunciation": "কিংডম"
   },
   {
    "word": "brave",
    "bangla": "সাহসী",
    "type": "adjective",
    "example": "A brave soldier protects his country.",
    "exampleBangla": "একজন সাহসী সৈনিক তার দেশকে রক্ষা করে।",
    "pronunciation": "ব্রেভ"
   },
   {
    "word": "treasure",
    "bangla": "ধনসম্পদ",
    "type": "noun",
    "example": "Knowledge is a real treasure.",
    "exampleBangla": "জ্ঞানই আসল ধনসম্পদ।",
    "pronunciation": "ট্রেজার"
   },
   {
    "word": "subject",
    "bangla": "কর্তা (বাক্যের)",
    "type": "noun",
    "example": "In this sentence, 'she' is the subject.",
    "exampleBangla": "এই বাক্যে 'she' হলো কর্তা।",
    "pronunciation": "সাবজেক্ট"
   },
   {
    "word": "confident",
    "bangla": "আত্মবিশ্বাসী",
    "type": "adjective",
    "example": "Speak English confidently and clearly.",
    "exampleBangla": "আত্মবিশ্বাসের সঙ্গে স্পষ্টভাবে ইংরেজি বলো।",
    "pronunciation": "কনফিডেন্ট"
   },
   {
    "word": "adventure",
    "bangla": "অভিযান/রোমাঞ্চকর ঘটনা",
    "type": "noun",
    "example": "Learning English is a great adventure.",
    "exampleBangla": "ইংরেজি শেখা একটি দারুণ অভিযান।",
    "pronunciation": "অ্যাডভেঞ্চার"
   },
   {
    "word": "rule",
    "bangla": "নিয়ম",
    "type": "noun",
    "example": "Follow the rules of grammar.",
    "exampleBangla": "ব্যাকরণের নিয়মগুলো মেনে চলো।",
    "pronunciation": "রুল"
   },
   {
    "word": "correct",
    "bangla": "সঠিক করা",
    "type": "verb",
    "example": "Please correct my mistakes.",
    "exampleBangla": "অনুগ্রহ করে আমার ভুলগুলো সঠিক করে দাও।",
    "pronunciation": "কারেক্ট"
   },
   {
    "word": "everyone",
    "bangla": "সবাই",
    "type": "pronoun",
    "example": "Everyone is present today.",
    "exampleBangla": "আজ সবাই উপস্থিত আছে।",
    "pronunciation": "এভরিওয়ান"
   },
   {
    "word": "challenge",
    "bangla": "চ্যালেঞ্জ/কঠিন কাজ",
    "type": "noun",
    "example": "This exam is a challenge, but I am ready.",
    "exampleBangla": "এই পরীক্ষা একটি চ্যালেঞ্জ, কিন্তু আমি প্রস্তুত।",
    "pronunciation": "চ্যালেঞ্জ"
   }
  ],
  "grammar": {
   "title": "Subject-Verb Agreement ও প্রশ্ন/না-বোধক গঠন",
   "ruleBangla": "একবচন subject হলে verb-এ s/es ও is/has, বহুবচন হলে মূল verb ও are/have। প্রশ্নে auxiliary আগে, না-বোধকে auxiliary + not; do/does/did এলে মূল verb মূল রূপে থাকে।",
   "examples": [
    {
     "en": "Everyone has finished the work.",
     "bn": "Everyone একবচন, তাই has।"
    },
    {
     "en": "There are three books on the desk.",
     "bn": "books বহুবচন, তাই are।"
    },
    {
     "en": "Did she visit the museum yesterday?",
     "bn": "প্রশ্নে did আগে, মূল verb visit মূল রূপে।"
    },
    {
     "en": "They are not playing now; they are studying.",
     "bn": "না-বোধকে are + not + verb-ing।"
    }
   ],
   "pattern": "একবচন subject + verb-s · বহুবচন + verb · Do/Does + subject + verb?"
  },
  "listening": {
   "script": "Welcome to Grammar Kingdom! Here, every sentence is a small castle. The subject is the king, and the verb is his brave soldier. Articles guard the doors, and adverbs make the castle beautiful. If you follow the rules, you will speak English confidently. Are you ready for the final challenge?",
   "questions": [
    {
     "q": "In Grammar Kingdom, the subject is compared to a —",
     "options": [
      "king",
      "door",
      "castle",
      "soldier"
     ],
     "answer": 0
    },
    {
     "q": "What do articles do in the castle?",
     "options": [
      "Open windows",
      "Guard the doors",
      "Sing songs",
      "Cook food"
     ],
     "answer": 1
    },
    {
     "q": "What will happen if you follow the rules?",
     "options": [
      "You will sleep well",
      "You will get a prize",
      "You will speak English confidently",
      "You will become a king"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "Chapter 2-এ তুমি যা শিখেছ তা ৬ বাক্যে বলো — অন্তত একটি করে past, present ও future বাক্য রাখো।",
   "modelAnswer": "In this chapter, I learned the parts of speech and articles. I practised present, past and future tenses. Yesterday I wrote a short story in English. Now I am speaking more confidently. Tomorrow I will start the next chapter. I am ready for the challenge.",
   "phrases": [
    "In this chapter, I learned...",
    "Yesterday I...",
    "Now I am...-ing.",
    "Tomorrow I will..."
   ]
  },
  "reading": {
   "passage": "A young learner named Ayan wanted to speak English fluently. At first, he was afraid of making mistakes. His teacher told him, 'Mistakes are your friends; they show you the way.' So Ayan practised every day. He learned new words, read story books and spoke with his friends. Sometimes he forgot a rule, but he corrected himself and tried again. After some months, everyone noticed a big change. Ayan could tell stories about his past and share his plans for the future. He smiled and said, 'Grammar is not a prison; it is a kingdom, and now I hold the key.'",
   "questions": [
    {
     "q": "Why was Ayan afraid at first?",
     "options": [
      "His teacher was strict",
      "He had no friends",
      "He had no books",
      "He was afraid of making mistakes"
     ],
     "answer": 3
    },
    {
     "q": "What did his teacher tell him?",
     "options": [
      "Mistakes are your friends",
      "Grammar is hard",
      "Stop practising",
      "Never speak"
     ],
     "answer": 0
    },
    {
     "q": "What could Ayan do after some months?",
     "options": [
      "Sing songs",
      "Tell stories and share future plans",
      "Teach mathematics",
      "Write poems only"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "তোমার ইংরেজি শেখার যাত্রা নিয়ে ৮ বাক্য লেখো। past, present ও future — তিন tense-ই ব্যবহার করো এবং article ঠিক রাখো।",
   "modelAnswer": "I started learning English seriously last year. At first, I made many mistakes. Then I learned the parts of speech and articles. Now I practise speaking every day. I have already finished two chapters. My confidence is growing slowly. Next month, I am going to join a speaking club. One day, I will speak English fluently and help others learn."
  },
  "quiz": [
   {
    "q": "Everyone ___ present in the class.",
    "options": [
     "have",
     "are",
     "is",
     "were"
    ],
    "answer": 2
   },
   {
    "q": "There ___ two mangoes on the table.",
    "options": [
     "was yesterday",
     "has",
     "is",
     "are"
    ],
    "answer": 3
   },
   {
    "q": "___ she finish her homework last night?",
    "options": [
     "Did",
     "Is",
     "Has",
     "Does"
    ],
    "answer": 0
   },
   {
    "q": "The birds ___ in the morning.",
    "options": [
     "sings",
     "sing",
     "is singing yesterday",
     "sang tomorrow"
    ],
    "answer": 1
   },
   {
    "q": "He does not ___ coffee.",
    "options": [
     "drank",
     "drinks",
     "drink",
     "drinking"
    ],
    "answer": 2
   },
   {
    "q": "Choose the correct sentence.",
    "options": [
     "She having a new bag.",
     "She has went home.",
     "She have a new bag.",
     "She has a new bag."
    ],
    "answer": 3
   }
  ],
  "revision": [
   "বাক্য = Subject + Predicate; subject একবচন হলে verb-এ s/es, is, has।",
   "Everyone/somebody/each একবচন; there is + একবচন, there are + বহুবচন।",
   "প্রশ্নে auxiliary আগে (Does/Did/Are/Have/Will), না-বোধকে auxiliary + not।",
   "নিজের বাক্য যাচাই করো: subject, verb agreement, article, tense — এই চারটি।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What does 'brave' mean?",
     "options": [
      "সাহসী",
      "দুর্বল",
      "ক্লান্ত",
      "ভীতু"
     ],
     "answer": 0
    },
    {
     "q": "Which word means 'ধনসম্পদ'?",
     "options": [
      "tower",
      "treasure",
      "travel",
      "trouble"
     ],
     "answer": 1
    },
    {
     "q": "'Confident' is closest in meaning to —",
     "options": [
      "silent",
      "afraid",
      "sure of oneself",
      "tired"
     ],
     "answer": 2
    },
    {
     "q": "Which word means 'নিয়ম'?",
     "options": [
      "road",
      "room",
      "role",
      "rule"
     ],
     "answer": 3
    },
    {
     "q": "An 'adventure' is —",
     "options": [
      "an exciting journey or experience",
      "a type of food",
      "a school subject",
      "a quiet room"
     ],
     "answer": 0
    },
    {
     "q": "Choose the correct sentence.",
     "options": [
      "Everyone are happy.",
      "Everyone is happy.",
      "Everyone have happy.",
      "Everyone be happy."
     ],
     "answer": 1
    },
    {
     "q": "What is the Bangla meaning of 'kingdom'?",
     "options": [
      "রানী",
      "রাজপ্রাসাদ",
      "রাজ্য",
      "রাজা"
     ],
     "answer": 2
    },
    {
     "q": "'Correct my mistakes' means —",
     "options": [
      "আমার ভুলগুলো লুকাও",
      "আমাকে ভুল করতে দাও",
      "আমার খাতা নাও",
      "আমার ভুলগুলো সঠিক করে দাও"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "My sister ___ English very well.",
     "options": [
      "speaks",
      "speaking yesterday",
      "spoke tomorrow",
      "speak"
     ],
     "answer": 0
    },
    {
     "q": "___ you finished your lunch?",
     "options": [
      "Does",
      "Have",
      "Is",
      "Do"
     ],
     "answer": 1
    },
    {
     "q": "They ___ not come yesterday.",
     "options": [
      "do",
      "does",
      "did",
      "are"
     ],
     "answer": 2
    },
    {
     "q": "A pair of shoes ___ under the bed.",
     "options": [
      "were yesterday",
      "have",
      "are",
      "is"
     ],
     "answer": 3
    },
    {
     "q": "Choose the correct question.",
     "options": [
      "Where did you go yesterday?",
      "Where did you went yesterday?",
      "Where you did go yesterday?",
      "Where you went yesterday?"
     ],
     "answer": 0
    },
    {
     "q": "She is an honest girl, ___ she?",
     "options": [
      "won't",
      "isn't",
      "doesn't",
      "hasn't"
     ],
     "answer": 1
    },
    {
     "q": "The students ___ in the library now.",
     "options": [
      "read yesterday now",
      "is reading",
      "are reading",
      "reads"
     ],
     "answer": 2
    },
    {
     "q": "He will ___ us tomorrow.",
     "options": [
      "visiting yesterday",
      "visits",
      "visited",
      "visit"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "Listen: 'Everyone has completed the task.' Who has completed the task?",
     "options": [
      "Everyone",
      "Nobody",
      "Two students",
      "Only the teacher"
     ],
     "answer": 0
    },
    {
     "q": "Listen: 'Did you enjoy the story?' The speaker is asking about —",
     "options": [
      "the future",
      "a past experience",
      "a habit",
      "a rule"
     ],
     "answer": 1
    },
    {
     "q": "Listen: 'There are five chairs in the room.' How many chairs are there?",
     "options": [
      "Three",
      "Four",
      "Five",
      "Six"
     ],
     "answer": 2
    },
    {
     "q": "Listen: 'She does not like tea, but she loves coffee.' What does she love?",
     "options": [
      "Milk",
      "Juice",
      "Tea",
      "Coffee"
     ],
     "answer": 3
    },
    {
     "q": "Listen: 'Tomorrow we will have a grammar test.' When is the test?",
     "options": [
      "Tomorrow",
      "Next month",
      "Today",
      "Yesterday"
     ],
     "answer": 0
    },
    {
     "q": "Listen: 'The brave boy saved the cat from the tree.' Whom did the boy save?",
     "options": [
      "A dog",
      "A cat",
      "A bird",
      "A child"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'Each student has a book. They read silently.' 'Each student' takes —",
     "options": [
      "were",
      "have",
      "has",
      "are"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'Last week we visited a museum. Next week we will visit a park.' When will they visit the park?",
     "options": [
      "Yesterday",
      "Today",
      "Last week",
      "Next week"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'She is a good singer. She sings beautifully.' 'Beautifully' is a/an —",
     "options": [
      "adverb",
      "verb",
      "noun",
      "adjective"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'I have never seen the sea, but I am going to see it next month.' What has he never seen?",
     "options": [
      "A river",
      "The sea",
      "A mountain",
      "A lake"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'An honest man is respected by everyone.' Who is respected?",
     "options": [
      "A young man",
      "A rich man",
      "An honest man",
      "A tall man"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write 6 sentences mixing past, present and future about your studies.",
     "model": "Last year, I studied English only sometimes. Now I practise every day. I have learned many new words. My speaking is improving slowly. Tomorrow I will learn a new lesson. One day, I will speak fluently."
    },
    {
     "prompt": "Write 5 questions you can ask a new friend. Use do/does/did/will correctly.",
     "model": "What is your name? Where do you live? Does your sister study here? Did you watch the match yesterday? Will you play with us tomorrow?"
    },
    {
     "prompt": "Write 6 sentences about your family. Check subject-verb agreement carefully.",
     "model": "My father works in an office. My mother cooks delicious food. My brother and sister study at school. Everyone helps at home. We eat dinner together every night. Our family is happy and united."
    },
    {
     "prompt": "Write a short paragraph (6 sentences) about a brave person you know.",
     "model": "My uncle is a brave man. He helps people during floods in our village. Last year, he saved two children from the river. Everyone respects him very much. He never thinks about himself first. I want to be brave and kind like him."
    }
   ],
   "speaking": [
    {
     "prompt": "Introduce yourself using past, present and future sentences.",
     "model": "My name is Ayan. I studied in my village school. Now I work in Dhaka and learn English every day. In the future, I will speak English fluently and travel to new places."
    },
    {
     "prompt": "Ask and answer: talk about your yesterday and tomorrow.",
     "model": "Yesterday I worked in my office and studied English at night. Today I am practising speaking. Tomorrow I will visit my friend and we will practise together."
    },
    {
     "prompt": "Describe your family with correct subject-verb agreement.",
     "model": "My father is a kind man. My mother cooks very well. My brother and sister are students. Everyone in my family loves me. We are happy together."
    },
    {
     "prompt": "Give a one-minute speech: 'Grammar is my kingdom.'",
     "model": "Grammar is my kingdom. Words are my soldiers and sentences are my castles. I follow the rules and correct my mistakes. Every day I become more confident. One day, I will be a true English master."
    }
   ]
  }
 },
 {
  "level": 11,
  "title": "Tense Mastery",
  "objectives": [
   "বারোটি tense-এর গঠন ও ব্যবহার একসাথে চিনতে ও প্রয়োগ করতে পারবে।",
   "Present Perfect ও Past Simple-এর পার্থক্য বুঝে সঠিক tense বেছে নিতে পারবে।",
   "since, for, already, yet, just ব্যবহার করে অভিজ্ঞতা ও চলমান কাজের কথা বলতে পারবে।"
  ],
  "teacherLesson": "আগের chapter-এ তুমি Present, Past আর Future-এর মূল রূপ শিখেছ। এই level-এ আমরা পুরো ছবিটা দেখব। ইংরেজিতে tense মোট বারোটি, আর এগুলো মনে রাখা সহজ: সময় তিনটি (Present, Past, Future) আর ধরন চারটি (Simple, Continuous, Perfect, Perfect Continuous)। ৩ × ৪ = ১২। যেকোনো বাক্য দেখলে আগে ভাবো — সময় কোনটা, আর কাজের ধরন কোনটা?\n\nSimple ধরন মানে সাধারণ সত্য, অভ্যাস বা সম্পূর্ণ কাজ। যেমন: I work in an office. (অভ্যাস) I worked yesterday. (শেষ হয়ে যাওয়া কাজ) I will work tomorrow. (ভবিষ্যতের সিদ্ধান্ত) Continuous মানে কাজটা ওই মুহূর্তে চলছে: I am working now. I was working at 9 pm. I will be working at this time tomorrow. গঠন সবসময় be verb + verb-ing, শুধু be verb-টা সময় অনুযায়ী বদলায়।\n\nPerfect মানে কাজ শেষ, কিন্তু তার ফল বা সম্পর্ক এখনো আছে। Present Perfect: have/has + past participle — I have finished my work. (কাজ শেষ, এখন আমি ফ্রি।) Past Perfect মানে অতীতের দুটি কাজের মধ্যে যেটা আগে ঘটেছে: The train had left before we reached the station. Future Perfect মানে ভবিষ্যতের নির্দিষ্ট সময়ের আগেই কাজ শেষ হয়ে যাবে: I will have finished the report by 5 pm.\n\nPerfect Continuous দিয়ে বোঝায় কাজটা কতক্ষণ ধরে চলছে: I have been learning English since January. এখানে দুটি শব্দ খুব গুরুত্বপূর্ণ — since বসে নির্দিষ্ট সময়ের আগে (since 2020, since Monday, since morning), আর for বসে সময়ের পরিমাণের আগে (for two hours, for five years)। ভুল করে for 2020 বা since two hours বলা যাবে না।\n\nসবচেয়ে সাধারণ ভুল হলো Present Perfect-এর সাথে yesterday, last night, ago-এর মতো নির্দিষ্ট অতীত সময় বসানো। I have seen him yesterday ভুল; সঠিক হলো I saw him yesterday। অন্যদিকে already, just, yet, ever, never দেখলে সাধারণত Present Perfect হয়: Have you ever visited Sylhet? I have not eaten yet. Signal word চেনার অভ্যাস করলেই tense বেছে নেওয়া অনেক সহজ হয়ে যাবে।",
  "vocabulary": [
   {
    "word": "since",
    "bangla": "থেকে (নির্দিষ্ট সময় থেকে)",
    "type": "preposition",
    "example": "I have lived in Dhaka since 2019.",
    "exampleBangla": "আমি ২০১৯ সাল থেকে ঢাকায় বাস করছি।",
    "pronunciation": "সিন্স"
   },
   {
    "word": "for",
    "bangla": "ধরে (সময়ের পরিমাণ)",
    "type": "preposition",
    "example": "She has waited for two hours.",
    "exampleBangla": "সে দুই ঘণ্টা ধরে অপেক্ষা করছে।",
    "pronunciation": "ফর"
   },
   {
    "word": "already",
    "bangla": "ইতিমধ্যে",
    "type": "adverb",
    "example": "I have already finished my homework.",
    "exampleBangla": "আমি ইতিমধ্যে আমার বাড়ির কাজ শেষ করেছি।",
    "pronunciation": "অলরেডি"
   },
   {
    "word": "yet",
    "bangla": "এখনো (প্রশ্ন ও না-বোধক বাক্যে)",
    "type": "adverb",
    "example": "Have you eaten yet?",
    "exampleBangla": "তুমি কি এখনো খেয়েছ?",
    "pronunciation": "ইয়েট"
   },
   {
    "word": "recently",
    "bangla": "সম্প্রতি",
    "type": "adverb",
    "example": "He has recently joined our office.",
    "exampleBangla": "সে সম্প্রতি আমাদের অফিসে যোগ দিয়েছে।",
    "pronunciation": "রিসেন্টলি"
   },
   {
    "word": "regularly",
    "bangla": "নিয়মিতভাবে",
    "type": "adverb",
    "example": "I exercise regularly every morning.",
    "exampleBangla": "আমি প্রতিদিন সকালে নিয়মিত ব্যায়াম করি।",
    "pronunciation": "রেগুলারলি"
   },
   {
    "word": "currently",
    "bangla": "বর্তমানে",
    "type": "adverb",
    "example": "She is currently working on a new project.",
    "exampleBangla": "সে বর্তমানে একটি নতুন প্রজেক্টে কাজ করছে।",
    "pronunciation": "কারেন্টলি"
   },
   {
    "word": "gradually",
    "bangla": "ধীরে ধীরে",
    "type": "adverb",
    "example": "The weather is gradually getting colder.",
    "exampleBangla": "আবহাওয়া ধীরে ধীরে ঠান্ডা হচ্ছে।",
    "pronunciation": "গ্র্যাজুয়ালি"
   },
   {
    "word": "eventually",
    "bangla": "অবশেষে, শেষ পর্যন্ত",
    "type": "adverb",
    "example": "After many tries, he eventually succeeded.",
    "exampleBangla": "অনেক চেষ্টার পর সে অবশেষে সফল হলো।",
    "pronunciation": "ইভেঞ্চুয়ালি"
   },
   {
    "word": "frequently",
    "bangla": "প্রায়ই, ঘন ঘন",
    "type": "adverb",
    "example": "We frequently visit our village home.",
    "exampleBangla": "আমরা প্রায়ই আমাদের গ্রামের বাড়িতে যাই।",
    "pronunciation": "ফ্রিকোয়েন্টলি"
   }
  ],
  "grammar": {
   "title": "Present Perfect vs Past Simple",
   "ruleBangla": "নির্দিষ্ট অতীত সময় (yesterday, last week, in 2020, ago) থাকলে Past Simple হয়। সময় নির্দিষ্ট না হলে, অভিজ্ঞতা বোঝালে, বা কাজের ফল এখনো থাকলে Present Perfect (have/has + past participle) হয়। already, just, yet, ever, never সাধারণত Present Perfect-এর signal word।",
   "examples": [
    {
     "en": "I have visited Cox's Bazar twice.",
     "bn": "অভিজ্ঞতা — সময় নির্দিষ্ট নয়"
    },
    {
     "en": "I visited Cox's Bazar last year.",
     "bn": "নির্দিষ্ট অতীত সময় — Past Simple"
    },
    {
     "en": "She has just finished her exam.",
     "bn": "just থাকায় Present Perfect"
    },
    {
     "en": "She finished her exam yesterday.",
     "bn": "yesterday থাকায় Past Simple"
    }
   ],
   "pattern": "have/has + past participle (অভিজ্ঞতা) বনাম Past Simple + নির্দিষ্ট সময় (yesterday/last)"
  },
  "listening": {
   "script": "Karim has worked at a bank for five years. He joined the bank in 2021 after finishing his studies. These days, he is learning computer skills in the evening. He has already completed two courses this year. Next month, he will start a new course on English speaking.",
   "questions": [
    {
     "q": "How long has Karim worked at the bank?",
     "options": [
      "Five years",
      "Ten years",
      "One year",
      "Three years"
     ],
     "answer": 0
    },
    {
     "q": "When did Karim join the bank?",
     "options": [
      "In 2020",
      "In 2021",
      "In 2022",
      "In 2019"
     ],
     "answer": 1
    },
    {
     "q": "What will Karim do next month?",
     "options": [
      "Leave the bank",
      "Go abroad",
      "Start an English speaking course",
      "Start a computer course"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "নিজের অভিজ্ঞতা নিয়ে ৫-৬ বাক্যে বলো: কোথায় কোথায় গিয়েছ, কী শিখেছ, কতদিন ধরে ইংরেজি শিখছ। Present Perfect অন্তত তিনবার ব্যবহার করো।",
   "modelAnswer": "I have visited many places in Bangladesh. I have been to Sylhet twice. I have learned computer skills at my office. I have been learning English for six months. I have already finished ten levels of this course. I have not spoken with a foreigner yet, but I will try soon.",
   "phrases": [
    "I have been to ...",
    "I have never ...",
    "I have been learning ... for ...",
    "I have already ..."
   ]
  },
  "reading": {
   "passage": "Rina is a school teacher in Chattogram. She has taught at the same school since 2018. Every morning, she wakes up at six and prepares her lessons. Today, she is teaching her students about rivers of Bangladesh. She has already shown them a map and some pictures. Last week, the students visited a river near their school. They saw boats and fishermen there. Rina has planned another trip for next month. The students are very excited because they have never travelled by boat. Rina believes that learning outside the classroom helps students remember lessons for a long time. She is now preparing a list of things for the trip.",
   "questions": [
    {
     "q": "Since when has Rina taught at the school?",
     "options": [
      "Since 2020",
      "Since last year",
      "Since 2015",
      "Since 2018"
     ],
     "answer": 3
    },
    {
     "q": "What did the students do last week?",
     "options": [
      "They visited a river",
      "They travelled by boat",
      "They drew a map",
      "They took an exam"
     ],
     "answer": 0
    },
    {
     "q": "Why are the students excited about the trip?",
     "options": [
      "They love exams",
      "They have never travelled by boat",
      "They will miss school",
      "They saw fishermen"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "এই বছর তুমি কী কী করেছ তা নিয়ে ৬-৮ বাক্যের একটি paragraph লেখো। already, yet এবং since/for ব্যবহার করো।",
   "modelAnswer": "This year has been very busy for me. I have learned many new things at my office. I have already finished two computer courses. I have been learning English since January. I have visited my village three times. I have not taken a long holiday yet. Next month, I will visit Cox's Bazar with my family. I hope the rest of the year will be even better."
  },
  "quiz": [
   {
    "q": "I ___ in Dhaka since 2020.",
    "options": [
     "live",
     "lives",
     "have lived",
     "lived yesterday"
    ],
    "answer": 2
   },
   {
    "q": "She ___ her homework yesterday.",
    "options": [
     "have finished",
     "finishes",
     "has finished",
     "finished"
    ],
    "answer": 3
   },
   {
    "q": "They ___ football now.",
    "options": [
     "are playing",
     "played",
     "has played",
     "plays"
    ],
    "answer": 0
   },
   {
    "q": "He ___ to school before the rain started.",
    "options": [
     "has gone",
     "had gone",
     "goes",
     "will go"
    ],
    "answer": 1
   },
   {
    "q": "We ___ English for two hours.",
    "options": [
     "learn yesterday",
     "is learn",
     "have been learning",
     "learns"
    ],
    "answer": 2
   },
   {
    "q": "By 2030, I ___ my studies.",
    "options": [
     "finished",
     "has finish",
     "finish",
     "will have finished"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "১২টি tense = ৩ সময় (Present, Past, Future) × ৪ ধরন (Simple, Continuous, Perfect, Perfect Continuous)।",
   "Present Perfect-এর সাথে yesterday/last week বসে না; নির্দিষ্ট অতীত সময়ে Past Simple হয়।",
   "since বসে নির্দিষ্ট সময়ের আগে (since 2020), for বসে সময়ের পরিমাণের আগে (for two hours)।",
   "already, just, yet, ever, never দেখলে সাধারণত Present Perfect ব্যবহার হয়।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What does 'recently' mean?",
     "options": [
      "সম্প্রতি",
      "প্রতিদিন",
      "কখনো না",
      "আগামীকাল"
     ],
     "answer": 0
    },
    {
     "q": "I have lived here ___ 2015.",
     "options": [
      "for",
      "since",
      "from",
      "at"
     ],
     "answer": 1
    },
    {
     "q": "What does 'gradually' mean?",
     "options": [
      "কখনোই না",
      "হঠাৎ করে",
      "ধীরে ধীরে",
      "জোরে জোরে"
     ],
     "answer": 2
    },
    {
     "q": "She has not finished her work ___.",
     "options": [
      "already",
      "just",
      "ever",
      "yet"
     ],
     "answer": 3
    },
    {
     "q": "What is the opposite of 'frequently'?",
     "options": [
      "rarely",
      "always",
      "usually",
      "often"
     ],
     "answer": 0
    },
    {
     "q": "He is ___ working on a new project. (বর্তমানে)",
     "options": [
      "yesterday",
      "currently",
      "never",
      "rarely"
     ],
     "answer": 1
    },
    {
     "q": "What does 'eventually' mean?",
     "options": [
      "শুরুতে",
      "মাঝখানে",
      "অবশেষে",
      "হঠাৎ"
     ],
     "answer": 2
    },
    {
     "q": "We exercise ___ every morning. (নিয়মিত)",
     "options": [
      "seldom",
      "rarely",
      "never",
      "regularly"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "He has just ___ his work.",
     "options": [
      "finished",
      "finishing",
      "finishes",
      "finish"
     ],
     "answer": 0
    },
    {
     "q": "They ___ to Sylhet last winter.",
     "options": [
      "has gone",
      "went",
      "have gone",
      "goes"
     ],
     "answer": 1
    },
    {
     "q": "I ___ TV when he called me.",
     "options": [
      "have watch",
      "watch",
      "was watching",
      "watches"
     ],
     "answer": 2
    },
    {
     "q": "She ___ here for ten years.",
     "options": [
      "have worked",
      "work yesterday",
      "is work",
      "has worked"
     ],
     "answer": 3
    },
    {
     "q": "By tomorrow, we ___ the report.",
     "options": [
      "will have completed",
      "has complete",
      "completes",
      "completed"
     ],
     "answer": 0
    },
    {
     "q": "He ___ English since morning.",
     "options": [
      "learns",
      "has been learning",
      "learn yesterday",
      "is learn"
     ],
     "answer": 1
    },
    {
     "q": "The train ___ before we reached the station.",
     "options": [
      "leaves",
      "will leave",
      "had left",
      "has leave"
     ],
     "answer": 2
    },
    {
     "q": "Water ___ at 100 degrees Celsius.",
     "options": [
      "boil",
      "boiling",
      "has boil",
      "boils"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "How long has Karim worked at the bank?",
     "options": [
      "Five years",
      "Ten years",
      "One year",
      "Three years"
     ],
     "answer": 0
    },
    {
     "q": "When did Karim join the bank?",
     "options": [
      "In 2020",
      "In 2021",
      "In 2022",
      "In 2019"
     ],
     "answer": 1
    },
    {
     "q": "What is Karim learning these days?",
     "options": [
      "Driving",
      "Music",
      "Computer skills",
      "Cooking"
     ],
     "answer": 2
    },
    {
     "q": "How many courses has Karim completed this year?",
     "options": [
      "Three",
      "Four",
      "One",
      "Two"
     ],
     "answer": 3
    },
    {
     "q": "'He has already completed two courses' — এখানে already বোঝায়:",
     "options": [
      "কাজ শেষ হয়ে গেছে",
      "কাজ শুরু হয়নি",
      "কাজ ভবিষ্যতে হবে",
      "কাজ চলছে"
     ],
     "answer": 0
    },
    {
     "q": "Next month, Karim will ___.",
     "options": [
      "leave the bank",
      "start an English speaking course",
      "go abroad",
      "retire"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Rina works as a ___.",
     "options": [
      "driver",
      "doctor",
      "teacher",
      "banker"
     ],
     "answer": 2
    },
    {
     "q": "Rina wakes up at ___ every morning.",
     "options": [
      "seven",
      "five",
      "eight",
      "six"
     ],
     "answer": 3
    },
    {
     "q": "Today Rina is teaching about ___.",
     "options": [
      "rivers",
      "animals",
      "cities",
      "mountains"
     ],
     "answer": 0
    },
    {
     "q": "Near the river, the students saw ___.",
     "options": [
      "big shops",
      "boats and fishermen",
      "trains",
      "aeroplanes"
     ],
     "answer": 1
    },
    {
     "q": "Rina believes learning outside the classroom helps students ___.",
     "options": [
      "play more",
      "forget quickly",
      "remember lessons",
      "sleep well"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "তোমার গত সপ্তাহ নিয়ে Past Simple-এ ৫টি বাক্য লেখো।",
     "model": "Last week was very busy for me. I went to my office every day. On Tuesday, I attended an important meeting. I visited my friend on Thursday evening. On Friday, I stayed at home and rested. I also read a good book."
    },
    {
     "prompt": "তুমি সাধারণত প্রতিদিন কী করো এবং এখন কী করছ — ৫টি বাক্যে লেখো।",
     "model": "I usually wake up at six in the morning. I go to my office at nine. I work there until five. Right now, I am learning English at home. I am also drinking a cup of tea."
    },
    {
     "prompt": "আগামী বছর তোমার পরিকল্পনা নিয়ে ৫টি বাক্য লেখো।",
     "model": "Next year, I will learn computer skills. I will visit my village in January. I will save some money every month. I will also read English books regularly. By December, I will have finished this English course."
    },
    {
     "prompt": "তোমার জীবনের অভিজ্ঞতা নিয়ে Present Perfect-এ ৫টি বাক্য লেখো।",
     "model": "I have visited many districts of Bangladesh. I have eaten food in many good restaurants. I have learned to ride a bicycle. I have never travelled by aeroplane. I have already made many good friends."
    }
   ],
   "speaking": [
    {
     "prompt": "Tell me about your daily routine.",
     "model": "I wake up at six every morning. I take a shower and eat breakfast. I go to my office at nine. I work until five in the evening. At night, I learn English and go to bed at eleven."
    },
    {
     "prompt": "What did you do yesterday?",
     "model": "Yesterday I woke up early. I went to my office and finished an important report. In the evening, I walked in the park with my friend. I came home at eight and had dinner with my family."
    },
    {
     "prompt": "What have you learned this year?",
     "model": "This year I have learned many new things. I have learned computer skills at my office. I have been learning English since January. I have already finished ten levels of my course."
    },
    {
     "prompt": "What will you be doing tomorrow at this time?",
     "model": "Tomorrow at this time, I will be working in my office. I will be checking some files. After that, I will be attending a meeting with my boss."
    }
   ]
  }
 },
 {
  "level": 12,
  "title": "Modal Magic",
  "objectives": [
   "can, could, may, might-এর পার্থক্য বুঝে সামর্থ্য, অনুমতি ও সম্ভাবনা প্রকাশ করতে পারবে।",
   "must, have to ও should দিয়ে বাধ্যবাধকতা ও পরামর্শ সঠিকভাবে দিতে পারবে।",
   "ভদ্র অনুরোধ ও প্রস্তাবের জন্য could, would, shall ব্যবহার করতে পারবে।"
  ],
  "teacherLesson": "Modal verb হলো ছোট্ট সাহায্যকারী শব্দ, কিন্তু এগুলো বাক্যের মানে পুরো বদলে দেয়। মূল modal গুলো হলো: can, could, may, might, must, should, would, shall, will। এদের তিনটি সোনালি নিয়ম মনে রাখো: এক, modal-এর পরে সবসময় verb-এর মূল রূপ (base form) বসে — He can swim, He can swims নয়। দুই, modal-এর সাথে s/es যোগ হয় না। তিন, modal-এর পরে to বসে না — I must go, I must to go নয়। একমাত্র ব্যতিক্রম have to, যেখানে to থাকবেই: I have to go.\n\nএবার মানেগুলো দেখো। can মানে সামর্থ্য বা সাধারণ অনুমতি: I can speak English. You can sit here. could হলো can-এর অতীত (When I was young, I could run fast) আবার ভদ্র অনুরোধেও could ব্যবহার হয়: Could you help me, please? may আনুষ্ঠানিক অনুমতি ও সম্ভাবনা দুটোতেই চলে: May I come in? It may rain today. might মানে সম্ভাবনা আরও কম: He might come, but I am not sure.\n\nবাধ্যবাধকতার জন্য must আর have to। must সাধারণত নিজের ভেতরের জোর বা নিয়ম বোঝায়: I must study hard. You must wear a helmet. have to বোঝায় বাইরের পরিস্থিতির চাপ: I have to go to office at nine. সবচেয়ে জরুরি পার্থক্যটা হলো না-বোধকে: mustn't মানে নিষেধ (You mustn't smoke here — এখানে ধূমপান করা যাবে না), কিন্তু don't have to মানে দরকার নেই (You don't have to come tomorrow — কাল না এলেও চলবে)। এই দুটো গুলিয়ে ফেললে মানে উল্টে যায়।\n\nshould দিয়ে পরামর্শ দেওয়া হয়: You should sleep early. You shouldn't eat too much sugar. would দিয়ে ভদ্র ইচ্ছা ও অফার: Would you like some tea? I would like to learn English. আর shall we দিয়ে প্রস্তাব: Shall we go for a walk? অফিসে, ইন্টারভিউতে, অপরিচিত মানুষের সাথে can-এর বদলে could/may/would ব্যবহার করলেই তোমার ইংরেজি অনেক বেশি ভদ্র শোনাবে।",
  "vocabulary": [
   {
    "word": "ability",
    "bangla": "সামর্থ্য, যোগ্যতা",
    "type": "noun",
    "example": "She has the ability to speak three languages.",
    "exampleBangla": "তার তিনটি ভাষায় কথা বলার সামর্থ্য আছে।",
    "pronunciation": "অ্যাবিলিটি"
   },
   {
    "word": "permission",
    "bangla": "অনুমতি",
    "type": "noun",
    "example": "You must take permission before leaving early.",
    "exampleBangla": "আগে বের হওয়ার আগে তোমাকে অনুমতি নিতে হবে।",
    "pronunciation": "পারমিশন"
   },
   {
    "word": "obligation",
    "bangla": "বাধ্যবাধকতা, দায়িত্ব",
    "type": "noun",
    "example": "Paying tax is an obligation for every citizen.",
    "exampleBangla": "কর দেওয়া প্রতিটি নাগরিকের বাধ্যবাধকতা।",
    "pronunciation": "অবলিগেশন"
   },
   {
    "word": "advice",
    "bangla": "পরামর্শ",
    "type": "noun",
    "example": "My teacher gave me good advice.",
    "exampleBangla": "আমার শিক্ষক আমাকে ভালো পরামর্শ দিলেন।",
    "pronunciation": "অ্যাডভাইস"
   },
   {
    "word": "possibility",
    "bangla": "সম্ভাবনা",
    "type": "noun",
    "example": "There is a possibility of rain today.",
    "exampleBangla": "আজ বৃষ্টি হওয়ার সম্ভাবনা আছে।",
    "pronunciation": "পসিবিলিটি"
   },
   {
    "word": "necessary",
    "bangla": "প্রয়োজনীয়",
    "type": "adjective",
    "example": "It is necessary to wear a helmet.",
    "exampleBangla": "হেলমেট পরা প্রয়োজনীয়।",
    "pronunciation": "নেসেসারি"
   },
   {
    "word": "polite",
    "bangla": "ভদ্র",
    "type": "adjective",
    "example": "Could you please help me? is a polite request.",
    "exampleBangla": "Could you please help me? একটি ভদ্র অনুরোধ।",
    "pronunciation": "পোলাইট"
   },
   {
    "word": "refuse",
    "bangla": "প্রত্যাখ্যান করা",
    "type": "verb",
    "example": "He refused to take the money.",
    "exampleBangla": "সে টাকাটা নিতে প্রত্যাখ্যান করল।",
    "pronunciation": "রিফিউজ"
   },
   {
    "word": "request",
    "bangla": "অনুরোধ",
    "type": "noun",
    "example": "I have a small request for you.",
    "exampleBangla": "তোমার কাছে আমার একটি ছোট অনুরোধ আছে।",
    "pronunciation": "রিকোয়েস্ট"
   },
   {
    "word": "suggestion",
    "bangla": "প্রস্তাব, পরামর্শ",
    "type": "noun",
    "example": "May I make a suggestion?",
    "exampleBangla": "আমি কি একটি প্রস্তাব দিতে পারি?",
    "pronunciation": "সাজেশন"
   }
  ],
  "grammar": {
   "title": "Must, Have to and Should",
   "ruleBangla": "must = নিজের জোর বা কঠোর নিয়ম; have to = বাইরের পরিস্থিতির বাধ্যবাধকতা; should = পরামর্শ (করলে ভালো হয়)। না-বোধকে mustn't = নিষেধ, কিন্তু don't have to = দরকার নেই। Modal-এর পরে সবসময় verb-এর মূল রূপ বসে, to বসে না (have to ছাড়া)।",
   "examples": [
    {
     "en": "You must stop at a red light.",
     "bn": "কঠোর নিয়ম"
    },
    {
     "en": "I have to reach office by nine.",
     "bn": "বাইরের বাধ্যবাধকতা"
    },
    {
     "en": "You should drink more water.",
     "bn": "পরামর্শ"
    },
    {
     "en": "You mustn't smoke here, but you don't have to leave.",
     "bn": "নিষেধ বনাম দরকার নেই"
    }
   ],
   "pattern": "must + verb (কঠোর নিয়ম) · have to + verb (বাইরের বাধ্যবাধকতা) · should + verb (পরামর্শ)"
  },
  "listening": {
   "script": "Excuse me, sir. May I leave the office early today? My mother is ill, so I must take her to the hospital. You may go, but you should finish the report first. I can finish it within an hour. You don't have to come tomorrow morning, but you must send the report by email tonight.",
   "questions": [
    {
     "q": "Why does the employee want to leave early?",
     "options": [
      "His mother is ill",
      "He has a meeting",
      "He wants a holiday",
      "He is tired"
     ],
     "answer": 0
    },
    {
     "q": "What should the employee finish first?",
     "options": [
      "A phone call",
      "The report",
      "An email",
      "His lunch"
     ],
     "answer": 1
    },
    {
     "q": "What must the employee do tonight?",
     "options": [
      "Finish another report",
      "Come to office",
      "Send the report by email",
      "Call the boss"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "তোমার বন্ধু ইংরেজি শিখতে চায়। তাকে should, must, can ব্যবহার করে ৫-৬ বাক্যে পরামর্শ দাও।",
   "modelAnswer": "You should practise English every day. You must learn new words regularly. You can watch English videos with subtitles. You shouldn't be afraid of mistakes. You could also speak with your friends in English. If you practise daily, you will improve very soon.",
   "phrases": [
    "You should ...",
    "Why don't you ...?",
    "You must ...",
    "You don't have to ..."
   ]
  },
  "reading": {
   "passage": "Our university library has some simple rules for students. Students must show their ID cards at the entrance. They can borrow three books at a time. A book must be returned within fifteen days. Students should keep the library clean and quiet. They mustn't eat or drink inside the reading room. Mobile phones should be kept silent so that others can study peacefully. If a student loses a book, he or she has to pay for it. The librarian is very helpful. Students may ask her for help at any time. She can also suggest good books for their subjects. Everyone should follow these rules to make the library a better place.",
   "questions": [
    {
     "q": "How many books can a student borrow at a time?",
     "options": [
      "Five",
      "Seven",
      "Two",
      "Three"
     ],
     "answer": 3
    },
    {
     "q": "Within how many days must a book be returned?",
     "options": [
      "Fifteen days",
      "Thirty days",
      "Seven days",
      "Ten days"
     ],
     "answer": 0
    },
    {
     "q": "What mustn't students do in the reading room?",
     "options": [
      "Ask for help",
      "Eat or drink",
      "Show ID cards",
      "Read books"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "তোমার বসের কাছে একদিনের ছুটি চেয়ে একটি ছোট email লেখো। may, must, should, would ব্যবহার করো।",
   "modelAnswer": "Dear Sir, I would like to request one day's leave tomorrow. My mother is ill, and I must take her to the hospital. I have already finished my urgent work. I can also check my emails from home if necessary. I would be grateful if you could approve my leave. Thank you very much. Yours faithfully, Ayan"
  },
  "quiz": [
   {
    "q": "___ you help me with this file, please? (ভদ্র অনুরোধ)",
    "options": [
     "May to",
     "Must",
     "Could",
     "Should to"
    ],
    "answer": 2
   },
   {
    "q": "He ___ swim very well when he was young.",
    "options": [
     "may",
     "musts",
     "can",
     "could"
    ],
    "answer": 3
   },
   {
    "q": "You ___ smoke in the hospital. It is forbidden.",
    "options": [
     "mustn't",
     "shouldn't to",
     "may not to",
     "don't have to"
    ],
    "answer": 0
   },
   {
    "q": "It is cloudy. It ___ rain today.",
    "options": [
     "should to",
     "may",
     "musts",
     "cans"
    ],
    "answer": 1
   },
   {
    "q": "You look tired. You ___ take some rest.",
    "options": [
     "cans",
     "may to",
     "should",
     "must to"
    ],
    "answer": 2
   },
   {
    "q": "Tomorrow is a holiday, so I ___ go to office.",
    "options": [
     "shouldn't",
     "cannot to",
     "mustn't",
     "don't have to"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Modal-এর পরে verb-এর মূল রূপ বসে, s/es বা to বসে না (have to ব্যতিক্রম)।",
   "can = সামর্থ্য, could = অতীত সামর্থ্য ও ভদ্র অনুরোধ, may/might = অনুমতি ও সম্ভাবনা।",
   "mustn't = নিষেধ, কিন্তু don't have to = দরকার নেই — এই পার্থক্য ভুল করা যাবে না।",
   "should = পরামর্শ, would = ভদ্র ইচ্ছা/অফার, shall we = প্রস্তাব।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What does 'permission' mean?",
     "options": [
      "অনুমতি",
      "পরামর্শ",
      "সম্ভাবনা",
      "প্রত্যাখ্যান"
     ],
     "answer": 0
    },
    {
     "q": "What does 'necessary' mean?",
     "options": [
      "অপ্রয়োজনীয়",
      "প্রয়োজনীয়",
      "সহজ",
      "কঠিন"
     ],
     "answer": 1
    },
    {
     "q": "She has the ___ to learn quickly.",
     "options": [
      "advice",
      "request",
      "ability",
      "refuse"
     ],
     "answer": 2
    },
    {
     "q": "What is the opposite of 'polite'?",
     "options": [
      "happy",
      "quiet",
      "kind",
      "rude"
     ],
     "answer": 3
    },
    {
     "q": "He ___ to accept the gift.",
     "options": [
      "refused",
      "permission",
      "advice",
      "necessary"
     ],
     "answer": 0
    },
    {
     "q": "There is a ___ of rain this evening.",
     "options": [
      "obligation",
      "possibility",
      "ability",
      "request"
     ],
     "answer": 1
    },
    {
     "q": "May I make a ___?",
     "options": [
      "refuse",
      "polite",
      "suggestion",
      "necessary"
     ],
     "answer": 2
    },
    {
     "q": "What does 'obligation' mean?",
     "options": [
      "অনুমতি",
      "সম্ভাবনা",
      "স্বাধীনতা",
      "বাধ্যবাধকতা"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "She ___ speak English fluently.",
     "options": [
      "can",
      "can to",
      "canning",
      "cans"
     ],
     "answer": 0
    },
    {
     "q": "___ I come in, sir?",
     "options": [
      "Should to",
      "May",
      "Cans",
      "Must to"
     ],
     "answer": 1
    },
    {
     "q": "You ___ wear a seat belt while driving.",
     "options": [
      "musts",
      "musting",
      "must",
      "must to"
     ],
     "answer": 2
    },
    {
     "q": "He ___ be at home now, but I am not sure.",
     "options": [
      "cans",
      "should to",
      "musts",
      "might"
     ],
     "answer": 3
    },
    {
     "q": "Would you ___ some tea?",
     "options": [
      "like",
      "liked",
      "liking",
      "likes"
     ],
     "answer": 0
    },
    {
     "q": "Students ___ bring their ID cards every day.",
     "options": [
      "has to",
      "have to",
      "haves to",
      "having to"
     ],
     "answer": 1
    },
    {
     "q": "You ___ eat too much sugar. It is bad for health.",
     "options": [
      "cans not",
      "may to not",
      "shouldn't",
      "mustn't to"
     ],
     "answer": 2
    },
    {
     "q": "___ we go for a walk?",
     "options": [
      "Cans",
      "Should to",
      "Must",
      "Shall"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "Why does the employee want to leave early?",
     "options": [
      "His mother is ill",
      "He has a meeting",
      "He wants a holiday",
      "He is tired"
     ],
     "answer": 0
    },
    {
     "q": "Where must the employee take his mother?",
     "options": [
      "To the office",
      "To the hospital",
      "To the station",
      "To the market"
     ],
     "answer": 1
    },
    {
     "q": "What should the employee finish first?",
     "options": [
      "His lunch",
      "A phone call",
      "The report",
      "An email"
     ],
     "answer": 2
    },
    {
     "q": "How quickly can he finish the report?",
     "options": [
      "Within a day",
      "Within a week",
      "Within ten minutes",
      "Within an hour"
     ],
     "answer": 3
    },
    {
     "q": "Does the employee have to come tomorrow morning?",
     "options": [
      "No, he doesn't have to",
      "Yes, at six",
      "Only for a meeting",
      "Yes, he must"
     ],
     "answer": 0
    },
    {
     "q": "What must he send tonight?",
     "options": [
      "A letter",
      "The report by email",
      "Some money",
      "A message to his mother"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "What must students show at the entrance?",
     "options": [
      "Their bags",
      "Their books",
      "Their ID cards",
      "Their phones"
     ],
     "answer": 2
    },
    {
     "q": "How many books can a student borrow at a time?",
     "options": [
      "Five",
      "Seven",
      "Two",
      "Three"
     ],
     "answer": 3
    },
    {
     "q": "Mobile phones should be kept ___.",
     "options": [
      "silent",
      "on the table",
      "with the librarian",
      "outside"
     ],
     "answer": 0
    },
    {
     "q": "If a student loses a book, he or she has to ___.",
     "options": [
      "leave the library",
      "pay for it",
      "say sorry only",
      "buy two books"
     ],
     "answer": 1
    },
    {
     "q": "The librarian can ___ for students.",
     "options": [
      "give them money",
      "close the library",
      "suggest good books",
      "write their exams"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "তোমার বন্ধু অসুস্থ। তাকে should/shouldn't দিয়ে ৫ বাক্যে পরামর্শ লেখো।",
     "model": "You should take rest at home. You should drink plenty of water. You shouldn't go to office today. You must take your medicine on time. If you feel worse, you should see a doctor."
    },
    {
     "prompt": "তোমার অফিসের ৫টি নিয়ম must/mustn't দিয়ে লেখো।",
     "model": "Employees must come to office on time. They must wear their ID cards. They mustn't use mobile phones in meetings. They must finish their work before leaving. They mustn't smoke inside the building."
    },
    {
     "prompt": "একজন অতিথিকে ভদ্রভাবে আপ্যায়ন করে ৫ বাক্য লেখো (would/could/may)।",
     "model": "Welcome to our home. Please sit down. Would you like some tea? Could I offer you some snacks? You may rest here for a while. I would be happy if you stay for dinner."
    },
    {
     "prompt": "আগামীকাল বৃষ্টি হতে পারে — may/might/can দিয়ে ৫ বাক্যে সম্ভাবনা ও পরিকল্পনা লেখো।",
     "model": "It may rain tomorrow morning. The sky might become dark in the evening. We can take an umbrella with us. We could also stay at home if it rains heavily. I might visit my friend in the afternoon."
    }
   ],
   "speaking": [
    {
     "prompt": "What can you do well? Tell me about your abilities.",
     "model": "I can speak Bangla and some English. I can use a computer very well. I can ride a bicycle. I cannot drive a car yet, but I would like to learn it soon."
    },
    {
     "prompt": "Give advice to a student who wants good results.",
     "model": "You should study regularly every day. You must listen to your teachers carefully. You shouldn't waste time on mobile games. You can make a daily routine and follow it."
    },
    {
     "prompt": "Ask your boss for permission to leave early, politely.",
     "model": "Excuse me, sir. May I leave the office a little early today? I have an urgent family matter. I have already finished my work. I would be very grateful for your permission."
    },
    {
     "prompt": "What must you do every day at your office?",
     "model": "I must reach my office by nine. I have to check many files and emails. I must attend meetings with my team. I also have to finish my reports before leaving."
    }
   ]
  }
 },
 {
  "level": 13,
  "title": "Question Builder",
  "objectives": [
   "সব tense-এ wh-question (what, where, when, why, how) সঠিকভাবে বানাতে পারবে।",
   "Yes/No question ও তার short answer আত্মবিশ্বাসের সাথে দিতে পারবে।",
   "Tag question ও ভদ্র indirect question ব্যবহার করতে পারবে।"
  ],
  "teacherLesson": "ভালো ইংরেজি মানে শুধু উত্তর দেওয়া নয়, প্রশ্ন করতেও পারা। প্রশ্ন দুই ধরনের: Yes/No question, যার উত্তর হ্যাঁ বা না দিয়ে শুরু হয়, আর Wh-question, যেখানে তথ্য জানতে চাওয়া হয়। দুটোরই মূল গঠন এক: সাহায্যকারী verb (auxiliary) subject-এর আগে আসে। যেমন: Are you ready? Do you speak English? Did he come yesterday? Wh-question-এ শুধু সামনে wh-word বসে: Where do you live? When did he come? Why are you late?\n\nকোন wh-word কখন ব্যবহার হবে তা মনে রাখো: what = কী, where = কোথায়, when = কখন, why = কেন, who = কে, whose = কার, which = কোনটি (পছন্দ), how = কীভাবে। How-এর সাথে আরও শব্দ যোগ হয়: how much = কত দাম/পরিমাণ, how many = কয়টি, how long = কতক্ষণ/কত লম্বা, how far = কত দূর, how often = কত ঘন ঘন, how old = বয়স কত। যেমন: How far is your office from here? How often do you visit your village?\n\nএকটা বিশেষ নিয়ম: who বা what যদি বাক্যের subject হয়, তাহলে do/does/did লাগে না। Who called you? (কে তোমাকে ফোন করল?) What happened yesterday? কিন্তু object হলে auxiliary লাগবেই: Who did you call? (তুমি কাকে ফোন করলে?) এই পার্থক্যটা পরীক্ষায় ও কথাবার্তায় খুব আসে। Short answer-এও auxiliary মিলিয়ে দিতে হয়: Do you like tea? — Yes, I do. / No, I don't. Did she come? — Yes, she did.\n\nTag question হলো বাক্যের শেষে ছোট্ট প্রশ্ন জুড়ে দেওয়া, নিশ্চিত হওয়ার জন্য। নিয়ম: মূল বাক্য positive হলে tag negative, আর negative হলে tag positive। You are a student, aren't you? He doesn't smoke, does he? আর ভদ্রভাবে তথ্য চাইতে indirect question ব্যবহার করো: Could you tell me where the station is? খেয়াল করো, এখানে শেষ অংশে শব্দক্রম statement-এর মতো (the station is), প্রশ্নের মতো উল্টো নয় (is the station নয়)। অপরিচিত মানুষের কাছে এভাবে প্রশ্ন করলে খুব ভদ্র শোনায়।",
  "vocabulary": [
   {
    "word": "whether",
    "bangla": "কিনা",
    "type": "conjunction",
    "example": "I don't know whether he will come.",
    "exampleBangla": "সে আসবে কিনা আমি জানি না।",
    "pronunciation": "হোয়েদার"
   },
   {
    "word": "whose",
    "bangla": "কার",
    "type": "question word",
    "example": "Whose bag is this?",
    "exampleBangla": "এই ব্যাগটি কার?",
    "pronunciation": "হুজ"
   },
   {
    "word": "reason",
    "bangla": "কারণ",
    "type": "noun",
    "example": "What is the reason for your delay?",
    "exampleBangla": "তোমার দেরির কারণ কী?",
    "pronunciation": "রিজন"
   },
   {
    "word": "amount",
    "bangla": "পরিমাণ",
    "type": "noun",
    "example": "How much is the total amount?",
    "exampleBangla": "মোট পরিমাণ কত?",
    "pronunciation": "অ্যামাউন্ট"
   },
   {
    "word": "distance",
    "bangla": "দূরত্ব",
    "type": "noun",
    "example": "What is the distance from here to your office?",
    "exampleBangla": "এখান থেকে তোমার অফিসের দূরত্ব কত?",
    "pronunciation": "ডিসট্যান্স"
   },
   {
    "word": "duration",
    "bangla": "সময়কাল, স্থায়িত্ব",
    "type": "noun",
    "example": "What is the duration of this course?",
    "exampleBangla": "এই কোর্সের সময়কাল কত?",
    "pronunciation": "ডিউরেশন"
   },
   {
    "word": "choice",
    "bangla": "পছন্দ",
    "type": "noun",
    "example": "Tea or coffee — which is your choice?",
    "exampleBangla": "চা নাকি কফি — কোনটি তোমার পছন্দ?",
    "pronunciation": "চয়েস"
   },
   {
    "word": "confirm",
    "bangla": "নিশ্চিত করা",
    "type": "verb",
    "example": "Please confirm whether you can come tomorrow.",
    "exampleBangla": "তুমি কাল আসতে পারবে কিনা দয়া করে নিশ্চিত করো।",
    "pronunciation": "কনফার্ম"
   },
   {
    "word": "interview",
    "bangla": "সাক্ষাৎকার",
    "type": "noun",
    "example": "She has an interview for a new job today.",
    "exampleBangla": "আজ তার নতুন চাকরির জন্য একটি সাক্ষাৎকার আছে।",
    "pronunciation": "ইন্টারভিউ"
   },
   {
    "word": "occupation",
    "bangla": "পেশা",
    "type": "noun",
    "example": "What is your occupation?",
    "exampleBangla": "তোমার পেশা কী?",
    "pronunciation": "অকিউপেশন"
   }
  ],
  "grammar": {
   "title": "Wh-Questions and Tag Questions",
   "ruleBangla": "Wh-question-এর গঠন: Wh-word + auxiliary + subject + মূল verb। Who/What subject হলে auxiliary লাগে না। Tag question-এ মূল বাক্য positive হলে tag negative হয়, আর negative হলে tag positive হয়; tag-এ একই auxiliary ও pronoun ব্যবহার হয়।",
   "examples": [
    {
     "en": "Where do you live? / When did he arrive?",
     "bn": "Wh + auxiliary + subject + verb"
    },
    {
     "en": "Who called you last night?",
     "bn": "Who subject — auxiliary লাগে না"
    },
    {
     "en": "You are from Dhaka, aren't you?",
     "bn": "positive বাক্য, negative tag"
    },
    {
     "en": "She doesn't like coffee, does she?",
     "bn": "negative বাক্য, positive tag"
    }
   ],
   "pattern": "Wh-word + auxiliary + subject + verb? · বাক্য, তাই না? → tag question"
  },
  "listening": {
   "script": "The interviewer welcomed Tanvir and asked his name and home district. Tanvir said that he was from Barishal. He has worked in this field for three years. The interviewer then asked why he wanted to join the company. Tanvir replied that he wanted to learn new skills and grow in his career. The interview ended with a friendly handshake.",
   "questions": [
    {
     "q": "Where is Tanvir from?",
     "options": [
      "Barishal",
      "Khulna",
      "Sylhet",
      "Dhaka"
     ],
     "answer": 0
    },
    {
     "q": "How long has Tanvir worked in this field?",
     "options": [
      "Two years",
      "Three years",
      "Five years",
      "One year"
     ],
     "answer": 1
    },
    {
     "q": "Why does Tanvir want to join the company?",
     "options": [
      "To travel abroad",
      "For more salary only",
      "To learn new skills and grow",
      "Because his friend works there"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "নতুন একজন বন্ধুর সাথে পরিচিত হচ্ছ। তাকে ৬টি প্রশ্ন জিজ্ঞেস করো — নাম, বাড়ি, পেশা, শখ, পরিবার ও ভবিষ্যৎ পরিকল্পনা নিয়ে।",
   "modelAnswer": "Hi, what is your name? Where are you from? What do you do? How long have you lived in Dhaka? What are your hobbies? Do you like travelling? What do you want to do in the future?",
   "phrases": [
    "Where are you from?",
    "How long have you ...?",
    "What do you do?",
    "Do you like ...?"
   ]
  },
  "reading": {
   "passage": "Farhana is a journalist for a local newspaper. Last week, she visited a village to interview an old farmer named Abdul Karim. She asked him many questions about his life. 'How long have you farmed this land?' she asked. 'I have farmed here for forty years,' he replied with a smile. She wanted to know why young people were leaving the village. He said that they went to the city for better jobs. Farhana also asked whether farming was profitable now. The farmer shook his head slowly. 'Costs are high, but we still love our land,' he said. Her report was published on Sunday, and many readers appreciated it.",
   "questions": [
    {
     "q": "Why did Farhana visit the village?",
     "options": [
      "To visit her family",
      "To take photos only",
      "To buy land",
      "To interview a farmer"
     ],
     "answer": 3
    },
    {
     "q": "How long has Abdul Karim farmed the land?",
     "options": [
      "Forty years",
      "Fifty years",
      "Twenty years",
      "Thirty years"
     ],
     "answer": 0
    },
    {
     "q": "Why are young people leaving the village?",
     "options": [
      "Because farming is easy",
      "For better jobs in the city",
      "Because of floods",
      "To study abroad"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "একজন সফল ব্যবসায়ীর interview নেওয়ার জন্য ৮টি প্রশ্ন লেখো। বিভিন্ন wh-word ব্যবহার করো।",
   "modelAnswer": "1. When did you start your business? 2. Why did you choose this business? 3. How many people work in your company now? 4. What was your biggest challenge? 5. How did you solve your early problems? 6. Who helped you the most? 7. What advice do you have for young people? 8. What are your plans for the future?"
  },
  "quiz": [
   {
    "q": "___ do you go to office every day? (কীভাবে)",
    "options": [
     "Whose",
     "What",
     "How",
     "Who"
    ],
    "answer": 2
   },
   {
    "q": "___ bag is this? It is mine.",
    "options": [
     "Whom to",
     "Which of",
     "Who",
     "Whose"
    ],
    "answer": 3
   },
   {
    "q": "Who ___ you yesterday?",
    "options": [
     "called",
     "does calls",
     "calling",
     "did call"
    ],
    "answer": 0
   },
   {
    "q": "You speak English well, ___?",
    "options": [
     "do you",
     "don't you",
     "are you",
     "isn't it"
    ],
    "answer": 1
   },
   {
    "q": "How ___ is your home from here?",
    "options": [
     "much",
     "many",
     "far",
     "long time"
    ],
    "answer": 2
   },
   {
    "q": "Could you tell me where ___?",
    "options": [
     "station is the",
     "does the station",
     "is the station",
     "the station is"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Wh-question-এর গঠন: Wh-word + auxiliary + subject + মূল verb।",
   "Who/What subject হলে do/does/did লাগে না: Who called you?",
   "Tag question: positive বাক্যে negative tag, negative বাক্যে positive tag।",
   "Indirect question-এ শেষ অংশের শব্দক্রম statement-এর মতো: where the station is।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What does 'occupation' mean?",
     "options": [
      "পেশা",
      "ঠিকানা",
      "বয়স",
      "শখ"
     ],
     "answer": 0
    },
    {
     "q": "I don't know ___ he will come or not.",
     "options": [
      "whose",
      "whether",
      "reason",
      "amount"
     ],
     "answer": 1
    },
    {
     "q": "What does 'distance' mean?",
     "options": [
      "কারণ",
      "সময়",
      "দূরত্ব",
      "পরিমাণ"
     ],
     "answer": 2
    },
    {
     "q": "Please ___ your booking by phone.",
     "options": [
      "choice",
      "duration",
      "whose",
      "confirm"
     ],
     "answer": 3
    },
    {
     "q": "What is the ___ of this course? — Three months.",
     "options": [
      "duration",
      "distance",
      "reason",
      "choice"
     ],
     "answer": 0
    },
    {
     "q": "Tea or coffee — which is your ___?",
     "options": [
      "amount",
      "choice",
      "interview",
      "whether"
     ],
     "answer": 1
    },
    {
     "q": "What is the ___ for your absence?",
     "options": [
      "occupation",
      "amount",
      "reason",
      "distance"
     ],
     "answer": 2
    },
    {
     "q": "She has an ___ for a new job today.",
     "options": [
      "choice",
      "amount",
      "whether",
      "interview"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "Where ___ you live?",
     "options": [
      "do",
      "is",
      "are",
      "does"
     ],
     "answer": 0
    },
    {
     "q": "When ___ he arrive yesterday?",
     "options": [
      "do",
      "did",
      "is",
      "does"
     ],
     "answer": 1
    },
    {
     "q": "How many students ___ in your class?",
     "options": [
      "does there",
      "is there",
      "are there",
      "there is"
     ],
     "answer": 2
    },
    {
     "q": "She is a teacher, ___?",
     "options": [
      "does she",
      "aren't she",
      "is she",
      "isn't she"
     ],
     "answer": 3
    },
    {
     "q": "They didn't come, ___?",
     "options": [
      "did they",
      "do they",
      "aren't they",
      "didn't they"
     ],
     "answer": 0
    },
    {
     "q": "What ___ yesterday?",
     "options": [
      "did happen",
      "happened",
      "does happens",
      "happening"
     ],
     "answer": 1
    },
    {
     "q": "How often ___ you visit your village?",
     "options": [
      "are",
      "does",
      "do",
      "is"
     ],
     "answer": 2
    },
    {
     "q": "Do you like tea? — Yes, I ___.",
     "options": [
      "did",
      "like it do",
      "am",
      "do"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "What is the candidate's name?",
     "options": [
      "Tanvir",
      "Karim",
      "Hasan",
      "Rahim"
     ],
     "answer": 0
    },
    {
     "q": "Where is Tanvir from?",
     "options": [
      "Dhaka",
      "Barishal",
      "Khulna",
      "Sylhet"
     ],
     "answer": 1
    },
    {
     "q": "How long has he worked in this field?",
     "options": [
      "One year",
      "Two years",
      "Three years",
      "Five years"
     ],
     "answer": 2
    },
    {
     "q": "Why does he want to join the company?",
     "options": [
      "For travel",
      "Because of his friend",
      "For salary only",
      "To learn and grow"
     ],
     "answer": 3
    },
    {
     "q": "This conversation is most probably ___.",
     "options": [
      "a job interview",
      "a phone call to a friend",
      "a class lecture",
      "a market bargain"
     ],
     "answer": 0
    },
    {
     "q": "What does the interviewer ask first?",
     "options": [
      "His salary",
      "His name and home district",
      "His age",
      "His hobby"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Farhana works as a ___.",
     "options": [
      "doctor",
      "teacher",
      "journalist",
      "farmer"
     ],
     "answer": 2
    },
    {
     "q": "Who did she interview?",
     "options": [
      "A businessman",
      "A village leader",
      "A young student",
      "An old farmer"
     ],
     "answer": 3
    },
    {
     "q": "How long has the farmer worked on his land?",
     "options": [
      "Forty years",
      "Fifty years",
      "Twenty years",
      "Thirty years"
     ],
     "answer": 0
    },
    {
     "q": "According to the farmer, farming now is ___.",
     "options": [
      "easy and cheap",
      "costly but they love the land",
      "impossible",
      "very profitable"
     ],
     "answer": 1
    },
    {
     "q": "When was Farhana's report published?",
     "options": [
      "On Friday",
      "On Saturday",
      "On Sunday",
      "On Monday"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "তোমার নতুন সহকর্মীকে জানার জন্য ৬টি প্রশ্ন লেখো।",
     "model": "What is your name? Where are you from? Which university did you study at? How long have you worked here? What are your hobbies? Do you like working in this office?"
    },
    {
     "prompt": "একটি দোকানে দাম ও পণ্য নিয়ে ৬টি প্রশ্ন লেখো।",
     "model": "How much is this shirt? Do you have it in a larger size? Which colours are available? Is there any discount today? Can I pay by mobile banking? When will new products arrive?"
    },
    {
     "prompt": "তোমার শিক্ষককে ইংরেজি শেখা নিয়ে ৫টি প্রশ্ন লেখো।",
     "model": "How can I improve my speaking? Which books should I read? How many words should I learn every day? Why do I make mistakes in tense? Could you suggest a good practice routine?"
    },
    {
     "prompt": "ভদ্র indirect question দিয়ে ৫টি বাক্য লেখো (Could you tell me ...?)।",
     "model": "Could you tell me where the bus station is? Could you tell me what time the office opens? Could you tell me how much this ticket costs? Could you tell me whether the bank is open today? Could you tell me who is in charge here?"
    }
   ],
   "speaking": [
    {
     "prompt": "Ask me questions about my daily life. (কমপক্ষে ৫টি প্রশ্ন বলো)",
     "model": "What time do you wake up? Where do you work? How do you go to your office? What do you do in the evening? When do you go to bed?"
    },
    {
     "prompt": "You are at a railway station. Ask for information politely.",
     "model": "Excuse me, could you tell me when the next train to Chattogram leaves? How much is a ticket? Which platform does it leave from? How long does the journey take?"
    },
    {
     "prompt": "Ask your friend about his last holiday.",
     "model": "Where did you go on your last holiday? Who went with you? How long did you stay there? What did you see? Did you enjoy the trip?"
    },
    {
     "prompt": "Make tag questions to confirm information about your friend.",
     "model": "You are from Sylhet, aren't you? You work in a bank, don't you? You like football, don't you? You didn't come yesterday, did you?"
    }
   ]
  }
 },
 {
  "level": 14,
  "title": "Sentence Transformation",
  "objectives": [
   "Active voice থেকে Passive voice-এ এবং উল্টোটা বাক্য বদলাতে পারবে।",
   "Direct speech থেকে Reported speech-এ প্রাথমিক রূপান্তর করতে পারবে।",
   "Comparative, superlative ও connector ব্যবহার করে একই কথা অন্যভাবে বলতে পারবে।"
  ],
  "teacherLesson": "একই কথা অনেকভাবে বলা যায় — এই দক্ষতাই তোমার ইংরেজিকে সাধারণ থেকে উন্নত করে। প্রথম রূপান্তর হলো Active থেকে Passive। Active-এ কর্তা গুরুত্বপূর্ণ: The workers built the bridge. Passive-এ কাজটাই গুরুত্বপূর্ণ, কর্তা অজানা বা কম গুরুত্বপূর্ণ: The bridge was built in 2020. গঠন হলো be verb + past participle, আর be verb tense অনুযায়ী বদলায়: is made (present), was made (past), will be made (future), has been made (perfect)। খবরের কাগজ, অফিসের নোটিশ আর বৈজ্ঞানিক লেখায় passive প্রচুর ব্যবহার হয়: English is spoken all over the world.\n\nদ্বিতীয় রূপান্তর Reported Speech। কেউ যা বলেছে তা নিজের ভাষায় বলা: He said, 'I am busy today.' → He said that he was busy that day. এখানে তিনটি বদল ঘটে: pronoun বদলায় (I → he), tense এক ধাপ পেছনে যায় (am → was, will → would, can → could), আর সময়ের শব্দ বদলায় (today → that day, tomorrow → the next day)। প্রশ্ন report করতে হলে: She asked, 'Where do you live?' → She asked where I lived। খেয়াল করো, reported question-এ শব্দক্রম statement-এর মতো হয়।\n\nতৃতীয়ত, তুলনা দিয়ে বাক্য বদলানো। Comparative: Dhaka is bigger than Chattogram. Superlative: Dhaka is the biggest city in Bangladesh. একই কথা উল্টোভাবেও বলা যায়: Chattogram is not as big as Dhaka. ছোট adjective-এ -er/-est (big, bigger, biggest), বড় adjective-এ more/most (beautiful, more beautiful, most beautiful)। কিছু অনিয়মিত রূপ মুখস্থ রাখো: good–better–best, bad–worse–worst।\n\nশেষে connector দিয়ে বাক্য জোড়া ও বদলানো শেখো। although = যদিও: Although he was tired, he finished the work. unless = যদি না: Unless you study, you will fail. so that = যাতে: He saved money so that he could buy a phone. instead of = পরিবর্তে: Instead of watching TV, he read a book. এই connector গুলো ব্যবহার করলেই তোমার বাক্য লম্বা, পরিণত আর পরীক্ষার উপযোগী হবে।",
  "vocabulary": [
   {
    "word": "although",
    "bangla": "যদিও",
    "type": "conjunction",
    "example": "Although it was raining, we went out.",
    "exampleBangla": "যদিও বৃষ্টি হচ্ছিল, আমরা বাইরে গেলাম।",
    "pronunciation": "অলদো"
   },
   {
    "word": "unless",
    "bangla": "যদি না",
    "type": "conjunction",
    "example": "Unless you hurry, you will miss the bus.",
    "exampleBangla": "যদি তুমি তাড়াতাড়ি না করো, বাস মিস করবে।",
    "pronunciation": "আনলেস"
   },
   {
    "word": "instead of",
    "bangla": "পরিবর্তে",
    "type": "phrase",
    "example": "Instead of tea, I drank coffee.",
    "exampleBangla": "চায়ের পরিবর্তে আমি কফি খেলাম।",
    "pronunciation": "ইনস্টেড অব"
   },
   {
    "word": "as soon as",
    "bangla": "যেইমাত্র / সঙ্গে সঙ্গে (কোনো কাজ হওয়ার পরপরই)",
    "type": "phrase",
    "example": "Call me as soon as you reach home.",
    "exampleBangla": "বাড়ি পৌঁছানোর সাথে সাথে আমাকে ফোন করো।",
    "pronunciation": "অ্যাজ সুন অ্যাজ"
   },
   {
    "word": "so that",
    "bangla": "যাতে",
    "type": "conjunction",
    "example": "He studied hard so that he could pass.",
    "exampleBangla": "সে কঠোর পড়াশোনা করল যাতে পাস করতে পারে।",
    "pronunciation": "সো দ্যাট"
   },
   {
    "word": "in order to",
    "bangla": "উদ্দেশ্যে, জন্য",
    "type": "phrase",
    "example": "She saved money in order to buy a laptop.",
    "exampleBangla": "ল্যাপটপ কেনার উদ্দেশ্যে সে টাকা জমাল।",
    "pronunciation": "ইন অর্ডার টু"
   },
   {
    "word": "rather than",
    "bangla": "বরং, চেয়ে",
    "type": "phrase",
    "example": "I would walk rather than wait for a bus.",
    "exampleBangla": "বাসের জন্য অপেক্ষা করার চেয়ে আমি বরং হাঁটব।",
    "pronunciation": "রাদার দ্যান"
   },
   {
    "word": "either ... or",
    "bangla": "হয় ... নয়তো",
    "type": "conjunction",
    "example": "Either you come with me or stay at home.",
    "exampleBangla": "হয় তুমি আমার সাথে এসো, নয়তো বাড়িতে থাকো।",
    "pronunciation": "আইদার … অর"
   },
   {
    "word": "neither ... nor",
    "bangla": "না ... না (দুটোই নয়)",
    "type": "conjunction",
    "example": "He likes neither tea nor coffee.",
    "exampleBangla": "সে চা-ও পছন্দ করে না, কফিও না।",
    "pronunciation": "নাইদার … নর"
   },
   {
    "word": "not only ... but also",
    "bangla": "শুধু ... নয়, ...ও",
    "type": "conjunction",
    "example": "She speaks not only Bangla but also English.",
    "exampleBangla": "সে শুধু বাংলাই নয়, ইংরেজিও বলে।",
    "pronunciation": "নট ওনলি … বাট অলসো"
   }
  ],
  "grammar": {
   "title": "Active and Passive Voice",
   "ruleBangla": "Passive-এর গঠন: object + be verb (tense অনুযায়ী) + past participle + (by + কর্তা)। কর্তা অজানা, অস্পষ্ট বা কম গুরুত্বপূর্ণ হলে passive ব্যবহার হয়। Tense বদলালে শুধু be verb বদলায়, past participle একই থাকে: is made, was made, will be made, has been made।",
   "examples": [
    {
     "en": "Active: People speak English everywhere. → Passive: English is spoken everywhere.",
     "bn": ""
    },
    {
     "en": "Active: They built this bridge in 2020. → Passive: This bridge was built in 2020.",
     "bn": ""
    },
    {
     "en": "Active: We will finish the work tomorrow. → Passive: The work will be finished tomorrow.",
     "bn": ""
    },
    {
     "en": "Active: Someone has stolen my phone. → Passive: My phone has been stolen.",
     "bn": ""
    }
   ],
   "pattern": "Active: subject + verb + object → Passive: object + be + past participle (+ by …)"
  },
  "listening": {
   "script": "A new bridge was opened in our district yesterday. It was built in two years by local engineers. More than five thousand people attended the opening ceremony. The bridge will be used by farmers to carry their crops to the market. A new road is also being planned near the river.",
   "questions": [
    {
     "q": "What was opened yesterday?",
     "options": [
      "A bridge",
      "A hospital",
      "A market",
      "A school"
     ],
     "answer": 0
    },
    {
     "q": "How long did it take to build the bridge?",
     "options": [
      "One year",
      "Two years",
      "Three years",
      "Five years"
     ],
     "answer": 1
    },
    {
     "q": "Who will use the bridge to carry crops?",
     "options": [
      "Students",
      "Engineers",
      "Farmers",
      "Drivers"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "চা কীভাবে বানানো হয় তা Passive voice-এ ধাপে ধাপে বলো (৫-৬ বাক্য)।",
   "modelAnswer": "First, water is boiled in a kettle. Then tea leaves are added to the hot water. After two minutes, milk and sugar are mixed in. The tea is poured into a cup. Finally, it is served hot with biscuits.",
   "phrases": [
    "First, ... is ...",
    "Then it is ...",
    "After that, ... is added.",
    "Finally, it is served."
   ]
  },
  "reading": {
   "passage": "The telephone was invented by Alexander Graham Bell in 1876. Before that, messages were carried by people on horses or sent by ships. The first telephones were large and heavy, and calls were connected by operators by hand. Later, smaller phones were made for homes and offices. In the 1980s, mobile phones were introduced, but they were very expensive. Today, smartphones are used by billions of people all over the world. Photos are taken, money is sent, and classes are attended through these small devices. The telephone has changed human life more than almost any other invention. New features are still being added every year.",
   "questions": [
    {
     "q": "Who invented the telephone?",
     "options": [
      "Albert Einstein",
      "Isaac Newton",
      "Thomas Edison",
      "Alexander Graham Bell"
     ],
     "answer": 3
    },
    {
     "q": "How were calls connected in the early days?",
     "options": [
      "By operators by hand",
      "By satellites",
      "Automatically",
      "By computers"
     ],
     "answer": 0
    },
    {
     "q": "When were mobile phones introduced?",
     "options": [
      "In the 1950s",
      "In the 1980s",
      "In 2020",
      "In 1876"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "তোমার স্কুল/অফিস ভবন নিয়ে Passive voice ব্যবহার করে ৬ বাক্যের paragraph লেখো (কবে বানানো, কী দিয়ে তৈরি, কী কাজে ব্যবহৃত হয়)।",
   "modelAnswer": "Our office building was built in 2015. It was designed by a famous architect. The building is made of brick and glass. More than two hundred people are employed here. The rooms are cleaned every morning. Meetings are held on the top floor. A new floor is being added this year."
  },
  "quiz": [
   {
    "q": "Passive of 'They make cars here' is:",
    "options": [
     "Cars made here",
     "Cars are make here",
     "Cars are made here",
     "Cars is made here"
    ],
    "answer": 2
   },
   {
    "q": "The letter ___ yesterday.",
    "options": [
     "sends",
     "is send",
     "sent",
     "was sent"
    ],
    "answer": 3
   },
   {
    "q": "He said, 'I am busy.' → He said that he ___ busy.",
    "options": [
     "was",
     "am",
     "be",
     "is"
    ],
    "answer": 0
   },
   {
    "q": "Dhaka is ___ than Chattogram.",
    "options": [
     "big",
     "bigger",
     "biggest",
     "more big"
    ],
    "answer": 1
   },
   {
    "q": "___ he was ill, he went to office.",
    "options": [
     "So that",
     "Instead of",
     "Although",
     "Unless"
    ],
    "answer": 2
   },
   {
    "q": "This is the ___ book I have ever read.",
    "options": [
     "more good",
     "good",
     "better",
     "best"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Passive = be verb (tense অনুযায়ী) + past participle; কর্তা কম গুরুত্বপূর্ণ হলে passive।",
   "Reported speech-এ tense এক ধাপ পেছনে যায়: am → was, will → would, can → could।",
   "Comparative-এ than, superlative-এর আগে the বসে: bigger than, the biggest।",
   "although = যদিও, unless = যদি না, so that = যাতে, instead of = পরিবর্তে।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What does 'although' mean?",
     "options": [
      "যদিও",
      "কারণ",
      "যদি না",
      "যাতে"
     ],
     "answer": 0
    },
    {
     "q": "___ you study hard, you will fail.",
     "options": [
      "Although",
      "Unless",
      "So that",
      "Instead of"
     ],
     "answer": 1
    },
    {
     "q": "He saved money ___ he could buy a phone.",
     "options": [
      "although",
      "unless",
      "so that",
      "rather than"
     ],
     "answer": 2
    },
    {
     "q": "What does 'instead of' mean?",
     "options": [
      "যদিও",
      "যাতে",
      "সাথে সাথে",
      "পরিবর্তে"
     ],
     "answer": 3
    },
    {
     "q": "Call me ___ you arrive.",
     "options": [
      "as soon as",
      "instead of",
      "rather than",
      "neither"
     ],
     "answer": 0
    },
    {
     "q": "She speaks ___ Bangla ___ English.",
     "options": [
      "either ... or",
      "not only ... but also",
      "neither ... nor",
      "so that"
     ],
     "answer": 1
    },
    {
     "q": "He likes ___ tea ___ coffee.",
     "options": [
      "either ... or",
      "not only ... but also",
      "neither ... nor",
      "as soon as"
     ],
     "answer": 2
    },
    {
     "q": "She went to office ___ staying at home. (পরিবর্তে)",
     "options": [
      "although",
      "unless",
      "so that",
      "instead of"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "English ___ in many countries.",
     "options": [
      "is spoken",
      "speak",
      "is speak",
      "speaks"
     ],
     "answer": 0
    },
    {
     "q": "The work ___ tomorrow.",
     "options": [
      "will finish",
      "will be finished",
      "finishes",
      "finished yesterday"
     ],
     "answer": 1
    },
    {
     "q": "My bag ___ last night.",
     "options": [
      "is steal",
      "stole",
      "was stolen",
      "steals"
     ],
     "answer": 2
    },
    {
     "q": "She said, 'I will come.' → She said that she ___ come.",
     "options": [
      "shall",
      "come",
      "will",
      "would"
     ],
     "answer": 3
    },
    {
     "q": "He asked me where I ___.",
     "options": [
      "lived",
      "do live",
      "living",
      "live"
     ],
     "answer": 0
    },
    {
     "q": "This road is ___ than that one.",
     "options": [
      "wide",
      "wider",
      "widest",
      "more wide"
     ],
     "answer": 1
    },
    {
     "q": "He is the ___ student in the class.",
     "options": [
      "good",
      "better",
      "best",
      "more good"
     ],
     "answer": 2
    },
    {
     "q": "Rice ___ by farmers in Bangladesh.",
     "options": [
      "grow",
      "is grow",
      "grows",
      "is grown"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "What was opened yesterday?",
     "options": [
      "A bridge",
      "A hospital",
      "A market",
      "A school"
     ],
     "answer": 0
    },
    {
     "q": "Who built the bridge?",
     "options": [
      "Foreign engineers",
      "Local engineers",
      "Students",
      "Farmers"
     ],
     "answer": 1
    },
    {
     "q": "How many people attended the ceremony?",
     "options": [
      "Five hundred",
      "One thousand",
      "More than five thousand",
      "Ten thousand"
     ],
     "answer": 2
    },
    {
     "q": "Farmers will use the bridge to ___.",
     "options": [
      "go to school",
      "visit relatives",
      "catch fish",
      "carry crops to the market"
     ],
     "answer": 3
    },
    {
     "q": "What is being planned near the river?",
     "options": [
      "A new road",
      "A new school",
      "A big market",
      "A railway station"
     ],
     "answer": 0
    },
    {
     "q": "'The bridge was built in two years' — এই বাক্যটি:",
     "options": [
      "Active voice",
      "Passive voice",
      "Question",
      "Command"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "When was the telephone invented?",
     "options": [
      "In 1986",
      "In 1776",
      "In 1876",
      "In 1976"
     ],
     "answer": 2
    },
    {
     "q": "Before telephones, messages were carried by ___.",
     "options": [
      "trains only",
      "computers",
      "aeroplanes",
      "people on horses or ships"
     ],
     "answer": 3
    },
    {
     "q": "The first telephones were ___.",
     "options": [
      "large and heavy",
      "wireless",
      "very cheap",
      "small and light"
     ],
     "answer": 0
    },
    {
     "q": "Mobile phones in the 1980s were ___.",
     "options": [
      "very cheap",
      "very expensive",
      "free",
      "for children"
     ],
     "answer": 1
    },
    {
     "q": "Today smartphones are used to ___.",
     "options": [
      "drive cars alone",
      "build houses",
      "take photos and send money",
      "cook food"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "নিচের ধারণা Passive-এ লেখো: তোমার প্রিয় খাবার কীভাবে তৈরি হয় (৫ বাক্য)।",
     "model": "Rice is washed first. Then it is boiled in water. Vegetables are cut into small pieces. They are cooked with oil and spices. Finally, the food is served hot on a plate."
    },
    {
     "prompt": "তোমার বন্ধু যা বলেছে তা Reported speech-এ ৫ বাক্যে লেখো।",
     "model": "My friend said that he was very busy that week. He said that he would visit me the next month. He told me that he had bought a new phone. He asked me where I worked. He also said that he could speak English better now."
    },
    {
     "prompt": "তোমার শহর ও গ্রামের তুলনা করে comparative/superlative দিয়ে ৫ বাক্য লেখো।",
     "model": "My city is bigger than my village. Life in the city is faster than life in the village. The village is quieter and greener. The city has the tallest buildings in the country. I think the village is the most peaceful place."
    },
    {
     "prompt": "although, unless, so that, instead of ব্যবহার করে ৫টি বাক্য লেখো।",
     "model": "Although I was tired, I finished my work. Unless you practise daily, you cannot improve. He saved money so that he could buy books. Instead of watching TV, I read a story. Although it rained, we enjoyed the day."
    }
   ],
   "speaking": [
    {
     "prompt": "Describe how a cup of tea is made. (Passive voice)",
     "model": "First, water is boiled. Tea leaves are added to the water. Milk and sugar are mixed in. The tea is poured into a cup and served hot."
    },
    {
     "prompt": "Tell me what your teacher said yesterday. (Reported speech)",
     "model": "Our teacher said that we had an exam the next week. She told us to revise every lesson. She said that she would help us after class. She asked whether we had any questions."
    },
    {
     "prompt": "Compare Dhaka with your home town.",
     "model": "Dhaka is bigger and busier than my home town. My home town is quieter and cleaner. Dhaka has the tallest buildings, but my town has the greenest fields. Life is slower there than in Dhaka."
    },
    {
     "prompt": "Use although and unless in your answer: Will you go out today?",
     "model": "Although it is cloudy, I will go out today. Unless it rains heavily, I will visit my friend. I will take an umbrella so that I do not get wet."
    }
   ]
  }
 },
 {
  "level": 15,
  "title": "Conversation Starter",
  "objectives": [
   "Greeting ও small talk দিয়ে আত্মবিশ্বাসের সাথে conversation শুরু করতে পারবে।",
   "নিজের মতামত দেওয়া এবং agree/disagree ভদ্রভাবে প্রকাশ করতে পারবে।",
   "Invitation দেওয়া, গ্রহণ ও প্রত্যাখ্যান ভদ্র ভাষায় করতে পারবে।"
  ],
  "teacherLesson": "Conversation শুরু করাটাই সবচেয়ে কঠিন মনে হয়, কিন্তু এর একটা সহজ সূত্র আছে: Greeting + নিজের পরিচয় + open question। যেমন: Hi, I don't think we've met. I'm Ayan. What do you do? Open question মানে যার উত্তর শুধু yes/no নয় — What, Where, How দিয়ে শুরু প্রশ্নে মানুষ বেশি কথা বলে। Small talk-এর নিরাপদ বিষয় হলো আবহাওয়া (It's very hot today, isn't it?), সপ্তাহান্ত (How was your weekend?), কাজ ও যাতায়াত (Do you live near here?)। বয়স, বেতন, ব্যক্তিগত বিষয় প্রথম পরিচয়ে জিজ্ঞেস করা ভদ্র নয়।\n\nকথা চালিয়ে যাওয়ার কৌশল হলো follow-up question: কেউ বলল I work in a bank — তুমি জিজ্ঞেস করো Oh really? How long have you worked there? আর মাঝে মাঝে ছোট্ট প্রতিক্রিয়া দাও: Really? That's interesting! I see. Exactly! এতে বোঝা যায় তুমি মন দিয়ে শুনছ। প্রসঙ্গ বদলাতে by the way ব্যবহার করো: By the way, have you seen the new market? আর actually দিয়ে নরমভাবে সংশোধন বা নতুন তথ্য দেওয়া যায়: Actually, I live in Mirpur, not Uttara.\n\nমতামত দিতে বলো: I think ..., In my opinion ..., As far as I know ...। একমত হলে: I agree with you. That's true. Exactly! দ্বিমত হলে সরাসরি You are wrong না বলে ভদ্রভাবে বলো: I see your point, but I think ...। ছোট্ট কিন্তু শক্তিশালী গঠন হলো So do I (আমিও) আর Neither do I (আমিও না): I like tea. — So do I. I don't like coffee. — Neither do I. Tense অনুযায়ী auxiliary বদলায়: I went there. — So did I.\n\nInvitation দিতে বলো: Would you like to join us for lunch? Shall we go for a walk? Let's meet on Friday. গ্রহণ করতে: I'd love to! That sounds great. প্রত্যাখ্যান করতে ভদ্রভাবে কারণসহ বলো: I'd love to, but I'm busy that day. Maybe another time? আর conversation শেষ করার সুন্দর বাক্য: It was nice talking to you. Hope to see you again soon. এই বাক্যগুলো মুখস্থ করে ফেললেই যেকোনো জায়গায় কথা শুরু করা সহজ হয়ে যাবে।",
  "vocabulary": [
   {
    "word": "actually",
    "bangla": "আসলে",
    "type": "adverb",
    "example": "Actually, I live in Mirpur, not Uttara.",
    "exampleBangla": "আসলে আমি মিরপুরে থাকি, উত্তরা নয়।",
    "pronunciation": "অ্যাকচুয়ালি"
   },
   {
    "word": "by the way",
    "bangla": "প্রসঙ্গত, আচ্ছা শোনো",
    "type": "phrase",
    "example": "By the way, have you seen the new market?",
    "exampleBangla": "প্রসঙ্গত, তুমি কি নতুন বাজারটা দেখেছ?",
    "pronunciation": "বাই দা ওয়ে"
   },
   {
    "word": "opinion",
    "bangla": "মতামত",
    "type": "noun",
    "example": "In my opinion, practice is the key to fluency.",
    "exampleBangla": "আমার মতে, অনুশীলনই সাবলীলতার চাবিকাঠি।",
    "pronunciation": "অপিনিয়ন"
   },
   {
    "word": "agree",
    "bangla": "একমত হওয়া",
    "type": "verb",
    "example": "I completely agree with you.",
    "exampleBangla": "আমি তোমার সাথে সম্পূর্ণ একমত।",
    "pronunciation": "অ্যাগ্রি"
   },
   {
    "word": "disagree",
    "bangla": "দ্বিমত করা, একমত না হওয়া",
    "type": "verb",
    "example": "I disagree, but I respect your opinion.",
    "exampleBangla": "আমি একমত নই, তবে তোমার মতামতকে সম্মান করি।",
    "pronunciation": "ডিসঅ্যাগ্রি"
   },
   {
    "word": "invite",
    "bangla": "আমন্ত্রণ জানানো",
    "type": "verb",
    "example": "They invited us to dinner on Friday.",
    "exampleBangla": "তারা শুক্রবার রাতের খাবারে আমাদের আমন্ত্রণ জানাল।",
    "pronunciation": "ইনভাইট"
   },
   {
    "word": "introduce",
    "bangla": "পরিচয় করিয়ে দেওয়া",
    "type": "verb",
    "example": "Let me introduce my friend Rahim.",
    "exampleBangla": "আমার বন্ধু রহিমের সাথে পরিচয় করিয়ে দিই।",
    "pronunciation": "ইন্ট্রোডিউস"
   },
   {
    "word": "unfortunately",
    "bangla": "দুর্ভাগ্যবশত",
    "type": "adverb",
    "example": "Unfortunately, I cannot come tomorrow.",
    "exampleBangla": "দুর্ভাগ্যবশত, আমি কাল আসতে পারব না।",
    "pronunciation": "আনফরচুনেটলি"
   },
   {
    "word": "fortunately",
    "bangla": "সৌভাগ্যবশত",
    "type": "adverb",
    "example": "Fortunately, we reached the station on time.",
    "exampleBangla": "সৌভাগ্যবশত, আমরা সময়মতো স্টেশনে পৌঁছেছিলাম।",
    "pronunciation": "ফরচুনেটলি"
   },
   {
    "word": "exactly",
    "bangla": "ঠিক তাই, একদম ঠিক",
    "type": "adverb",
    "example": "Exactly! That is what I wanted to say.",
    "exampleBangla": "ঠিক তাই! এটাই আমি বলতে চেয়েছিলাম।",
    "pronunciation": "ইগজ্যাক্টলি"
   }
  ],
  "grammar": {
   "title": "Agreeing: So do I / Neither do I, and Invitations",
   "ruleBangla": "Positive বাক্যে একমত হলে So + auxiliary + I (So do I, So did I)। Negative বাক্যে একমত হলে Neither + auxiliary + I (Neither do I)। Invitation-এর জন্য Would you like to ...?, Shall we ...? এবং Let's + verb ব্যবহার হয়।",
   "examples": [
    {
     "en": "I like tea. — So do I.",
     "bn": "আমিও পছন্দ করি"
    },
    {
     "en": "I don't like coffee. — Neither do I.",
     "bn": "আমিও পছন্দ করি না"
    },
    {
     "en": "Would you like to join us for lunch?",
     "bn": "ভদ্র invitation"
    },
    {
     "en": "Shall we go for a walk? / Let's meet on Friday.",
     "bn": "প্রস্তাব"
    }
   ],
   "pattern": "আমিও: So do I / So am I · আমিও না: Neither do I · Would you like to …?"
  },
  "listening": {
   "script": "Rahim met his old friend after a long time and shared that he had started a new job last month. His friend congratulated him and invited him for tea that evening. Rahim replied that he would love to come, but unfortunately he had a meeting at six. His friend suggested meeting on Friday instead, and Rahim happily agreed. They said goodbye and promised to meet on Friday.",
   "questions": [
    {
     "q": "What is Rahim's news?",
     "options": [
      "He started a new job",
      "He moved to a new city",
      "He got married",
      "He bought a car"
     ],
     "answer": 0
    },
    {
     "q": "Why can't Rahim have tea this evening?",
     "options": [
      "He doesn't like tea",
      "He has a meeting at six",
      "He is travelling",
      "He is ill"
     ],
     "answer": 1
    },
    {
     "q": "When will they meet instead?",
     "options": [
      "This evening",
      "Tomorrow",
      "On Friday",
      "Next month"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "অফিসে নতুন একজন সহকর্মী এসেছে। তার সাথে conversation শুরু করো — পরিচয়, কাজ, এলাকা ও সপ্তাহান্ত নিয়ে ৬-৭ বাক্যে কথা বলো।",
   "modelAnswer": "Hi, I don't think we've met. I'm Ayan. Welcome to our office! Where did you work before? Do you live near here? By the way, our team usually has lunch together. Would you like to join us today? It was nice talking to you.",
   "phrases": [
    "Hi, I don't think we've met.",
    "By the way, ...",
    "What do you think about ...?",
    "It was nice talking to you."
   ]
  },
  "reading": {
   "passage": "When Sajib joined a new office, he felt nervous on the first day. He did not know anyone there. During the lunch break, a colleague named Nabil smiled and said, 'Hi, I don't think we've met. I'm Nabil.' Sajib introduced himself and they started talking about their work. Nabil asked where he lived and how he travelled to office. Soon they discovered that both of them loved football. 'Would you like to watch the match with us on Friday?' Nabil asked. Sajib happily agreed. Within a week, he had made several friends. He learned that a simple greeting and a friendly question can open many doors.",
   "questions": [
    {
     "q": "Why did Sajib feel nervous?",
     "options": [
      "The office was far",
      "He lost his bag",
      "He was late",
      "He did not know anyone"
     ],
     "answer": 3
    },
    {
     "q": "What did both Sajib and Nabil love?",
     "options": [
      "Football",
      "Cooking",
      "Cricket",
      "Music"
     ],
     "answer": 0
    },
    {
     "q": "What did Sajib learn?",
     "options": [
      "Office work is hard",
      "A greeting and a friendly question can open many doors",
      "Football is popular",
      "Lunch break is short"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "অনেকদিন পর দেখা হওয়া দুই বন্ধুর মধ্যে ৮-১০ লাইনের একটি dialogue লেখো। Greeting, খবর, invitation ও বিদায় থাকতে হবে।",
   "modelAnswer": "Ayan: Hi, Kamal! Long time no see. How have you been? Kamal: I've been fine, thanks. I started a new business last year. Ayan: Really? That's wonderful. By the way, would you like to come to my home this Friday? Kamal: I'd love to! What time shall I come? Ayan: Come at seven in the evening. Kamal: Perfect. It was nice talking to you. Ayan: Same here. See you on Friday!"
  },
  "quiz": [
   {
    "q": "I love football. — ___ (আমিও)",
    "options": [
     "So I do",
     "I so do",
     "So do I",
     "Neither do I"
    ],
    "answer": 2
   },
   {
    "q": "I don't like loud music. — ___ (আমিও না)",
    "options": [
     "So did I",
     "Me too do",
     "So do I",
     "Neither do I"
    ],
    "answer": 3
   },
   {
    "q": "___ you like to join us for dinner?",
    "options": [
     "Would",
     "Shall to",
     "Let's to",
     "Do would"
    ],
    "answer": 0
   },
   {
    "q": "প্রসঙ্গ বদলাতে কোন phrase ব্যবহার হয়?",
    "options": [
     "Instead of",
     "By the way",
     "In order to",
     "As soon as"
    ],
    "answer": 1
   },
   {
    "q": "ভদ্রভাবে দ্বিমত প্রকাশের বাক্য কোনটি?",
    "options": [
     "That is stupid.",
     "You are totally wrong.",
     "I see your point, but I think differently.",
     "Stop talking."
    ],
    "answer": 2
   },
   {
    "q": "Conversation শেষ করার ভদ্র বাক্য:",
    "options": [
     "I am bored.",
     "No more talk.",
     "Go away now.",
     "It was nice talking to you."
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Conversation-এর সূত্র: Greeting + পরিচয় + open question (What/Where/How)।",
   "Follow-up question ও ছোট্ট প্রতিক্রিয়া (Really? Exactly!) কথা চালিয়ে রাখে।",
   "একমত হলে So do I, negative-এ একমত হলে Neither do I।",
   "Invitation: Would you like to ...? / Shall we ...? / Let's ...; শেষে: It was nice talking to you।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What does 'opinion' mean?",
     "options": [
      "মতামত",
      "আমন্ত্রণ",
      "পরিচয়",
      "দুর্ভাগ্য"
     ],
     "answer": 0
    },
    {
     "q": "___, I cannot come tomorrow. (দুর্ভাগ্যবশত)",
     "options": [
      "Fortunately",
      "Unfortunately",
      "Exactly",
      "Actually"
     ],
     "answer": 1
    },
    {
     "q": "Let me ___ my friend to you.",
     "options": [
      "opinion",
      "invite to",
      "introduce",
      "agree"
     ],
     "answer": 2
    },
    {
     "q": "What is the opposite of 'agree'?",
     "options": [
      "introduce",
      "exactly",
      "invite",
      "disagree"
     ],
     "answer": 3
    },
    {
     "q": "They ___ us to dinner on Friday.",
     "options": [
      "invited",
      "agreed",
      "opinion",
      "actually"
     ],
     "answer": 0
    },
    {
     "q": "___, we reached on time. (সৌভাগ্যবশত)",
     "options": [
      "Unfortunately",
      "Fortunately",
      "By the way",
      "Exactly not"
     ],
     "answer": 1
    },
    {
     "q": "___! That is what I wanted to say.",
     "options": [
      "Invite",
      "Unfortunately",
      "Exactly",
      "Opinion"
     ],
     "answer": 2
    },
    {
     "q": "___, I live in Mirpur, not Uttara. (আসলে)",
     "options": [
      "Fortunately",
      "Exactly not",
      "Opinion",
      "Actually"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "I went to Sylhet last year. — ___",
     "options": [
      "So did I",
      "Neither did I",
      "So I did",
      "So do I"
     ],
     "answer": 0
    },
    {
     "q": "She doesn't smoke. — ___ (আমিও না)",
     "options": [
      "So do I",
      "Neither do I",
      "So did I",
      "Me neither do"
     ],
     "answer": 1
    },
    {
     "q": "___ we meet tomorrow?",
     "options": [
      "Let's to",
      "Do shall",
      "Shall",
      "Would to"
     ],
     "answer": 2
    },
    {
     "q": "Let's ___ for a walk.",
     "options": [
      "going",
      "to go",
      "goes",
      "go"
     ],
     "answer": 3
    },
    {
     "q": "Would you like ___ some tea?",
     "options": [
      "to drink",
      "drinks",
      "drinking to",
      "drink"
     ],
     "answer": 0
    },
    {
     "q": "In my ___, English is not difficult.",
     "options": [
      "exactly",
      "opinion",
      "invite",
      "agree"
     ],
     "answer": 1
    },
    {
     "q": "I completely ___ with you.",
     "options": [
      "invite",
      "introduce",
      "agree",
      "opinion"
     ],
     "answer": 2
    },
    {
     "q": "Hi, I don't think ___ met.",
     "options": [
      "we has",
      "us have",
      "we meeting",
      "we've"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "How does the conversation begin?",
     "options": [
      "With a greeting after a long time",
      "With an invitation",
      "With a question about salary",
      "With a complaint"
     ],
     "answer": 0
    },
    {
     "q": "What is Rahim's news?",
     "options": [
      "He bought a car",
      "He started a new job",
      "He moved abroad",
      "He passed an exam"
     ],
     "answer": 1
    },
    {
     "q": "When did Rahim start his new job?",
     "options": [
      "Yesterday",
      "Last week",
      "Last month",
      "Last year"
     ],
     "answer": 2
    },
    {
     "q": "Why can't Rahim have tea this evening?",
     "options": [
      "He is travelling",
      "He doesn't like tea",
      "He is ill",
      "He has a meeting at six"
     ],
     "answer": 3
    },
    {
     "q": "When will they meet instead?",
     "options": [
      "On Friday",
      "Next month",
      "Tonight",
      "Tomorrow morning"
     ],
     "answer": 0
    },
    {
     "q": "'I'd love to, but...' দিয়ে বোঝায়:",
     "options": [
      "রাগ প্রকাশ",
      "ভদ্রভাবে প্রত্যাখ্যান",
      "প্রশ্ন করা",
      "বিদায় জানানো"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Where did Sajib join?",
     "options": [
      "A hospital",
      "A new school",
      "A new office",
      "A football club"
     ],
     "answer": 2
    },
    {
     "q": "Who spoke to Sajib first?",
     "options": [
      "A guard",
      "An old friend",
      "His boss",
      "Nabil"
     ],
     "answer": 3
    },
    {
     "q": "When did they start talking?",
     "options": [
      "During the lunch break",
      "After office",
      "On the bus",
      "In the morning meeting"
     ],
     "answer": 0
    },
    {
     "q": "What invitation did Nabil give?",
     "options": [
      "To have dinner",
      "To watch a football match on Friday",
      "To visit his village",
      "To join a course"
     ],
     "answer": 1
    },
    {
     "q": "Within a week, Sajib had ___.",
     "options": [
      "changed his home",
      "left the office",
      "made several friends",
      "got a promotion"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "নতুন প্রতিবেশীর সাথে প্রথম কথোপকথনের dialogue লেখো (৬-৮ লাইন)।",
     "model": "Ayan: Hello! I don't think we've met. I'm Ayan, I live next door. Neighbour: Nice to meet you. I'm Hasan. We moved here last week. Ayan: Welcome to our area! Do you need any help? Hasan: Thank you. Could you tell me where the nearest market is? Ayan: Of course. It's just five minutes from here."
    },
    {
     "prompt": "বন্ধুকে জন্মদিনের অনুষ্ঠানে invitation দিয়ে ছোট message লেখো।",
     "model": "Hi Rahim! By the way, my birthday is next Friday. I would like to invite you to my home at seven in the evening. We will have dinner together. I hope you can come. Please let me know. It would be great to see you!"
    },
    {
     "prompt": "'Mobile phone শিশুদের জন্য ভালো নাকি খারাপ' — নিজের মতামত ৫ বাক্যে লেখো।",
     "model": "In my opinion, mobile phones are useful but risky for children. They can learn many things from educational videos. However, too much screen time is bad for their eyes and studies. I think parents should control the time. Used wisely, a phone can be a good learning tool."
    },
    {
     "prompt": "ভদ্রভাবে invitation প্রত্যাখ্যান করে একটি ছোট message লেখো।",
     "model": "Thank you very much for your kind invitation. I'd love to come, but unfortunately I have an important meeting that day. I am really sorry. Shall we meet another day next week? Hope to see you soon."
    }
   ],
   "speaking": [
    {
     "prompt": "Start a conversation with a new colleague.",
     "model": "Hi, I don't think we've met. I'm Ayan. Welcome to our office! Where did you work before? Do you live near here? By the way, would you like to have lunch with us today?"
    },
    {
     "prompt": "Give your opinion: Is learning English important?",
     "model": "In my opinion, learning English is very important. It helps us in our jobs and studies. We can also communicate with people from other countries. I think everyone should practise it daily."
    },
    {
     "prompt": "Invite your friend to your home this weekend.",
     "model": "Hi! Would you like to come to my home this Friday? We will have dinner together. My family would love to meet you. Please let me know if you can come."
    },
    {
     "prompt": "Politely disagree with this opinion: 'City life is better than village life.'",
     "model": "I see your point, but I think village life is more peaceful. The air is clean and people are friendly. City life is fast and stressful. In my opinion, both have good sides, but I prefer the village."
    }
   ]
  }
 },
 {
  "level": 16,
  "title": "Everyday Conversation",
  "objectives": [
   "দৈনন্দিন পরিস্থিতিতে ভদ্রভাবে অনুরোধ, প্রস্তাব ও সাহায্য চাইতে পারবে",
   "দোকান, অফিস ও রাস্তায় ছোট কিন্তু স্বাভাবিক ইংরেজি কথোপকথন চালাতে পারবে",
   "কথা শুরু করা, চালিয়ে যাওয়া ও ভদ্রভাবে শেষ করার বাক্য ব্যবহার করতে পারবে"
  ],
  "teacherLesson": "আজ আমরা শিখব কীভাবে প্রতিদিনের ইংরেজি কথোপকথন ভদ্র ও স্বাভাবিক হয়। সরাসরি 'Give me water' বললে তা আদেশের মতো শোনায়; তার বদলে বলো 'Could I have some water, please?' অর্থাৎ আমি কি একটু পানি পেতে পারি? কাউকে কিছু করতে অনুরোধ করলে বলো 'Could you help me, please?' আর প্রস্তাব দিলে বলো 'Would you like some tea?' কথোপকথন শুরুতে 'Excuse me' এবং শেষে 'Thank you so much. Have a nice day!' ব্যবহার করলে শ্রোতা খুশি হয়। মনে রাখো: please, thank you, sorry, excuse me — এই চারটি শব্দ প্রতিদিনের ইংরেজিকে অনেক সুন্দর করে। উদাহরণ: দোকানে 'Excuse me, how much is this shirt?' — 'It is eight hundred taka.' — 'Could I try it on?' — 'Sure, the trial room is over there.' এখানে প্রতিটি বাক্যই ছোট, স্পষ্ট ও ভদ্র।",
  "vocabulary": [
   {
    "word": "excuse me",
    "bangla": "মাফ করবেন / শুনুন",
    "type": "phrase",
    "example": "Excuse me, where is the bus stop?",
    "exampleBangla": "মাফ করবেন, বাসস্টপটি কোথায়?",
    "pronunciation": "এক্সকিউজ মি"
   },
   {
    "word": "actually",
    "bangla": "আসলে",
    "type": "adverb",
    "example": "Actually, I live near the university.",
    "exampleBangla": "আসলে, আমি বিশ্ববিদ্যালয়ের কাছেই থাকি।",
    "pronunciation": "অ্যাকচুয়ালি"
   },
   {
    "word": "by the way",
    "bangla": "যাই হোক / প্রসঙ্গত",
    "type": "phrase",
    "example": "By the way, your new bag looks nice.",
    "exampleBangla": "প্রসঙ্গত, তোমার নতুন ব্যাগটা সুন্দর লাগছে।",
    "pronunciation": "বাই দা ওয়ে"
   },
   {
    "word": "never mind",
    "bangla": "থাক, সমস্যা নেই",
    "type": "phrase",
    "example": "Never mind, I can do it myself.",
    "exampleBangla": "থাক, সমস্যা নেই, আমি নিজেই করতে পারব।",
    "pronunciation": "নেভার মাইন্ড"
   },
   {
    "word": "of course",
    "bangla": "অবশ্যই",
    "type": "phrase",
    "example": "Of course, you can sit here.",
    "exampleBangla": "অবশ্যই, তুমি এখানে বসতে পারো।",
    "pronunciation": "অব কোর্স"
   },
   {
    "word": "maybe",
    "bangla": "হয়তো",
    "type": "adverb",
    "example": "Maybe we will meet tomorrow.",
    "exampleBangla": "হয়তো আমরা আগামীকাল দেখা করব।",
    "pronunciation": "মেবি"
   },
   {
    "word": "sounds good",
    "bangla": "ভালো শোনাচ্ছে / রাজি আছি",
    "type": "phrase",
    "example": "A movie on Friday? Sounds good!",
    "exampleBangla": "শুক্রবার সিনেমা? ভালো শোনাচ্ছে!",
    "pronunciation": "সাউন্ডস গুড"
   },
   {
    "word": "take care",
    "bangla": "যত্ন নিও / ভালো থেকো",
    "type": "phrase",
    "example": "Take care and see you soon.",
    "exampleBangla": "ভালো থেকো, শীঘ্রই দেখা হবে।",
    "pronunciation": "টেক কেয়ার"
   },
   {
    "word": "in a hurry",
    "bangla": "তাড়াহুড়োর মধ্যে",
    "type": "phrase",
    "example": "Sorry, I am in a hurry today.",
    "exampleBangla": "দুঃখিত, আজ আমি খুব তাড়াহুড়োর মধ্যে আছি।",
    "pronunciation": "ইন আ হারি"
   },
   {
    "word": "look for",
    "bangla": "খোঁজা",
    "type": "phrasal verb",
    "example": "I am looking for a good job.",
    "exampleBangla": "আমি একটি ভালো চাকরি খুঁজছি।",
    "pronunciation": "লুক ফর"
   }
  ],
  "grammar": {
   "title": "Polite Requests and Offers: Can / Could / Would",
   "ruleBangla": "Can সাধারণ অনুরোধে, Could আরও ভদ্র অনুরোধে এবং Would you like...? প্রস্তাব দিতে ব্যবহৃত হয়। গঠন: Could you + verb-এর মূল রূপ + please? যেমন Could you open the window, please? নিজের জন্য কিছু চাইলে Could I have...? আর প্রস্তাবে Would you like some tea? উত্তর: Yes, please. / No, thank you.",
   "examples": [
    {
     "en": "Can you pass me the salt, please?",
     "bn": "তুমি কি আমাকে লবণটা এগিয়ে দেবে, প্লিজ?"
    },
    {
     "en": "Could you speak a little slowly, please?",
     "bn": "আপনি কি একটু ধীরে কথা বলবেন, প্লিজ?"
    },
    {
     "en": "Could I have a glass of water?",
     "bn": "আমি কি এক গ্লাস পানি পেতে পারি?"
    },
    {
     "en": "Would you like to join us for lunch?",
     "bn": "তুমি কি আমাদের সঙ্গে দুপুরের খাবারে যোগ দিতে চাও?"
    }
   ],
   "pattern": "Can/Could you + verb, please? · Would you like + noun/to verb?"
  },
  "listening": {
   "script": "A: Excuse me, could you tell me where the library is? B: Of course, it is next to the main office. A: Thank you, and is it open now? B: Yes, it opens at nine every morning. A: Could I borrow two books at a time? B: Yes, you can, but please return them in seven days. A: That sounds good, thank you so much.",
   "questions": [
    {
     "q": "Where is the library?",
     "options": [
      "Next to the main office",
      "Behind the canteen",
      "Near the bus stop",
      "On the first floor"
     ],
     "answer": 0
    },
    {
     "q": "When does the library open?",
     "options": [
      "At ten",
      "At nine",
      "At eight",
      "At seven"
     ],
     "answer": 1
    },
    {
     "q": "How many books can the student borrow?",
     "options": [
      "One",
      "Three",
      "Two",
      "Four"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "তুমি একটি দোকানে গেছ। দোকানদারকে ভদ্রভাবে একটি জামার দাম জিজ্ঞেস করো, পরে দেখতে চাও এবং শেষে ধন্যবাদ জানিয়ে বিদায় নাও। অন্তত ৫টি বাক্য বলো।",
   "modelAnswer": "Excuse me, how much is this shirt? Could I try it on, please? It fits me well, so I will take it. Could I pay by card? Thank you so much. Have a nice day!",
   "phrases": [
    "Excuse me, could you help me?",
    "How much is this?",
    "Could I try it on, please?",
    "Thank you so much. Have a nice day!"
   ]
  },
  "reading": {
   "passage": "Every morning, Rahim takes a bus to his office in Dhaka. The bus is usually crowded, so he often stands near the door. One day, an old woman got on the bus with a heavy bag. Rahim quickly stood up and said, 'Please take my seat.' The woman smiled and thanked him warmly. They started talking, and she told him that she was going to visit her daughter. Rahim helped her get down at her stop. That evening, he felt happy all the way home. He understood that a small act of kindness can make a normal day special. From that day, he always looked for a chance to help others on the bus, and his journey became much more pleasant.",
   "questions": [
    {
     "q": "Why did Rahim stand up on the bus?",
     "options": [
      "The bus was empty",
      "He wanted to talk to the driver",
      "He reached his stop",
      "To give his seat to an old woman"
     ],
     "answer": 3
    },
    {
     "q": "Where was the old woman going?",
     "options": [
      "To visit her daughter",
      "To the market",
      "To her office",
      "To the hospital"
     ],
     "answer": 0
    },
    {
     "q": "What did Rahim learn that day?",
     "options": [
      "Dhaka traffic is slow",
      "Small kindness makes a day special",
      "Buses are always crowded",
      "Old people carry heavy bags"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "তোমার বন্ধুকে আগামী শুক্রবার তোমার বাসায় দুপুরের খাবারের দাওয়াত দিয়ে ৬-৮ বাক্যের একটি ছোট বার্তা লেখো।",
   "modelAnswer": "Dear Arif, I hope you are well. Would you like to come to my house for lunch this Friday? My mother will cook your favourite biryani. We can also watch a movie together after lunch. Please come at one o'clock. Let me know if you can make it. Take care, Ayan."
  },
  "quiz": [
   {
    "q": "Choose the most polite request.",
    "options": [
     "Give me your pen.",
     "Pen, now!",
     "Could you give me your pen, please?",
     "I want your pen."
    ],
    "answer": 2
   },
   {
    "q": "'Would you like some tea?' is used to _____.",
    "options": [
     "say sorry",
     "ask the price",
     "give an order",
     "make an offer"
    ],
    "answer": 3
   },
   {
    "q": "What does 'in a hurry' mean?",
    "options": [
     "তাড়াহুড়োর মধ্যে",
     "খুব ধীরে",
     "খুব খুশি",
     "অসুস্থ"
    ],
    "answer": 0
   },
   {
    "q": "A: Thank you very much. B: _____.",
    "options": [
     "Excuse me",
     "You are welcome",
     "Never mind",
     "By the way"
    ],
    "answer": 1
   },
   {
    "q": "Choose the correct sentence.",
    "options": [
     "Could I to have some water?",
     "Could I has some water?",
     "Could I have some water?",
     "Could I having some water?"
    ],
    "answer": 2
   },
   {
    "q": "'By the way' is used to _____.",
    "options": [
     "ask for money",
     "say goodbye",
     "end a fight",
     "introduce a new topic"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "ভদ্র অনুরোধে Could you...? এবং নিজের জন্য Could I have...? ব্যবহার করো",
   "প্রস্তাব দিতে Would you like...? — উত্তর Yes, please / No, thank you",
   "Excuse me দিয়ে কথা শুরু ও Thank you, take care দিয়ে শেষ করা অভ্যাস করো",
   "প্রতিদিন অন্তত একটি ছোট কথোপকথন আয়নার সামনে জোরে বলে অনুশীলন করো"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "'Actually' means _____.",
     "options": [
      "আসলে",
      "হয়তো",
      "অবশ্যই",
      "সবসময়"
     ],
     "answer": 0
    },
    {
     "q": "I am _____ a good English teacher.",
     "options": [
      "looks good",
      "looking for",
      "look at",
      "look after"
     ],
     "answer": 1
    },
    {
     "q": "'Never mind' is said when _____.",
     "options": [
      "you are angry",
      "you are hungry",
      "it is not a problem",
      "you say goodbye"
     ],
     "answer": 2
    },
    {
     "q": "Choose the correct use of 'maybe'.",
     "options": [
      "Maybe is my name.",
      "Come maybe now please.",
      "I maybe am coming.",
      "Maybe I will come tomorrow."
     ],
     "answer": 3
    },
    {
     "q": "'Sounds good' shows _____.",
     "options": [
      "agreement",
      "disagreement",
      "anger",
      "sadness"
     ],
     "answer": 0
    },
    {
     "q": "Take care means _____.",
     "options": [
      "চুপ থাকো",
      "ভালো থেকো",
      "এখানে এসো",
      "তাড়াতাড়ি করো"
     ],
     "answer": 1
    },
    {
     "q": "Sorry, I cannot talk now. I am _____.",
     "options": [
      "by the way",
      "of course",
      "in a hurry",
      "sounds good"
     ],
     "answer": 2
    },
    {
     "q": "'Of course' is closest in meaning to _____.",
     "options": [
      "never",
      "sometimes",
      "maybe",
      "certainly"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "_____ you open the door, please?",
     "options": [
      "Could",
      "Are",
      "Does",
      "Is"
     ],
     "answer": 0
    },
    {
     "q": "Would you like _____ coffee?",
     "options": [
      "many",
      "some",
      "much of",
      "any of"
     ],
     "answer": 1
    },
    {
     "q": "Could I _____ your phone for a minute?",
     "options": [
      "using",
      "uses",
      "use",
      "used"
     ],
     "answer": 2
    },
    {
     "q": "Choose the polite sentence.",
     "options": [
      "You sit here now.",
      "Sit, sit!",
      "Sit here.",
      "Could you sit here, please?"
     ],
     "answer": 3
    },
    {
     "q": "A: Would you like some rice? B: No, _____.",
     "options": [
      "thank you",
      "please",
      "welcome",
      "sorry me"
     ],
     "answer": 0
    },
    {
     "q": "Can you _____ me with this bag?",
     "options": [
      "helping",
      "help",
      "helped",
      "helps"
     ],
     "answer": 1
    },
    {
     "q": "Which is an offer?",
     "options": [
      "Where is he?",
      "Open the window.",
      "Would you like a seat?",
      "I am tired."
     ],
     "answer": 2
    },
    {
     "q": "Could you tell me the time, _____?",
     "options": [
      "welcome",
      "excuse",
      "thanks you",
      "please"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "A man asks: 'Excuse me, where is the bank?' He wants _____.",
     "options": [
      "directions",
      "money",
      "a job",
      "a pen"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'The train leaves at five.' The train leaves at _____.",
     "options": [
      "six",
      "five",
      "four",
      "seven"
     ],
     "answer": 1
    },
    {
     "q": "You hear: 'Sorry, I am in a hurry.' The speaker _____.",
     "options": [
      "has a lot of time",
      "is very happy",
      "must go quickly",
      "is lost"
     ],
     "answer": 2
    },
    {
     "q": "You hear: 'Would you like some juice?' This is _____.",
     "options": [
      "a complaint",
      "a question about price",
      "an order",
      "an offer"
     ],
     "answer": 3
    },
    {
     "q": "You hear: 'It costs three hundred taka.' The price is _____.",
     "options": [
      "300 taka",
      "200 taka",
      "400 taka",
      "30 taka"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'See you tomorrow, take care.' The speakers are _____.",
     "options": [
      "arguing",
      "saying goodbye",
      "meeting first time",
      "shopping"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'Sara goes to college by rickshaw every day. It takes twenty minutes.' How does Sara go to college?",
     "options": [
      "By bus",
      "On foot",
      "By rickshaw",
      "By train"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'The shop was closed, so Karim returned home.' Why did Karim return home?",
     "options": [
      "It was raining",
      "He forgot money",
      "He was tired",
      "The shop was closed"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'Please speak slowly. I am learning English.' The speaker wants the other person to _____.",
     "options": [
      "speak slowly",
      "stop talking",
      "speak loudly",
      "write a letter"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'Nila helped her friend with homework. Her friend thanked her.' Who helped?",
     "options": [
      "The teacher",
      "Nila",
      "The friend",
      "Nobody"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'We will meet at the park at four in the afternoon.' When will they meet?",
     "options": [
      "At four in the morning",
      "At five",
      "At four in the afternoon",
      "Tomorrow night"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write a short message inviting your friend to study together tomorrow.",
     "model": "Hi Tanvir, would you like to study together tomorrow afternoon? We can practise English speaking at my house. Please come at four o'clock and bring your notebook. Let me know if you can come."
    },
    {
     "prompt": "Write 4-5 sentences asking your teacher for help with a lesson.",
     "model": "Excuse me, sir. Could you please help me with today's lesson? I did not understand the grammar part. Could I meet you after class for five minutes? Thank you very much."
    },
    {
     "prompt": "Write a short dialogue at a tea stall ordering tea and snacks.",
     "model": "Customer: Excuse me, could I have a cup of tea, please? Seller: Of course. Would you like a biscuit too? Customer: Yes, please. How much is it? Seller: Thirty taka. Customer: Here you are. Thank you!"
    },
    {
     "prompt": "Write 5 sentences about your daily morning routine.",
     "model": "I wake up at six every morning. Then I wash my face and say my prayers. I have breakfast with my family at seven. After that, I get ready for the office. I usually leave home at eight."
    }
   ],
   "speaking": [
    {
     "prompt": "Introduce yourself in 4-5 sentences.",
     "model": "Hello, my name is Ayan. I live in Dhaka and I work at a university office. I am learning English to speak confidently. In my free time, I like making videos. Nice to meet you!"
    },
    {
     "prompt": "Ask a stranger for directions to the nearest hospital.",
     "model": "Excuse me, could you tell me where the nearest hospital is? Is it far from here? Can I walk there, or should I take a rickshaw? Thank you so much for your help."
    },
    {
     "prompt": "Offer help to a friend who is carrying heavy bags.",
     "model": "Those bags look heavy. Can I help you carry one? Please give me the bigger bag. We can walk together to your house. It is no problem at all."
    },
    {
     "prompt": "Say goodbye politely after visiting a friend's house.",
     "model": "Thank you for the lovely evening and the delicious food. I really enjoyed my time here. Please visit my house soon. Take care and see you again!"
    }
   ]
  }
 },
 {
  "level": 17,
  "title": "Listening Academy",
  "objectives": [
   "ইংরেজি সংলাপ শুনে মূল তথ্য — কে, কোথায়, কখন, কেন — ধরতে পারবে",
   "First, then, after that, finally-এর মতো signal word শুনে ঘটনার ক্রম বুঝতে পারবে",
   "Past Simple ও Past Continuous-এর পার্থক্য শুনে বুঝতে ও বলতে পারবে"
  ],
  "teacherLesson": "Listening ভালো করতে হলে প্রতিটি শব্দ ধরার চেষ্টা না করে প্রথমে মূল বিষয়টি ধরো: কারা কথা বলছে, কোথায়, কী নিয়ে। তারপর সংখ্যা, সময় ও নামের দিকে মন দাও, কারণ প্রশ্ন সাধারণত এগুলো থেকেই আসে। গল্পে signal word শোনো: first (প্রথমে), then (তারপর), suddenly (হঠাৎ), finally (অবশেষে) — এগুলো ঘটনার ক্রম বলে দেয়। উদাহরণ: 'First, we took a bus. Then we walked to the river. Suddenly, it started to rain. Finally, we reached home.' শুনলেই বোঝা যায় কোন ঘটনা আগে, কোনটি পরে। আরেকটি কৌশল: শোনার আগে প্রশ্নগুলো পড়ে নাও, তাহলে কান জানবে কী খুঁজতে হবে। প্রতিদিন ১০ মিনিট ছোট সংলাপ শুনে নিজে নিজে সারাংশ বলার অভ্যাস করো।",
  "vocabulary": [
   {
    "word": "suddenly",
    "bangla": "হঠাৎ",
    "type": "adverb",
    "example": "Suddenly, the lights went out.",
    "exampleBangla": "হঠাৎ বাতি নিভে গেল।",
    "pronunciation": "সাডেনলি"
   },
   {
    "word": "finally",
    "bangla": "অবশেষে",
    "type": "adverb",
    "example": "Finally, we reached the station.",
    "exampleBangla": "অবশেষে আমরা স্টেশনে পৌঁছালাম।",
    "pronunciation": "ফাইনালি"
   },
   {
    "word": "meanwhile",
    "bangla": "ইতিমধ্যে / সেই ফাঁকে (একই সময়ে)",
    "type": "adverb",
    "example": "Meanwhile, mother was cooking dinner.",
    "exampleBangla": "সেই সময়ে মা রাতের খাবার রান্না করছিলেন।",
    "pronunciation": "মিনহোয়াইল"
   },
   {
    "word": "announce",
    "bangla": "ঘোষণা করা",
    "type": "verb",
    "example": "The teacher announced the exam date.",
    "exampleBangla": "শিক্ষক পরীক্ষার তারিখ ঘোষণা করলেন।",
    "pronunciation": "অ্যানাউন্স"
   },
   {
    "word": "passenger",
    "bangla": "যাত্রী",
    "type": "noun",
    "example": "The passengers waited on the platform.",
    "exampleBangla": "যাত্রীরা প্ল্যাটফর্মে অপেক্ষা করছিল।",
    "pronunciation": "প্যাসেঞ্জার"
   },
   {
    "word": "delay",
    "bangla": "দেরি / বিলম্ব",
    "type": "noun",
    "example": "There was a delay because of rain.",
    "exampleBangla": "বৃষ্টির কারণে বিলম্ব হয়েছিল।",
    "pronunciation": "ডিলে"
   },
   {
    "word": "platform",
    "bangla": "প্ল্যাটফর্ম",
    "type": "noun",
    "example": "Our train will leave from platform two.",
    "exampleBangla": "আমাদের ট্রেন দুই নম্বর প্ল্যাটফর্ম থেকে ছাড়বে।",
    "pronunciation": "প্ল্যাটফর্ম"
   },
   {
    "word": "carefully",
    "bangla": "সতর্কভাবে / মনোযোগ দিয়ে",
    "type": "adverb",
    "example": "Please listen carefully to the announcement.",
    "exampleBangla": "অনুগ্রহ করে ঘোষণাটি মনোযোগ দিয়ে শুনুন।",
    "pronunciation": "কেয়ারফুলি"
   },
   {
    "word": "repeat",
    "bangla": "আবার বলা",
    "type": "verb",
    "example": "Could you repeat that, please?",
    "exampleBangla": "আপনি কি সেটা আবার বলবেন, প্লিজ?",
    "pronunciation": "রিপিট"
   },
   {
    "word": "understand",
    "bangla": "বুঝতে পারা",
    "type": "verb",
    "example": "I understand English better now.",
    "exampleBangla": "আমি এখন ইংরেজি আরও ভালো বুঝি।",
    "pronunciation": "আন্ডারস্ট্যান্ড"
   }
  ],
  "grammar": {
   "title": "Past Simple vs Past Continuous",
   "ruleBangla": "Past Continuous (was/were + verb-ing) অতীতে চলমান লম্বা কাজ বোঝায়, আর Past Simple (verb-এর past রূপ) সেই সময়ে ঘটা ছোট ঘটনা বোঝায়। গঠন: I was walking home when it started to rain. অর্থাৎ হাঁটছিলাম (চলমান), তখন বৃষ্টি শুরু হলো (ছোট ঘটনা)। while-এর পরে সাধারণত Past Continuous এবং when-এর পরে Past Simple বসে।",
   "examples": [
    {
     "en": "I was sleeping when the phone rang.",
     "bn": "ফোন বাজল যখন আমি ঘুমাচ্ছিলাম।"
    },
    {
     "en": "While she was cooking, the baby started to cry.",
     "bn": "তিনি রান্না করার সময় বাচ্চাটি কাঁদতে শুরু করল।"
    },
    {
     "en": "They were playing football when it began to rain.",
     "bn": "বৃষ্টি শুরু হলো যখন তারা ফুটবল খেলছিল।"
    },
    {
     "en": "He was reading a book at nine last night.",
     "bn": "গত রাত নয়টায় সে বই পড়ছিল।"
    }
   ],
   "pattern": "was/were + verb-ing (চলমান) + when + Past Simple (মাঝখানের ঘটনা)"
  },
  "listening": {
   "script": "Announcer: Attention passengers, the train to Chattogram will leave from platform three. It is delayed by thirty minutes because of heavy rain. First, please keep your tickets ready for checking. Then, wait behind the yellow line for your safety. The train will stop at Cumilla and Feni on the way. We are sorry for the delay and thank you for your patience.",
   "questions": [
    {
     "q": "From which platform will the train leave?",
     "options": [
      "Platform three",
      "Platform two",
      "Platform four",
      "Platform one"
     ],
     "answer": 0
    },
    {
     "q": "Why is the train delayed?",
     "options": [
      "Ticket checking",
      "Heavy rain",
      "Engine problem",
      "No passengers"
     ],
     "answer": 1
    },
    {
     "q": "Where will the train stop on the way?",
     "options": [
      "Khulna and Rajshahi",
      "Sylhet and Barishal",
      "Cumilla and Feni",
      "Dhaka and Gazipur"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "গতকাল সন্ধ্যায় তুমি কী করছিলে এবং হঠাৎ কী ঘটল, তা Past Continuous ও Past Simple ব্যবহার করে ৫-৬ বাক্যে বলো।",
   "modelAnswer": "Yesterday evening, I was watching a video at home. My sister was cooking in the kitchen. Suddenly, the electricity went out. We lit a candle and talked together. After thirty minutes, the lights came back. It was a quiet and happy evening.",
   "phrases": [
    "I was ... when suddenly ...",
    "First, ... Then, ... Finally, ...",
    "Could you repeat that, please?",
    "Please listen carefully."
   ]
  },
  "reading": {
   "passage": "Last Friday, Sumon went to the railway station to receive his uncle. The announcement said that the train from Sylhet was delayed by one hour. Sumon bought a cup of tea and sat on a bench. While he was waiting, he listened to an English podcast on his phone. He repeated the sentences quietly to practise his speaking. An old man sitting beside him smiled and said, 'Your English sounds good.' Sumon thanked him and they talked until the train arrived. Finally, his uncle got down from the train with a big smile. Sumon carried his bag, and they took a rickshaw home together. He felt proud because his listening practice had helped him start a real conversation, and his uncle thanked him warmly for coming to receive him that day.",
   "questions": [
    {
     "q": "Why did Sumon go to the station?",
     "options": [
      "To meet an old man",
      "To travel to Sylhet",
      "To buy tea",
      "To receive his uncle"
     ],
     "answer": 3
    },
    {
     "q": "What did Sumon do while waiting?",
     "options": [
      "Listened to an English podcast",
      "Read a newspaper",
      "Played a game",
      "Slept on a bench"
     ],
     "answer": 0
    },
    {
     "q": "How did Sumon feel at the end?",
     "options": [
      "Worried",
      "Proud",
      "Angry",
      "Tired"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "তুমি শোনা একটি ছোট গল্প বা ঘটনা first, then, suddenly, finally ব্যবহার করে ৬-৮ বাক্যে লেখো।",
   "modelAnswer": "Last Sunday, I went to the market with my father. First, we bought vegetables and fish. Then, we stopped at a tea stall for a short rest. Suddenly, dark clouds covered the sky and heavy rain started. We waited under a shop roof for twenty minutes. Finally, the rain stopped and we returned home safely."
  },
  "quiz": [
   {
    "q": "I _____ TV when my friend called.",
    "options": [
     "watch",
     "watches",
     "was watching",
     "am watch"
    ],
    "answer": 2
   },
   {
    "q": "'Suddenly' means _____.",
    "options": [
     "অবশেষে",
     "ধীরে ধীরে",
     "সবসময়",
     "হঠাৎ"
    ],
    "answer": 3
   },
   {
    "q": "While she _____ , the baby woke up.",
    "options": [
     "was cooking",
     "cook",
     "is cook",
     "cooks"
    ],
    "answer": 0
   },
   {
    "q": "Which word shows the last event?",
    "options": [
     "Meanwhile",
     "Finally",
     "Then",
     "First"
    ],
    "answer": 1
   },
   {
    "q": "The passengers waited on the _____.",
    "options": [
     "kitchen",
     "roof",
     "platform",
     "garden"
    ],
    "answer": 2
   },
   {
    "q": "Choose the correct sentence.",
    "options": [
     "He were reading when I came.",
     "He was read when I came.",
     "He reading when I came.",
     "He was reading when I came."
    ],
    "answer": 3
   }
  ],
  "revision": [
   "শোনার আগে প্রশ্ন পড়ে নাও, তাহলে কান জানবে কী তথ্য খুঁজতে হবে",
   "সংখ্যা, সময়, স্থান ও নাম — এই তথ্যগুলোতে বিশেষ মনোযোগ দাও",
   "First, then, suddenly, finally শুনে ঘটনার ক্রম সাজাও",
   "চলমান কাজে was/were + verb-ing, হঠাৎ ঘটনায় Past Simple ব্যবহার করো"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "'Announce' means _____.",
     "options": [
      "ঘোষণা করা",
      "ভুলে যাওয়া",
      "কেনা",
      "লুকানো"
     ],
     "answer": 0
    },
    {
     "q": "The train was late because of a _____.",
     "options": [
      "passenger",
      "delay",
      "platform",
      "ticket"
     ],
     "answer": 1
    },
    {
     "q": "'Carefully' is the opposite of _____.",
     "options": [
      "happily",
      "quietly",
      "carelessly",
      "slowly"
     ],
     "answer": 2
    },
    {
     "q": "Could you _____ that sentence, please?",
     "options": [
      "delay",
      "announce",
      "understand",
      "repeat"
     ],
     "answer": 3
    },
    {
     "q": "A passenger is a person who _____.",
     "options": [
      "travels in a vehicle",
      "sells tickets",
      "cooks food",
      "drives a train"
     ],
     "answer": 0
    },
    {
     "q": "'Meanwhile' means _____.",
     "options": [
      "আগামীকাল",
      "সেই সময়ে",
      "অবশেষে",
      "হঠাৎ"
     ],
     "answer": 1
    },
    {
     "q": "I do not _____ this word. Please explain it.",
     "options": [
      "announce",
      "repeat me",
      "understand",
      "delay"
     ],
     "answer": 2
    },
    {
     "q": "'Finally' shows _____.",
     "options": [
      "a reason",
      "the first event",
      "a question",
      "the last event"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "She _____ when I knocked on the door.",
     "options": [
      "was sleeping",
      "sleeps",
      "is sleep",
      "sleep"
     ],
     "answer": 0
    },
    {
     "q": "They _____ football at five yesterday.",
     "options": [
      "is playing",
      "were playing",
      "plays",
      "play now"
     ],
     "answer": 1
    },
    {
     "q": "While I was walking, I _____ an old friend.",
     "options": [
      "meeting",
      "meets",
      "met",
      "meet"
     ],
     "answer": 2
    },
    {
     "q": "It _____ when we left home.",
     "options": [
      "rained every day",
      "rains now",
      "rain",
      "was raining"
     ],
     "answer": 3
    },
    {
     "q": "Choose the correct sentence.",
     "options": [
      "I was cooking when he came.",
      "I cooking when he came.",
      "I were cooking when he came.",
      "I was cook when he came."
     ],
     "answer": 0
    },
    {
     "q": "He _____ a letter when the light went out.",
     "options": [
      "is write",
      "was writing",
      "write",
      "writes"
     ],
     "answer": 1
    },
    {
     "q": "We were having dinner when the guests _____.",
     "options": [
      "arriving",
      "arrives",
      "arrived",
      "arrive"
     ],
     "answer": 2
    },
    {
     "q": "At midnight last night, the baby _____.",
     "options": [
      "is cry",
      "cries",
      "cry",
      "was crying"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "You hear: 'The bus will arrive in ten minutes.' The bus will come _____.",
     "options": [
      "in ten minutes",
      "tomorrow",
      "never",
      "now"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'First wash your hands, then sit for lunch.' What should you do first?",
     "options": [
      "Go out",
      "Wash your hands",
      "Sit for lunch",
      "Cook rice"
     ],
     "answer": 1
    },
    {
     "q": "You hear: 'Suddenly, the dog ran away.' The dog _____.",
     "options": [
      "came home",
      "barked slowly",
      "ran away",
      "slept"
     ],
     "answer": 2
    },
    {
     "q": "You hear: 'The meeting starts at three and ends at four.' How long is the meeting?",
     "options": [
      "Three hours",
      "Thirty minutes",
      "Two hours",
      "One hour"
     ],
     "answer": 3
    },
    {
     "q": "You hear: 'Please bring your ID card tomorrow.' You must bring _____.",
     "options": [
      "your ID card",
      "money",
      "food",
      "a book"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'Finally, we won the match.' The result was _____.",
     "options": [
      "cancelled",
      "a win",
      "a loss",
      "a draw"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'The library closes at eight. Students must leave before that.' Students must leave _____.",
     "options": [
      "tomorrow",
      "at nine",
      "before eight",
      "after eight"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'Rina was studying when her mother called her for dinner.' Rina was _____.",
     "options": [
      "cooking",
      "eating",
      "sleeping",
      "studying"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'The announcement said the flight was delayed.' The flight was _____.",
     "options": [
      "late",
      "cancelled forever",
      "empty",
      "early"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'First, boil the water. Then add the tea leaves.' After boiling water, you _____.",
     "options": [
      "buy sugar",
      "add tea leaves",
      "drink tea",
      "wash cups"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'He listened carefully and understood everything.' He understood _____.",
     "options": [
      "the song",
      "only half",
      "everything",
      "nothing"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write 5-6 sentences about what you were doing yesterday evening.",
     "model": "Yesterday evening, I was studying English at home. My mother was preparing dinner in the kitchen. Suddenly, my friend called me on the phone. We talked about our plan for Friday. After the call, I finished my homework and went to sleep."
    },
    {
     "prompt": "Write a short announcement for a delayed class.",
     "model": "Attention students, today's English class will start thirty minutes late because of heavy rain. Please wait in the classroom quietly. The class will begin at eleven o'clock. We are sorry for the delay."
    },
    {
     "prompt": "Write a story in 6 sentences using first, then, suddenly and finally.",
     "model": "First, we started our journey early in the morning. Then, we stopped at a village for breakfast. Suddenly, our bus had a flat tyre. We waited beside the road for one hour. A kind driver helped us fix it. Finally, we reached our destination safely."
    },
    {
     "prompt": "Write 5 sentences about a journey you remember.",
     "model": "I still remember my train journey to Sylhet. The green hills looked beautiful through the window. I drank tea and listened to music during the trip. My cousin was waiting for me at the station. It was one of my happiest journeys."
    }
   ],
   "speaking": [
    {
     "prompt": "Describe what you were doing at 8 pm last night.",
     "model": "At eight last night, I was having dinner with my family. We were talking about our day. After dinner, I watched the news for a while. Then I practised English speaking for twenty minutes."
    },
    {
     "prompt": "Tell a short story about a rainy day.",
     "model": "One afternoon, I was returning home from the office. Suddenly, heavy rain started and the road filled with water. I waited under a shop roof with other people. Finally, the rain stopped and I reached home safely."
    },
    {
     "prompt": "Ask someone to repeat and explain something you did not understand.",
     "model": "Sorry, I did not understand that part. Could you repeat it slowly, please? What does this word mean? Thank you, now I understand it clearly."
    },
    {
     "prompt": "Announce a change of time for a meeting.",
     "model": "Attention everyone, our meeting will start at four instead of three today. Please bring your notebooks with you. We will finish by five o'clock. Thank you for your patience."
    }
   ]
  }
 },
 {
  "level": 18,
  "title": "Reading Adventure",
  "objectives": [
   "অজানা শব্দ থাকলেও পুরো passage-এর মূল ভাব বুঝতে পারবে",
   "প্রসঙ্গ (context) দেখে নতুন শব্দের অর্থ অনুমান করতে পারবে",
   "Relative clause-সহ লম্বা বাক্য ভেঙে সহজে পড়তে পারবে"
  ],
  "teacherLesson": "Reading-এ সবচেয়ে বড় ভুল হলো প্রতিটি অজানা শব্দে থেমে যাওয়া। প্রথমে পুরো passage একবার দ্রুত পড়ো এবং মূল ভাব ধরো: লেখক কী বলতে চাইছেন? তারপর দ্বিতীয়বার পড়ে বিস্তারিত তথ্য খোঁজো। অজানা শব্দের অর্থ প্রসঙ্গ থেকে অনুমান করো। উদাহরণ: 'The ancient house was very old and broken.' এখানে ancient মানে প্রাচীন, কারণ পাশেই old and broken আছে। লম্বা বাক্য দেখলে who/which/that দিয়ে শুরু অংশটিকে আলাদা করে পড়ো: 'The boy who won the prize is my brother' — মূল বাক্য The boy is my brother, মাঝের অংশ বাড়তি তথ্য। প্রতিদিন ১৫ মিনিট ছোট গল্প বা সংবাদ পড়ার অভ্যাস করলে reading গতি ও বোধ দুটোই বাড়বে।",
  "vocabulary": [
   {
    "word": "ancient",
    "bangla": "প্রাচীন",
    "type": "adjective",
    "example": "We visited an ancient temple.",
    "exampleBangla": "আমরা একটি প্রাচীন মন্দির দেখতে গিয়েছিলাম।",
    "pronunciation": "এইনশেন্ট"
   },
   {
    "word": "journey",
    "bangla": "যাত্রা / ভ্রমণ",
    "type": "noun",
    "example": "The journey took six hours.",
    "exampleBangla": "যাত্রাটিতে ছয় ঘণ্টা লেগেছিল।",
    "pronunciation": "জার্নি"
   },
   {
    "word": "discover",
    "bangla": "আবিষ্কার করা / খুঁজে পাওয়া",
    "type": "verb",
    "example": "She discovered a new word in the story.",
    "exampleBangla": "সে গল্পে একটি নতুন শব্দ খুঁজে পেল।",
    "pronunciation": "ডিসকভার"
   },
   {
    "word": "brave",
    "bangla": "সাহসী",
    "type": "adjective",
    "example": "The brave boy saved the cat.",
    "exampleBangla": "সাহসী ছেলেটি বিড়ালটিকে বাঁচাল।",
    "pronunciation": "ব্রেভ"
   },
   {
    "word": "treasure",
    "bangla": "ধনসম্পদ / গুপ্তধন",
    "type": "noun",
    "example": "They found a box of treasure.",
    "exampleBangla": "তারা এক বাক্স গুপ্তধন পেল।",
    "pronunciation": "ট্রেজার"
   },
   {
    "word": "mysterious",
    "bangla": "রহস্যময়",
    "type": "adjective",
    "example": "A mysterious man came at night.",
    "exampleBangla": "রাতে একজন রহস্যময় লোক এলো।",
    "pronunciation": "মিস্টিরিয়াস"
   },
   {
    "word": "chapter",
    "bangla": "অধ্যায়",
    "type": "noun",
    "example": "I finished the first chapter today.",
    "exampleBangla": "আজ আমি প্রথম অধ্যায় শেষ করলাম।",
    "pronunciation": "চ্যাপ্টার"
   },
   {
    "word": "author",
    "bangla": "লেখক",
    "type": "noun",
    "example": "The author wrote many stories.",
    "exampleBangla": "লেখক অনেক গল্প লিখেছেন।",
    "pronunciation": "অথর"
   },
   {
    "word": "imagine",
    "bangla": "কল্পনা করা",
    "type": "verb",
    "example": "Imagine a world without books.",
    "exampleBangla": "বই ছাড়া একটি পৃথিবী কল্পনা করো।",
    "pronunciation": "ইম্যাজিন"
   },
   {
    "word": "adventure",
    "bangla": "অভিযান / রোমাঞ্চকর অভিজ্ঞতা",
    "type": "noun",
    "example": "Reading is a great adventure.",
    "exampleBangla": "পড়া একটি দারুণ অভিযান।",
    "pronunciation": "অ্যাডভেঞ্চার"
   }
  ],
  "grammar": {
   "title": "Relative Clauses: who / which / that",
   "ruleBangla": "Relative clause মূল বাক্যের কোনো ব্যক্তি বা বস্তু সম্পর্কে বাড়তি তথ্য দেয়। ব্যক্তির জন্য who, বস্তু বা প্রাণীর জন্য which, আর দুটোর ক্ষেত্রেই that ব্যবহার করা যায়। গঠন: The man who lives next door is a teacher. The book which I bought yesterday is interesting. লম্বা বাক্য পড়ার সময় who/which/that থেকে পরের অংশটিকে আলাদা করে বুঝলে অর্থ সহজ হয়।",
   "examples": [
    {
     "en": "The girl who won the prize is my sister.",
     "bn": "যে মেয়েটি পুরস্কার জিতেছে সে আমার বোন।"
    },
    {
     "en": "The book which you gave me is very useful.",
     "bn": "তুমি যে বইটি আমাকে দিয়েছ তা খুব উপকারী।"
    },
    {
     "en": "This is the house that my grandfather built.",
     "bn": "এটি সেই বাড়ি যা আমার দাদা তৈরি করেছিলেন।"
    },
    {
     "en": "Students who read every day learn faster.",
     "bn": "যে শিক্ষার্থীরা প্রতিদিন পড়ে তারা দ্রুত শেখে।"
    }
   ],
   "pattern": "মানুষ + who · জিনিস + which/that · জায়গা + where · যার + whose"
  },
  "listening": {
   "script": "Teacher: Today we will read a story about a brave sailor. Student: Sir, is the story very long? Teacher: No, it has only three short chapters. Student: What is the story about? Teacher: It is about a man who finds a mysterious island. Student: That sounds exciting, I love adventure stories. Teacher: Then open your book to page twenty and start reading.",
   "questions": [
    {
     "q": "What is the story about?",
     "options": [
      "A brave sailor",
      "A doctor",
      "A teacher",
      "A farmer"
     ],
     "answer": 0
    },
    {
     "q": "How many chapters does the story have?",
     "options": [
      "Two",
      "Three",
      "Five",
      "Ten"
     ],
     "answer": 1
    },
    {
     "q": "To which page should students open the book?",
     "options": [
      "Page ten",
      "Page thirty",
      "Page twenty",
      "Page fifteen"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "তুমি পড়া একটি গল্প বা বই সম্পর্কে ৫-৬ বাক্যে বলো: গল্পটি কার, কী নিয়ে, তোমার কেন ভালো লেগেছে।",
   "modelAnswer": "Recently I read a story about a brave young sailor. He travelled across the sea and discovered a mysterious island. The story was exciting because every chapter had a surprise. I liked the sailor who never gave up. This book taught me that courage can change our life.",
   "phrases": [
    "The story is about ...",
    "The main character is ...",
    "I liked it because ...",
    "It taught me that ..."
   ]
  },
  "reading": {
   "passage": "In a small village beside a river, there lived an old man named Karim who loved books more than anything. His tiny house was full of stories about kings, sailors and mysterious lands. Every evening, children from the village came to his house to listen to a new adventure. One winter night, he told them about a brave girl who crossed a dark forest to save her brother. The children listened with wide eyes and forgot the cold outside. When the story ended, a little girl asked, 'Can I also become brave like her?' Karim smiled and gave her a book. 'Read every day,' he said, 'and your mind will travel to places your feet cannot go.' From that day, the children started a small reading club, and the village slowly filled with young readers who dreamed big dreams.",
   "questions": [
    {
     "q": "Why did children come to Karim's house every evening?",
     "options": [
      "To eat dinner",
      "To learn farming",
      "To play games",
      "To listen to stories"
     ],
     "answer": 3
    },
    {
     "q": "What was the winter night story about?",
     "options": [
      "A brave girl who saved her brother",
      "A mysterious treasure",
      "A king and his gold",
      "A sailor and a ship"
     ],
     "answer": 0
    },
    {
     "q": "What did the children start after that night?",
     "options": [
      "A football team",
      "A reading club",
      "A market",
      "A school"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "তোমার প্রিয় গল্পের সারাংশ ৬-৮ বাক্যে লেখো। who/which/that অন্তত দুবার ব্যবহার করো।",
   "modelAnswer": "My favourite story is about a poor boy who found a magic lamp. The lamp, which was old and dusty, had a kind genie inside it. The boy did not ask for gold; he asked for education for all the children in his village. The genie built a beautiful school that everyone loved. This story teaches us that knowledge is the greatest treasure."
  },
  "quiz": [
   {
    "q": "The man _____ lives next door is a doctor.",
    "options": [
     "where",
     "when",
     "who",
     "which"
    ],
    "answer": 2
   },
   {
    "q": "This is the book _____ I bought yesterday.",
    "options": [
     "who",
     "whose name",
     "whom person",
     "which"
    ],
    "answer": 3
   },
   {
    "q": "'Ancient' means _____.",
    "options": [
     "প্রাচীন",
     "দামি",
     "নতুন",
     "ছোট"
    ],
    "answer": 0
   },
   {
    "q": "Students _____ practise daily improve fast.",
    "options": [
     "which",
     "who",
     "where",
     "what"
    ],
    "answer": 1
   },
   {
    "q": "'Mysterious' is closest to _____.",
    "options": [
     "পরিষ্কার",
     "শান্ত",
     "রহস্যময়",
     "সাধারণ"
    ],
    "answer": 2
   },
   {
    "q": "Choose the correct sentence.",
    "options": [
     "The girl which won is happy.",
     "The girl when won is happy.",
     "The girl where won is happy.",
     "The girl who won is happy."
    ],
    "answer": 3
   }
  ],
  "revision": [
   "প্রথমে দ্রুত পড়ে মূল ভাব ধরো, তারপর বিস্তারিত তথ্যের জন্য আবার পড়ো",
   "অজানা শব্দে থামবে না — প্রসঙ্গ থেকে অর্থ অনুমান করো",
   "who = ব্যক্তি, which = বস্তু, that = দুটোই; লম্বা বাক্য ভেঙে পড়ো",
   "প্রতিদিন ১৫ মিনিট গল্প বা সংবাদ পড়ে ৩টি নতুন শব্দ খাতায় লেখো"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "'Discover' means _____.",
     "options": [
      "আবিষ্কার করা",
      "লুকানো",
      "হারানো",
      "ভাঙা"
     ],
     "answer": 0
    },
    {
     "q": "A brave person is not afraid of _____.",
     "options": [
      "food",
      "danger",
      "books",
      "sleep"
     ],
     "answer": 1
    },
    {
     "q": "The _____ of the book is a famous writer.",
     "options": [
      "treasure",
      "journey",
      "author",
      "chapter"
     ],
     "answer": 2
    },
    {
     "q": "We went on a long _____ by train.",
     "options": [
      "imagine",
      "chapter",
      "author",
      "journey"
     ],
     "answer": 3
    },
    {
     "q": "'Treasure' means _____.",
     "options": [
      "গুপ্তধন",
      "যাত্রা",
      "অধ্যায়",
      "গল্প"
     ],
     "answer": 0
    },
    {
     "q": "Imagine a city under the sea. 'Imagine' means _____.",
     "options": [
      "ভুলে যাওয়া",
      "কল্পনা করা",
      "কেনা",
      "দৌড়ানো"
     ],
     "answer": 1
    },
    {
     "q": "An adventure is _____.",
     "options": [
      "a school subject",
      "a type of food",
      "an exciting experience",
      "a boring day"
     ],
     "answer": 2
    },
    {
     "q": "I read two _____ of the novel yesterday.",
     "options": [
      "journeys",
      "authors",
      "treasures",
      "chapters"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "The teacher _____ teaches us English is kind.",
     "options": [
      "who",
      "when",
      "where",
      "which"
     ],
     "answer": 0
    },
    {
     "q": "The phone _____ I bought is new.",
     "options": [
      "who",
      "which",
      "whom",
      "whose person"
     ],
     "answer": 1
    },
    {
     "q": "This is the school _____ I studied.",
     "options": [
      "which",
      "whom",
      "where",
      "who"
     ],
     "answer": 2
    },
    {
     "q": "People _____ read books gain knowledge.",
     "options": [
      "what",
      "which",
      "where",
      "who"
     ],
     "answer": 3
    },
    {
     "q": "The cat _____ lives in our house is white.",
     "options": [
      "which",
      "when",
      "who",
      "where"
     ],
     "answer": 0
    },
    {
     "q": "Choose the correct sentence.",
     "options": [
      "The boy which helped me is Arif.",
      "The boy who helped me is Arif.",
      "The boy where helped me is Arif.",
      "The boy when helped me is Arif."
     ],
     "answer": 1
    },
    {
     "q": "The story _____ you told was interesting.",
     "options": [
      "where",
      "when",
      "that",
      "who person"
     ],
     "answer": 2
    },
    {
     "q": "A dictionary is a book _____ gives word meanings.",
     "options": [
      "whom person",
      "who",
      "where",
      "which"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "You hear: 'Open your book to page fifty.' You should open page _____.",
     "options": [
      "fifty",
      "forty",
      "fifteen",
      "five"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'The story has ten chapters.' How many chapters?",
     "options": [
      "Two",
      "Ten",
      "Twenty",
      "One"
     ],
     "answer": 1
    },
    {
     "q": "You hear: 'She reads a story every night before sleep.' When does she read?",
     "options": [
      "At noon",
      "Never",
      "At night",
      "In the morning"
     ],
     "answer": 2
    },
    {
     "q": "You hear: 'The author wrote this book in 1990.' The book was written in _____.",
     "options": [
      "1980",
      "2010",
      "2000",
      "1990"
     ],
     "answer": 3
    },
    {
     "q": "You hear: 'This novel is about a journey to the moon.' The novel is about _____.",
     "options": [
      "a journey to the moon",
      "a king",
      "a sea journey",
      "a village"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'Please return the book by Sunday.' The book must be returned by _____.",
     "options": [
      "Monday",
      "Sunday",
      "Friday",
      "Saturday"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'The old bridge, which was built a hundred years ago, is still strong.' The bridge is _____.",
     "options": [
      "broken",
      "small",
      "a hundred years old",
      "new"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'Mina, who loves painting, won the art prize.' Who won the prize?",
     "options": [
      "The teacher",
      "Nobody",
      "Her brother",
      "Mina"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'The mysterious box was locked, and nobody had the key.' Nobody could open the box because _____.",
     "options": [
      "there was no key",
      "it was lost",
      "it was heavy",
      "it was empty"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'Reading every day improves vocabulary and imagination.' Reading improves _____.",
     "options": [
      "only speed",
      "vocabulary and imagination",
      "handwriting only",
      "nothing"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'The sailor crossed the sea to find a new land.' The sailor wanted to _____.",
     "options": [
      "build a house",
      "meet a king",
      "find a new land",
      "catch fish"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write a summary of a story you like in 5-6 sentences.",
     "model": "The story is about a clever fox who wanted to eat grapes from a tall tree. He jumped many times but could not reach them. Finally, he walked away and said the grapes were sour. The story teaches us that people often blame what they cannot get."
    },
    {
     "prompt": "Describe your favourite book and why you like it.",
     "model": "My favourite book is a collection of short adventure stories. Each story takes me to a new place and teaches me a lesson. The language is simple, so I can read it without difficulty. I read a few pages every night before sleeping."
    },
    {
     "prompt": "Write 5 sentences about a mysterious place you imagine.",
     "model": "I imagine an old house at the end of our village road. Its windows are always closed, and nobody knows who lives there. At night, a soft light burns in one room. People say a writer who loved silence lives inside. One day, I want to knock on its door and discover the truth."
    },
    {
     "prompt": "Write about the benefits of reading every day.",
     "model": "Reading every day improves our vocabulary and knowledge. It makes our imagination stronger and our mind calmer. Good readers can understand lessons faster at school and college. Even fifteen minutes of daily reading can change our life slowly."
    }
   ],
   "speaking": [
    {
     "prompt": "Talk about a book or story you read recently.",
     "model": "Recently I read a story about a brave girl in a village. She helped her family during a flood and saved many people. I liked her courage and kindness. The story inspired me to help others in danger."
    },
    {
     "prompt": "Describe a character you like from a story.",
     "model": "My favourite character is a young sailor who never gave up. He crossed storms and unknown seas with courage. He was kind to everyone he met. I want to be brave and honest like him."
    },
    {
     "prompt": "Explain why reading is important for students.",
     "model": "Reading is important because it increases knowledge and vocabulary. Students who read regularly understand their lessons better. Reading also improves writing and speaking. That is why every student should read daily."
    },
    {
     "prompt": "Retell a short story in your own words.",
     "model": "Once there was a thirsty crow who found a pot with little water. The water was too low for his beak. He dropped stones into the pot one by one. Finally, the water rose and he drank happily."
    }
   ]
  }
 },
 {
  "level": 19,
  "title": "Writing Academy",
  "objectives": [
   "Linking word ব্যবহার করে সাজানো paragraph লিখতে পারবে",
   "Formal ও informal লেখার পার্থক্য বুঝে email/চিঠি লিখতে পারবে",
   "লেখার আগে plan করা ও পরে ভুল যাচাই করার অভ্যাস গড়তে পারবে"
  ],
  "teacherLesson": "ভালো লেখা মানে কঠিন শব্দ নয়, সাজানো ভাবনা। প্রথমে plan করো: মূল বক্তব্য কী, কোন কোন point আসবে। তারপর linking word দিয়ে বাক্যগুলো জোড়া দাও: First (প্রথমে), Secondly (দ্বিতীয়ত), However (তবে), Because (কারণ), For example (উদাহরণস্বরূপ), Finally (অবশেষে)। উদাহরণ: 'English is important. First, it helps us get a good job. Secondly, we can communicate with people worldwide. Therefore, we should practise it every day.' দেখো, প্রতিটি বাক্য আগেরটির সঙ্গে যুক্ত। Formal লেখায় Dear Sir/Madam এবং Yours faithfully, বন্ধুর চিঠিতে Dear Arif এবং Take care ব্যবহার হয়। লেখা শেষে অবশ্যই একবার পড়ে বানান, capital letter ও full stop যাচাই করো।",
  "vocabulary": [
   {
    "word": "therefore",
    "bangla": "সুতরাং / অতএব",
    "type": "linking word",
    "example": "It was raining; therefore, we stayed home.",
    "exampleBangla": "বৃষ্টি হচ্ছিল; সুতরাং আমরা বাসায় থাকলাম।",
    "pronunciation": "দেয়ারফোর"
   },
   {
    "word": "however",
    "bangla": "তবে / কিন্তু",
    "type": "linking word",
    "example": "He is poor; however, he is honest.",
    "exampleBangla": "সে গরিব; তবে সে সৎ।",
    "pronunciation": "হাউএভার"
   },
   {
    "word": "for example",
    "bangla": "উদাহরণস্বরূপ",
    "type": "phrase",
    "example": "Many fruits are healthy, for example, mango.",
    "exampleBangla": "অনেক ফল স্বাস্থ্যকর, উদাহরণস্বরূপ আম।",
    "pronunciation": "ফর ইগজাম্পল"
   },
   {
    "word": "in addition",
    "bangla": "এছাড়াও",
    "type": "phrase",
    "example": "In addition, he can speak Hindi.",
    "exampleBangla": "এছাড়াও সে হিন্দি বলতে পারে।",
    "pronunciation": "ইন অ্যাডিশন"
   },
   {
    "word": "conclusion",
    "bangla": "উপসংহার",
    "type": "noun",
    "example": "In conclusion, practice makes us perfect.",
    "exampleBangla": "উপসংহারে, অনুশীলনই আমাদের নিখুঁত করে।",
    "pronunciation": "কনক্লুশন"
   },
   {
    "word": "formal",
    "bangla": "আনুষ্ঠানিক",
    "type": "adjective",
    "example": "Write a formal email to your manager.",
    "exampleBangla": "তোমার ম্যানেজারকে একটি আনুষ্ঠানিক ইমেইল লেখো।",
    "pronunciation": "ফরমাল"
   },
   {
    "word": "paragraph",
    "bangla": "অনুচ্ছেদ",
    "type": "noun",
    "example": "Write a paragraph about your village.",
    "exampleBangla": "তোমার গ্রাম সম্পর্কে একটি অনুচ্ছেদ লেখো।",
    "pronunciation": "প্যারাগ্রাফ"
   },
   {
    "word": "opinion",
    "bangla": "মতামত",
    "type": "noun",
    "example": "In my opinion, English is easy to learn.",
    "exampleBangla": "আমার মতে, ইংরেজি শেখা সহজ।",
    "pronunciation": "অপিনিয়ন"
   },
   {
    "word": "improve",
    "bangla": "উন্নত করা",
    "type": "verb",
    "example": "Writing daily will improve your English.",
    "exampleBangla": "প্রতিদিন লিখলে তোমার ইংরেজি উন্নত হবে।",
    "pronunciation": "ইমপ্রুভ"
   },
   {
    "word": "check",
    "bangla": "যাচাই করা",
    "type": "verb",
    "example": "Please check your spelling before submitting.",
    "exampleBangla": "জমা দেওয়ার আগে বানান যাচাই করো।",
    "pronunciation": "চেক"
   }
  ],
  "grammar": {
   "title": "Linking Words for Paragraphs",
   "ruleBangla": "Linking word বাক্য ও ভাবনার মধ্যে সম্পর্ক দেখায়। ক্রম বোঝাতে First, Secondly, Finally; বিপরীত ভাব বোঝাতে However, But; কারণ বোঝাতে Because; ফলাফল বোঝাতে Therefore, So; উদাহরণ দিতে For example। However ও Therefore সাধারণত বাক্যের শুরুতে বসে এবং পরে comma হয়: However, he did not give up. Because বাক্যের মাঝে বসে: I stayed home because I was sick.",
   "examples": [
    {
     "en": "First, wash your hands. Secondly, sit down to eat.",
     "bn": "প্রথমে হাত ধোও। দ্বিতীয়ত, খেতে বসো।"
    },
    {
     "en": "He worked hard; however, he failed the exam.",
     "bn": "সে কঠোর পরিশ্রম করল; তবে পরীক্ষায় ফেল করল।"
    },
    {
     "en": "I was tired, therefore I went to bed early.",
     "bn": "আমি ক্লান্ত ছিলাম, সুতরাং তাড়াতাড়ি ঘুমাতে গেলাম।"
    },
    {
     "en": "She stayed home because she was ill.",
     "bn": "সে বাসায় থাকল কারণ সে অসুস্থ ছিল।"
    }
   ],
   "pattern": "First, … Secondly, … However, … Therefore, … In conclusion, …"
  },
  "listening": {
   "script": "Teacher: Today we will write a paragraph about our school. First, write the topic sentence. Then, add three supporting points with examples. Student: Sir, can we use linking words? Teacher: Of course, use first, secondly and finally. Student: How many words should we write? Teacher: About one hundred words, and check your spelling at the end.",
   "questions": [
    {
     "q": "What will the students write about?",
     "options": [
      "Their school",
      "Their village",
      "A journey",
      "Their family"
     ],
     "answer": 0
    },
    {
     "q": "What should they write first?",
     "options": [
      "Examples",
      "The topic sentence",
      "Linking words",
      "The conclusion"
     ],
     "answer": 1
    },
    {
     "q": "How many words should they write?",
     "options": [
      "About twenty",
      "About fifty",
      "About one hundred",
      "About two hundred"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "ইংরেজি শেখা কেন গুরুত্বপূর্ণ — First, Secondly, Finally ব্যবহার করে ৫-৬ বাক্যে তোমার মতামত বলো।",
   "modelAnswer": "In my opinion, learning English is very important. First, it helps us get a better job. Secondly, we can communicate with people from other countries. In addition, most books and videos on the internet are in English. Therefore, we should practise English every day.",
   "phrases": [
    "In my opinion, ...",
    "First, ... Secondly, ... Finally, ...",
    "For example, ...",
    "Therefore, ..."
   ]
  },
  "reading": {
   "passage": "Many students think writing English is very difficult, but actually it is a skill that grows with practice. The secret is to start small. First, write five simple sentences about your day. Secondly, read them aloud and check for mistakes. In addition, keep a notebook of new words and use them in your own sentences. For example, if you learn the word 'however', write a sentence with it the same day. However, do not worry about making mistakes, because every writer makes them. What matters is writing regularly, even for ten minutes. A teacher in Dhaka once said, 'A page a day keeps fear away.' Her students followed this advice and within three months, their writing became clear and confident. Therefore, pick up your pen today and write your first paragraph without fear.",
   "questions": [
    {
     "q": "What is the secret of good writing according to the passage?",
     "options": [
      "Writing long essays",
      "Memorising grammar rules",
      "Using difficult words",
      "Starting small and practising regularly"
     ],
     "answer": 3
    },
    {
     "q": "What should students do with new words?",
     "options": [
      "Write sentences with them the same day",
      "Forget them",
      "Ask the teacher",
      "Only read them"
     ],
     "answer": 0
    },
    {
     "q": "How long did the teacher's students take to improve?",
     "options": [
      "One year",
      "Three months",
      "Ten days",
      "Three weeks"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "'আমার প্রিয় শখ' বিষয়ে linking word ব্যবহার করে ৮-১০ বাক্যের একটি paragraph লেখো।",
   "modelAnswer": "My favourite hobby is making videos. First, I enjoy planning a story and writing its script. Secondly, shooting and editing teach me new technical skills. For example, I recently learned how to add subtitles and background music. In addition, my videos help me connect with many people. However, making a good video takes time and patience. Therefore, I work on my hobby every weekend. In conclusion, video making is not only fun but also useful for my future."
  },
  "quiz": [
   {
    "q": "He was sick; _____, he went to the office.",
    "options": [
     "for example",
     "because",
     "however",
     "first"
    ],
    "answer": 2
   },
   {
    "q": "Which linking word shows a result?",
    "options": [
     "However",
     "First",
     "Secondly",
     "Therefore"
    ],
    "answer": 3
   },
   {
    "q": "I stayed home _____ it was raining.",
    "options": [
     "because",
     "finally",
     "however",
     "therefore"
    ],
    "answer": 0
   },
   {
    "q": "'In my opinion' is used to _____.",
    "options": [
     "ask a question",
     "give your view",
     "give an order",
     "say sorry"
    ],
    "answer": 1
   },
   {
    "q": "Choose the correct sentence.",
    "options": [
     "He however poor is happy.",
     "However he is poor, he is happy.",
     "He is poor; however, he is happy.",
     "However, poor he is happy."
    ],
    "answer": 2
   },
   {
    "q": "A formal email usually begins with _____.",
    "options": [
     "Hi buddy",
     "Hey there",
     "Yo friend",
     "Dear Sir/Madam"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "লেখার আগে plan করো: মূল বক্তব্য ও pointগুলো সাজিয়ে নাও",
   "First, Secondly, However, Therefore, Finally দিয়ে বাক্য জোড়া দাও",
   "Formal লেখায় Dear Sir/Madam, বন্ধুর ক্ষেত্রে Dear + নাম ব্যবহার করো",
   "লেখা শেষে বানান, capital letter ও punctuation যাচাই করো"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "'However' shows _____.",
     "options": [
      "contrast",
      "time",
      "result",
      "example"
     ],
     "answer": 0
    },
    {
     "q": "'In addition' means _____.",
     "options": [
      "তবে",
      "এছাড়াও",
      "প্রথমে",
      "সুতরাং"
     ],
     "answer": 1
    },
    {
     "q": "The last part of an essay is the _____.",
     "options": [
      "example",
      "introduction",
      "conclusion",
      "title"
     ],
     "answer": 2
    },
    {
     "q": "'Formal' is the opposite of _____.",
     "options": [
      "serious",
      "official",
      "polite",
      "informal"
     ],
     "answer": 3
    },
    {
     "q": "Please _____ your answer before submitting.",
     "options": [
      "check",
      "paragraph",
      "improve me",
      "opinion"
     ],
     "answer": 0
    },
    {
     "q": "In my _____, regular practice is the key.",
     "options": [
      "conclusion",
      "opinion",
      "example",
      "paragraph"
     ],
     "answer": 1
    },
    {
     "q": "Writing daily will _____ your English.",
     "options": [
      "however",
      "check",
      "improve",
      "formal"
     ],
     "answer": 2
    },
    {
     "q": "'For example' is used to _____.",
     "options": [
      "end a letter",
      "ask a question",
      "show contrast",
      "give an example"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "First, boil the rice. _____, add salt.",
     "options": [
      "Secondly",
      "Therefore",
      "However",
      "Because"
     ],
     "answer": 0
    },
    {
     "q": "She was tired, _____ she went to bed early.",
     "options": [
      "however",
      "so",
      "for example",
      "first"
     ],
     "answer": 1
    },
    {
     "q": "He failed _____ he did not study.",
     "options": [
      "finally",
      "therefore",
      "because",
      "however"
     ],
     "answer": 2
    },
    {
     "q": "Choose the correct sentence.",
     "options": [
      "However, it rained, we played.",
      "However rained we played.",
      "It however rained, we played.",
      "It rained; however, we played."
     ],
     "answer": 3
    },
    {
     "q": "Many animals are useful, _____, cows give us milk.",
     "options": [
      "for example",
      "firstly",
      "however",
      "therefore"
     ],
     "answer": 0
    },
    {
     "q": "In conclusion, we should _____ every day.",
     "options": [
      "practises",
      "practise",
      "practised yesterday",
      "practising"
     ],
     "answer": 1
    },
    {
     "q": "_____ addition, he speaks three languages.",
     "options": [
      "For",
      "On",
      "In",
      "At"
     ],
     "answer": 2
    },
    {
     "q": "The plan was good; _____, it succeeded.",
     "options": [
      "however",
      "because",
      "first",
      "therefore"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "You hear: 'Write about one hundred and fifty words.' You should write _____.",
     "options": [
      "150 words",
      "50 words",
      "500 words",
      "15 words"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'Submit your essay by Monday.' The deadline is _____.",
     "options": [
      "Friday",
      "Monday",
      "Tuesday",
      "Sunday"
     ],
     "answer": 1
    },
    {
     "q": "You hear: 'Use a pen, not a pencil.' You must write with _____.",
     "options": [
      "chalk",
      "a pencil",
      "a pen",
      "a marker"
     ],
     "answer": 2
    },
    {
     "q": "You hear: 'First read the question carefully.' What should you do first?",
     "options": [
      "Write the answer",
      "Check spelling",
      "Count words",
      "Read the question"
     ],
     "answer": 3
    },
    {
     "q": "You hear: 'Your handwriting has improved a lot.' The teacher is _____.",
     "options": [
      "pleased",
      "angry",
      "confused",
      "sad"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'Please write your name at the top of the page.' Your name goes _____.",
     "options": [
      "in the middle",
      "at the top",
      "on the back",
      "at the bottom"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'However, the plan failed because of rain.' The plan failed because of _____.",
     "options": [
      "people",
      "money",
      "rain",
      "time"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'In conclusion, exercise keeps us healthy.' This sentence is probably _____.",
     "options": [
      "the beginning",
      "a question",
      "an example",
      "the ending"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'First, mix the flour. Secondly, add water.' After mixing flour, you _____.",
     "options": [
      "add water",
      "bake it",
      "wash it",
      "eat it"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'Dear Sir, I am writing to apply for the job.' This is a _____ letter.",
     "options": [
      "informal",
      "formal",
      "funny",
      "friendly"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'For example, Dhaka is a crowded city.' The writer gives Dhaka as _____.",
     "options": [
      "an opinion",
      "a conclusion",
      "an example",
      "a question"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write a paragraph about the importance of clean water.",
     "model": "Clean water is essential for our life. First, we need it for drinking and cooking every day. Secondly, clean water prevents many diseases. However, many people still do not get safe water. Therefore, we should keep our rivers and ponds clean. In conclusion, protecting water means protecting life."
    },
    {
     "prompt": "Write a formal email to your manager asking for one day of leave.",
     "model": "Dear Sir, I am writing to request one day of leave tomorrow because of a family matter. I will complete my urgent tasks today and hand over my duties to my colleague. I shall be grateful if you kindly approve my leave. Yours faithfully, Abdul Latif."
    },
    {
     "prompt": "Write your opinion: Is a mobile phone useful for students?",
     "model": "In my opinion, a mobile phone is useful for students if it is used properly. First, students can search for lessons and watch educational videos. Secondly, they can communicate with teachers easily. However, too much gaming wastes study time. Therefore, students should use phones wisely and for a limited time."
    },
    {
     "prompt": "Write a paragraph about your hometown.",
     "model": "My hometown is a peaceful place surrounded by green fields. First, the people here are friendly and helpful. Secondly, there is a river where children play in the afternoon. For example, every Friday families gather on its bank. In conclusion, I love my hometown and feel proud of it."
    }
   ],
   "speaking": [
    {
     "prompt": "Give your opinion on learning English online.",
     "model": "In my opinion, learning English online is very convenient. First, we can learn from home at any time. Secondly, there are many free videos and apps. However, we must be disciplined and practise speaking regularly. Therefore, online learning works well for serious learners."
    },
    {
     "prompt": "Explain how to write a good paragraph.",
     "model": "First, choose a clear topic and write a topic sentence. Then, add supporting points with examples. Use linking words like first, however and therefore. Finally, end with a conclusion and check your spelling."
    },
    {
     "prompt": "Compare city life and village life in 5 sentences.",
     "model": "City life is busy and full of opportunities. However, it is noisy and expensive. Village life is peaceful and close to nature, but jobs are fewer there. In my opinion, both have good and bad sides. I prefer the village for its calm environment."
    },
    {
     "prompt": "Describe your plan to improve your writing.",
     "model": "I plan to write a short paragraph every day. First, I will choose simple topics from my daily life. Then, I will check my mistakes with a dictionary. In addition, I will read good English articles to learn new styles. Within three months, I hope my writing will improve a lot."
    }
   ]
  }
 },
 {
  "level": 20,
  "title": "Real English World",
  "objectives": [
   "অফিস, ভ্রমণ ও অনলাইন জগতে আত্মবিশ্বাসের সঙ্গে ইংরেজি ব্যবহার করতে পারবে",
   "শর্তসাপেক্ষ বাক্য (If...will/would) দিয়ে ভবিষ্যৎ পরিকল্পনা ও কল্পনা প্রকাশ করতে পারবে",
   "নিজের লক্ষ্য ও স্বপ্ন ইংরেজিতে স্পষ্টভাবে বলতে ও লিখতে পারবে"
  ],
  "teacherLesson": "এবার ইংরেজিকে বই থেকে বের করে আসল জীবনে নিয়ে যাও। অফিসে বলো 'I will submit the report by tomorrow.' ভ্রমণে বলো 'I would like to book a room for two nights.' অনলাইনে লেখো 'Thank you for your message. I will reply soon.' আজকের মূল grammar হলো conditional: বাস্তব সম্ভাবনায় If + present, will + verb — 'If I practise daily, I will speak fluently.' আর কল্পনা বা অবাস্তব ইচ্ছায় If + past, would + verb — 'If I had a lot of money, I would build a school.' মনে রাখো, ভুল করা শেখার অংশ; আসল জগতে যারা সাহস করে বলে, তারাই এগিয়ে যায়। প্রতিদিন একটি আসল পরিস্থিতিতে ইংরেজি ব্যবহার করো — বার্তা, ইমেইল বা কথোপকথনে।",
  "vocabulary": [
   {
    "word": "opportunity",
    "bangla": "সুযোগ",
    "type": "noun",
    "example": "This job is a great opportunity for me.",
    "exampleBangla": "এই চাকরিটি আমার জন্য দারুণ সুযোগ।",
    "pronunciation": "অপরচুনিটি"
   },
   {
    "word": "confident",
    "bangla": "আত্মবিশ্বাসী",
    "type": "adjective",
    "example": "Speak slowly and be confident.",
    "exampleBangla": "ধীরে বলো এবং আত্মবিশ্বাসী হও।",
    "pronunciation": "কনফিডেন্ট"
   },
   {
    "word": "goal",
    "bangla": "লক্ষ্য",
    "type": "noun",
    "example": "My goal is to speak English fluently.",
    "exampleBangla": "আমার লক্ষ্য সাবলীলভাবে ইংরেজি বলা।",
    "pronunciation": "গোল"
   },
   {
    "word": "achieve",
    "bangla": "অর্জন করা",
    "type": "verb",
    "example": "You can achieve your dream with hard work.",
    "exampleBangla": "কঠোর পরিশ্রমে তুমি তোমার স্বপ্ন অর্জন করতে পারো।",
    "pronunciation": "অ্যাচিভ"
   },
   {
    "word": "apply",
    "bangla": "আবেদন করা",
    "type": "verb",
    "example": "I will apply for this job tomorrow.",
    "exampleBangla": "আমি আগামীকাল এই চাকরির জন্য আবেদন করব।",
    "pronunciation": "অ্যাপ্লাই"
   },
   {
    "word": "interview",
    "bangla": "সাক্ষাৎকার",
    "type": "noun",
    "example": "She did well in the interview.",
    "exampleBangla": "সে সাক্ষাৎকারে ভালো করেছে।",
    "pronunciation": "ইন্টারভিউ"
   },
   {
    "word": "abroad",
    "bangla": "বিদেশে",
    "type": "adverb",
    "example": "He wants to study abroad.",
    "exampleBangla": "সে বিদেশে পড়তে চায়।",
    "pronunciation": "অ্যাব্রড"
   },
   {
    "word": "fluent",
    "bangla": "সাবলীল",
    "type": "adjective",
    "example": "She is fluent in English and Hindi.",
    "exampleBangla": "সে ইংরেজি ও হিন্দিতে সাবলীল।",
    "pronunciation": "ফ্লুয়েন্ট"
   },
   {
    "word": "future",
    "bangla": "ভবিষ্যৎ",
    "type": "noun",
    "example": "We must plan for our future.",
    "exampleBangla": "আমাদের ভবিষ্যতের জন্য পরিকল্পনা করতে হবে।",
    "pronunciation": "ফিউচার"
   },
   {
    "word": "experience",
    "bangla": "অভিজ্ঞতা",
    "type": "noun",
    "example": "He has five years of work experience.",
    "exampleBangla": "তার পাঁচ বছরের কাজের অভিজ্ঞতা আছে।",
    "pronunciation": "এক্সপিরিয়েন্স"
   }
  ],
  "grammar": {
   "title": "Conditionals: First and Second",
   "ruleBangla": "First Conditional বাস্তব সম্ভাবনা বোঝায়: If + Present Simple, will + verb — If it rains, we will stay home. Second Conditional কল্পনা বা বর্তমানে অবাস্তব অবস্থা বোঝায়: If + Past Simple, would + verb — If I were rich, I would help the poor. লক্ষ করো, second conditional-এ I/he/she-এর সঙ্গে were ব্যবহার হয়: If I were you, I would practise daily. If-অংশ আগে এলে মাঝে comma বসে।",
   "examples": [
    {
     "en": "If you study hard, you will pass the exam.",
     "bn": "তুমি মনোযোগ দিয়ে পড়লে পরীক্ষায় পাস করবে।"
    },
    {
     "en": "If it rains tomorrow, we will cancel the picnic.",
     "bn": "আগামীকাল বৃষ্টি হলে আমরা পিকনিক বাতিল করব।"
    },
    {
     "en": "If I had wings, I would fly over the sea.",
     "bn": "আমার ডানা থাকলে আমি সমুদ্রের ওপর দিয়ে উড়তাম।"
    },
    {
     "en": "If I were you, I would take this opportunity.",
     "bn": "আমি তোমার জায়গায় থাকলে এই সুযোগটি নিতাম।"
    }
   ],
   "pattern": "If + Present Simple, will + verb · If + Past Simple, would + verb"
  },
  "listening": {
   "script": "Interviewer: Good morning, please tell me about yourself. Candidate: Good morning, I have three years of experience in office work. Interviewer: Why do you want this job? Candidate: Because your company gives a great opportunity to grow. Interviewer: Can you speak English with foreign clients? Candidate: Yes, I am learning every day and I feel confident now. Interviewer: Thank you, we will inform you by email next week.",
   "questions": [
    {
     "q": "How much experience does the candidate have?",
     "options": [
      "Three years",
      "One year",
      "Five years",
      "Ten years"
     ],
     "answer": 0
    },
    {
     "q": "Why does the candidate want the job?",
     "options": [
      "It is near home",
      "Opportunity to grow",
      "High salary only",
      "Short working hours"
     ],
     "answer": 1
    },
    {
     "q": "How will the company inform the candidate?",
     "options": [
      "By phone",
      "By letter",
      "By email",
      "By message"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "একটি চাকরির interview-তে নিজের পরিচয়, অভিজ্ঞতা ও লক্ষ্য ৬ বাক্যে বলো।",
   "modelAnswer": "Good morning, my name is Abdul Latif. I work in a university admission office and I have experience in student service and record management. I am hardworking, honest and quick to learn new technology. My goal is to grow in my career and serve people better. I am improving my English every day to communicate confidently. Thank you for giving me this opportunity.",
   "phrases": [
    "I have experience in ...",
    "My goal is to ...",
    "I am confident that ...",
    "Thank you for this opportunity."
   ]
  },
  "reading": {
   "passage": "When Farhana first joined a software company in Dhaka, she could write English but was afraid to speak in meetings. Her manager told her, 'If you speak a little every day, you will become confident.' So Farhana made a small plan. She greeted her colleagues in English every morning and asked one question in every meeting. At first, she made many mistakes, but nobody laughed at her. Instead, her teammates helped her find the right words. Within six months, she was presenting her work to foreign clients on video calls. One day, a client said, 'Your English is clear and confident.' Farhana smiled and remembered her first silent days. She understood that fluency is not a gift for a few people; it is the result of small, brave steps taken every single day.",
   "questions": [
    {
     "q": "Why was Farhana silent in meetings at first?",
     "options": [
      "She was new to Dhaka",
      "She disliked her manager",
      "She had no work",
      "She was afraid to speak English"
     ],
     "answer": 3
    },
    {
     "q": "What was Farhana's small plan?",
     "options": [
      "To greet colleagues and ask one question daily",
      "To study grammar all night",
      "To avoid meetings",
      "To write only emails"
     ],
     "answer": 0
    },
    {
     "q": "What did Farhana learn in the end?",
     "options": [
      "Clients are strict",
      "Fluency comes from small daily steps",
      "Fluency is a gift",
      "Mistakes are shameful"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "তোমার ভবিষ্যৎ লক্ষ্য সম্পর্কে ৮ বাক্যের একটি paragraph লেখো। If-conditional অন্তত দুবার ব্যবহার করো।",
   "modelAnswer": "My goal is to become fluent in English and grow in my career. If I practise speaking every day, I will communicate confidently with anyone. I also want to build useful apps that help ordinary people. If I had more time and resources, I would create a free English learning app for Bangladeshi students. I know success needs patience and hard work. Therefore, I will take small steps every day and never give up. One day, I hope my work will make my family proud."
  },
  "quiz": [
   {
    "q": "If it rains, we _____ at home.",
    "options": [
     "stays",
     "would stay yesterday",
     "will stay",
     "staying"
    ],
    "answer": 2
   },
   {
    "q": "If I _____ rich, I would build a school.",
    "options": [
     "will be",
     "be",
     "am",
     "were"
    ],
    "answer": 3
   },
   {
    "q": "'Opportunity' means _____.",
    "options": [
     "সুযোগ",
     "সমস্যা",
     "অভিজ্ঞতা",
     "লক্ষ্য"
    ],
    "answer": 0
   },
   {
    "q": "If you practise daily, you _____ fluent.",
    "options": [
     "becomes yesterday",
     "will become",
     "becoming",
     "would became"
    ],
    "answer": 1
   },
   {
    "q": "'Fluent' describes a person who speaks _____.",
    "options": [
     "slowly with fear",
     "only one word",
     "smoothly and easily",
     "very loudly"
    ],
    "answer": 2
   },
   {
    "q": "Choose the correct sentence.",
    "options": [
     "If I am you, I would went.",
     "If I were you, I will goes.",
     "If I was you, I will went.",
     "If I were you, I would go."
    ],
    "answer": 3
   }
  ],
  "revision": [
   "বাস্তব সম্ভাবনায় If + present, will + verb; কল্পনায় If + past, would + verb",
   "অফিস, ভ্রমণ ও অনলাইনে প্রতিদিন অন্তত একবার আসল ইংরেজি ব্যবহার করো",
   "নিজের পরিচয়, অভিজ্ঞতা ও লক্ষ্য বলার বাক্যগুলো মুখস্থ করে অনুশীলন করো",
   "ভুলকে ভয় পেয়ো না — সাহস করে বলাই সাবলীল হওয়ার প্রথম ধাপ"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "'Goal' means _____.",
     "options": [
      "লক্ষ্য",
      "সুযোগ",
      "অভিজ্ঞতা",
      "ভবিষ্যৎ"
     ],
     "answer": 0
    },
    {
     "q": "She wants to study _____.",
     "options": [
      "confident",
      "abroad",
      "achieve",
      "fluent"
     ],
     "answer": 1
    },
    {
     "q": "You can _____ your dream with patience.",
     "options": [
      "interview",
      "apply me",
      "achieve",
      "future"
     ],
     "answer": 2
    },
    {
     "q": "He will _____ for the job online.",
     "options": [
      "fluent",
      "confident",
      "achieve",
      "apply"
     ],
     "answer": 3
    },
    {
     "q": "A confident speaker speaks _____.",
     "options": [
      "with self-belief",
      "with fear",
      "very quietly",
      "only in Bangla"
     ],
     "answer": 0
    },
    {
     "q": "'Experience' means _____.",
     "options": [
      "সাক্ষাৎকার",
      "অভিজ্ঞতা",
      "লক্ষ্য",
      "সুযোগ"
     ],
     "answer": 1
    },
    {
     "q": "The _____ looks bright for hardworking people.",
     "options": [
      "abroad",
      "interview",
      "future",
      "apply"
     ],
     "answer": 2
    },
    {
     "q": "In an interview, the company asks about your _____.",
     "options": [
      "childhood games",
      "sleeping time",
      "favourite food only",
      "skills and experience"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "If you hurry, you _____ the bus.",
     "options": [
      "will catch",
      "would caught",
      "catches yesterday",
      "catching"
     ],
     "answer": 0
    },
    {
     "q": "If I _____ a bird, I would fly to you.",
     "options": [
      "will be",
      "were",
      "be now",
      "am"
     ],
     "answer": 1
    },
    {
     "q": "If she studies, she _____ good marks.",
     "options": [
      "gets yesterday",
      "would got",
      "will get",
      "getting"
     ],
     "answer": 2
    },
    {
     "q": "If we had a car, we _____ to Cox's Bazar.",
     "options": [
      "drive yesterday",
      "driving",
      "will drives",
      "would drive"
     ],
     "answer": 3
    },
    {
     "q": "Choose the correct sentence.",
     "options": [
      "If it rains, we will stay home.",
      "If it will rain, we stay home yesterday.",
      "If it rained, we will stays home.",
      "If it rains, we would stayed home."
     ],
     "answer": 0
    },
    {
     "q": "If I were you, I _____ this chance.",
     "options": [
      "take yesterday",
      "would take",
      "taking",
      "will takes"
     ],
     "answer": 1
    },
    {
     "q": "If they invite me, I _____ to the party.",
     "options": [
      "goes yesterday",
      "would went",
      "will go",
      "going"
     ],
     "answer": 2
    },
    {
     "q": "If he had money, he _____ a house.",
     "options": [
      "buy yesterday",
      "buying",
      "will buys",
      "would buy"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "You hear: 'The flight to Dubai leaves at midnight.' The flight leaves _____.",
     "options": [
      "at midnight",
      "at noon",
      "in the morning",
      "tomorrow evening"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'Please show your passport at the counter.' You must show your _____.",
     "options": [
      "bag",
      "passport",
      "ticket only",
      "phone"
     ],
     "answer": 1
    },
    {
     "q": "You hear: 'I would like a room for two nights.' The speaker wants a room for _____.",
     "options": [
      "one night",
      "a week",
      "two nights",
      "a month"
     ],
     "answer": 2
    },
    {
     "q": "You hear: 'We will send the report by email tomorrow.' The report will be sent _____.",
     "options": [
      "next week by post",
      "never",
      "today by hand",
      "tomorrow by email"
     ],
     "answer": 3
    },
    {
     "q": "You hear: 'If you work hard, you will succeed.' Success depends on _____.",
     "options": [
      "hard work",
      "luck only",
      "money",
      "age"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'The meeting is postponed to Thursday.' The meeting will be on _____.",
     "options": [
      "Friday",
      "Thursday",
      "Wednesday",
      "Monday"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'If you save a little money every month, you will have a good amount in a year.' Saving monthly helps you _____.",
     "options": [
      "spend more",
      "borrow money",
      "build savings",
      "buy a car now"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'She applied for three jobs and got an interview call.' She received _____.",
     "options": [
      "a rejection",
      "a salary",
      "a job offer",
      "an interview call"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'Confident speakers look at their listeners and smile.' Confident speakers _____.",
     "options": [
      "make eye contact and smile",
      "avoid people",
      "speak very fast",
      "read from paper only"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'He dreams of studying abroad one day.' He wants to study _____.",
     "options": [
      "online only",
      "in another country",
      "at home",
      "at night"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'Experience teaches what books cannot.' Experience gives _____.",
     "options": [
      "only money",
      "no benefit",
      "practical lessons",
      "fear"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write 5-6 sentences about your dream job.",
     "model": "My dream job is to work in a place where I can help people with technology. I want to build apps that make daily work easier. If I get this opportunity, I will work honestly and learn new skills. I also want to communicate with clients in confident English. This job would make me proud and happy."
    },
    {
     "prompt": "Write a short email applying for a job.",
     "model": "Dear Sir, I am writing to apply for the position of office assistant in your company. I have experience in student service, record management and computer work. I am hardworking and eager to learn. I would be grateful for an interview opportunity. Yours faithfully, Abdul Latif."
    },
    {
     "prompt": "Write about what you would do if you had one lakh taka.",
     "model": "If I had one lakh taka, I would use it wisely. First, I would buy a better laptop for my work. Then, I would save a part for my family's needs. I would also invest in learning new skills online. In this way, the money would help my future grow."
    },
    {
     "prompt": "Write your plan to become fluent in English.",
     "model": "To become fluent in English, I will practise a little every day. I will listen to English videos and repeat the sentences aloud. I will also write a short paragraph daily and check my mistakes. If I continue for six months, I will speak with much more confidence."
    }
   ],
   "speaking": [
    {
     "prompt": "Talk about your future goals.",
     "model": "My future goal is to become fluent in English and grow in my career. I want to build useful apps for ordinary people. If I work hard every day, I will achieve my dream step by step. I also want to make my family proud."
    },
    {
     "prompt": "Describe what you would do if you could travel anywhere.",
     "model": "If I could travel anywhere, I would visit Makkah first with my family. Then I would see the mountains and rivers of different countries. I would learn about new cultures and practise English with new people. It would be an unforgettable experience."
    },
    {
     "prompt": "Introduce your skills in a job interview.",
     "model": "I have experience in office management, student service and computer work. I can handle records carefully and communicate politely with people. I learn new technology quickly and work well in a team. I am confident that I can do this job sincerely."
    },
    {
     "prompt": "Give advice to a friend who is afraid to speak English.",
     "model": "Do not be afraid of mistakes, because everyone makes them. Start with small sentences and speak a little every day. If you practise regularly, you will become confident within a few months. I will practise with you whenever you want."
    }
   ]
  }
 },
 {
  "level": 21,
  "title": "Complex Grammar",
  "objectives": [
   "Mixed conditional ও inversion ব্যবহার করে অতীতের সিদ্ধান্তের বর্তমান ফলাফল নির্ভুলভাবে বলতে পারবে।",
   "Cleft sentence ও participle clause দিয়ে বাক্যে জোর (emphasis) ও সংক্ষিপ্ততা আনতে পারবে।",
   "Nevertheless, whereas, provided that-এর মতো advanced linker দিয়ে যুক্তি সাজিয়ে লিখতে ও বলতে পারবে।"
  ],
  "teacherLesson": "এই level-এ আমরা simple বাক্য থেকে complex, পরিণত বাক্যে যাব। প্রথমে Mixed Conditional: অতীতের শর্তের ফল এখনো চলছে বোঝাতে If + past perfect, would + verb ব্যবহার হয়। যেমন: 'If I had studied medicine, I would be a doctor now.' (আমি যদি মেডিসিন পড়তাম, এখন ডাক্তার হতাম।) উল্টোটাও হয় — বর্তমানের স্বভাব অতীতকে প্রভাবিত করলে: 'If I were more careful, I would not have lost my keys yesterday.'\n\nদ্বিতীয়ত Inversion: Never, Rarely, Hardly, Not only বাক্যের শুরুতে এলে auxiliary verb subject-এর আগে বসে। যেমন: 'Never have I seen such a beautiful sunset.' এবং 'Not only did he pass, but he also topped the class.' Had দিয়ে if ছাড়াই শর্ত হয়: 'Had I known earlier, I would have helped you.'\n\nতৃতীয়ত Cleft sentence দিয়ে জোর দেওয়া: 'It was Rahim who solved the problem.' অথবা 'What I need is more time.' চতুর্থত Participle clause বাক্য ছোট করে: 'Having finished his work, he went home.' এবং 'Walking along the river, she noticed a strange boat.'\n\nসবশেষে Subjunctive: suggest, recommend, insist-এর পর that-clause-এ verb-এর base form বসে: 'I suggest that he take a rest.' (takes নয়)। এই পাঁচটি কাঠামো আয়ত্ত করলেই তোমার English অনেক বেশি advanced ও natural শোনাবে।",
  "vocabulary": [
   {
    "word": "nevertheless",
    "bangla": "তবুও / তা সত্ত্বেও",
    "type": "linker (adverb)",
    "example": "The task was difficult; nevertheless, she finished it on time.",
    "exampleBangla": "কাজটি কঠিন ছিল; তবুও সে সময়মতো শেষ করল।",
    "pronunciation": "নেভারদালেস"
   },
   {
    "word": "whereas",
    "bangla": "অথচ / যেখানে",
    "type": "linker (conjunction)",
    "example": "He loves tea, whereas his sister prefers coffee.",
    "exampleBangla": "সে চা পছন্দ করে, অথচ তার বোন কফি পছন্দ করে।",
    "pronunciation": "হোয়েয়ারঅ্যাজ"
   },
   {
    "word": "provided that",
    "bangla": "শর্ত হলো যে / যদি",
    "type": "conjunction phrase",
    "example": "You may leave early provided that you finish the report.",
    "exampleBangla": "রিপোর্ট শেষ করলে তুমি আগেভাগে যেতে পারো।",
    "pronunciation": "প্রোভাইডেড দ্যাট"
   },
   {
    "word": "take into account",
    "bangla": "বিবেচনায় নেওয়া",
    "type": "phrasal verb / collocation",
    "example": "We must take the weather into account before travelling.",
    "exampleBangla": "ভ্রমণের আগে আমাদের আবহাওয়া বিবেচনায় নিতে হবে।",
    "pronunciation": "টেক ইনটু অ্যাকাউন্ট"
   },
   {
    "word": "result in",
    "bangla": "ফলস্বরূপ ঘটা / পরিণতি হওয়া",
    "type": "phrasal verb",
    "example": "Careless driving can result in serious accidents.",
    "exampleBangla": "অসাবধান ড্রাইভিংয়ের ফলে গুরুতর দুর্ঘটনা ঘটতে পারে।",
    "pronunciation": "রিজাল্ট ইন"
   },
   {
    "word": "in spite of",
    "bangla": "সত্ত্বেও",
    "type": "preposition phrase",
    "example": "In spite of the rain, the match continued.",
    "exampleBangla": "বৃষ্টি সত্ত্বেও ম্যাচ চলতে থাকল।",
    "pronunciation": "ইন স্পাইট অব"
   },
   {
    "word": "consequently",
    "bangla": "ফলস্বরূপ / সুতরাং",
    "type": "linker (adverb)",
    "example": "He missed the bus; consequently, he arrived late.",
    "exampleBangla": "সে বাস মিস করল; ফলস্বরূপ দেরি করে পৌঁছাল।",
    "pronunciation": "কনসিকোয়েন্টলি"
   },
   {
    "word": "albeit",
    "bangla": "যদিও",
    "type": "conjunction",
    "example": "It was a useful, albeit expensive, decision.",
    "exampleBangla": "এটি উপকারী, যদিও ব্যয়বহুল, একটি সিদ্ধান্ত ছিল।",
    "pronunciation": "অলবি-ইট"
   },
   {
    "word": "thereby",
    "bangla": "এর মাধ্যমে / ফলে",
    "type": "adverb",
    "example": "She saved money regularly, thereby avoiding debt.",
    "exampleBangla": "সে নিয়মিত টাকা জমাত, ফলে ঋণ এড়াতে পেরেছিল।",
    "pronunciation": "দেয়ারবাই"
   },
   {
    "word": "on the other hand",
    "bangla": "অন্যদিকে",
    "type": "idiom / linker phrase",
    "example": "City life is exciting. On the other hand, it can be stressful.",
    "exampleBangla": "শহরের জীবন উত্তেজনাপূর্ণ। অন্যদিকে, তা চাপেরও হতে পারে।",
    "pronunciation": "অন দি আদার হ্যান্ড"
   }
  ],
  "grammar": {
   "title": "Mixed Conditionals, Inversion and Cleft Sentences",
   "ruleBangla": "নিয়ম ১ (Mixed conditional): If + had + past participle, would + base verb = অতীতের শর্ত, বর্তমান ফল। নিয়ম ২ (Inversion): Never/Rarely/Hardly/Not only দিয়ে শুরু হলে auxiliary + subject + main verb। নিয়ম ৩ (Had-inversion): Had + subject + past participle, would have + past participle (if ছাড়া)। নিয়ম ৪ (Cleft): It is/was + জোর দেওয়া অংশ + who/that... অথবা What... is/was...। নিয়ম ৫ (Subjunctive): suggest/recommend/insist that + subject + base verb।",
   "examples": [
    {
     "en": "If she had taken the job in Dhaka, she would be living there now.",
     "bn": ""
    },
    {
     "en": "Rarely have we witnessed such honesty in public life.",
     "bn": ""
    },
    {
     "en": "Had they informed us earlier, we would have prepared better.",
     "bn": ""
    },
    {
     "en": "It was her patience that helped the whole team succeed.",
     "bn": ""
    }
   ],
   "pattern": "If + had + past participle, would + verb now · Rarely/Not only + auxiliary + subject + verb"
  },
  "listening": {
   "script": "Good morning, everyone. Today we will discuss why complex sentences matter in academic writing. A simple sentence gives one idea, whereas a complex sentence shows the relationship between ideas. For example, instead of writing two short sentences, you can use 'although' or 'nevertheless' to connect them logically. However, longer is not always better, so every clause must earn its place. If you had practised this skill earlier, your essays would be much clearer now. This week, rewrite one old paragraph using at least three complex structures.",
   "questions": [
    {
     "q": "What is the main topic of the talk?",
     "options": [
      "Why complex sentences matter in academic writing",
      "How to write faster",
      "The history of grammar",
      "How to memorise vocabulary"
     ],
     "answer": 0
    },
    {
     "q": "According to the speaker, what does a complex sentence show?",
     "options": [
      "Only one idea",
      "The relationship between ideas",
      "A list of words",
      "The writer's handwriting"
     ],
     "answer": 1
    },
    {
     "q": "What homework does the speaker give?",
     "options": [
      "Write a new essay",
      "Memorise ten linkers",
      "Rewrite an old paragraph with three complex structures",
      "Read a novel"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "Talk for about one minute about a decision you regret. Use at least one mixed conditional and one inversion (Never/Rarely/Had I...).",
   "modelAnswer": "If I had chosen science instead of commerce at college, I would be studying engineering now. At that time, I followed my friends without thinking about my own interest. Rarely have I regretted a decision so much. Nevertheless, the experience taught me to take my own goals into account. Had I asked my teachers for advice, I would have understood my options better. Now I am learning new skills, so the story is not finished yet.",
   "phrases": [
    "If I had known..., I would be ... now.",
    "Rarely have I ...",
    "Nevertheless, I learned that ...",
    "Had I asked earlier, I would have ..."
   ]
  },
  "reading": {
   "passage": "When Dhaka introduced dedicated bus lanes on one of its busiest roads, many residents doubted whether the plan would work. Shopkeepers feared that customers would disappear, while drivers complained that the remaining lanes were too narrow for private cars. During the first month, traffic moved slowly, and newspapers described the experiment as a costly mistake. Nevertheless, transport officials collected data every week instead of relying on opinions alone. They discovered that buses carried far more passengers per hour, even though individual cars sometimes travelled more slowly than before. As a result, average journey times for most commuters fell, and air pollution near the road declined slightly. Had the city abandoned the project after the first difficult weeks, it would have lost an opportunity to improve public transport. The experience shows that complex problems rarely have instant solutions. Careful measurement, patience and honest public discussion are often necessary before a good policy can prove its value to everyone.",
   "questions": [
    {
     "q": "Why did shopkeepers oppose the bus lanes at first?",
     "options": [
      "They wanted more buses",
      "They wanted wider footpaths",
      "They disliked officials",
      "They feared losing customers"
     ],
     "answer": 3
    },
    {
     "q": "What did the weekly data show?",
     "options": [
      "Buses carried far more passengers per hour",
      "Cars carried more people",
      "Pollution increased sharply",
      "Journey times rose for everyone"
     ],
     "answer": 0
    },
    {
     "q": "What is the writer's main conclusion?",
     "options": [
      "New policies should be abandoned quickly",
      "Complex problems need measurement, patience and discussion",
      "Opinions matter more than data",
      "Private cars should be banned"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "Write a paragraph (120-150 words): 'Online education is better than classroom education.' Give both sides using nevertheless, whereas and on the other hand, then state your opinion.",
   "modelAnswer": "Online education offers great flexibility, whereas classroom education provides direct interaction with teachers and classmates. Students can learn from home and save travelling time; nevertheless, many of them struggle to stay disciplined without a fixed routine. On the other hand, a physical classroom creates discussion, teamwork and immediate feedback, which are difficult to reproduce on a screen. Provided that learners are motivated and have a reliable internet connection, online courses can be highly effective. In my opinion, a blended model is best: recorded lessons for theory and classroom sessions for practice and discussion. Such a balance takes the strengths of both systems into account."
  },
  "quiz": [
   {
    "q": "If I had saved money last year, I ___ a laptop now.",
    "options": [
     "will buy",
     "would have buy",
     "would buy",
     "buy"
    ],
    "answer": 2
   },
   {
    "q": "Never ___ such a kind person before.",
    "options": [
     "I have met",
     "did I met",
     "I met have",
     "have I met"
    ],
    "answer": 3
   },
   {
    "q": "Had she studied harder, she ___ the exam.",
    "options": [
     "would have passed",
     "will pass",
     "would pass",
     "passes"
    ],
    "answer": 0
   },
   {
    "q": "It was the manager ___ approved the plan.",
    "options": [
     "which",
     "who",
     "whom ever",
     "whose"
    ],
    "answer": 1
   },
   {
    "q": "I suggest that he ___ a doctor immediately.",
    "options": [
     "sees",
     "saw",
     "see",
     "seeing"
    ],
    "answer": 2
   },
   {
    "q": "___ the heavy traffic, we reached the airport on time.",
    "options": [
     "Provided",
     "Because",
     "Unless",
     "In spite of"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Mixed conditional: অতীতের শর্ত (had + V3) + বর্তমান ফল (would + verb)।",
   "Never/Rarely/Hardly দিয়ে শুরু হলে auxiliary subject-এর আগে বসে — এটাই inversion।",
   "Cleft sentence (It was... who/that) দিয়ে নির্দিষ্ট অংশে জোর দাও।",
   "Suggest/recommend-এর পর that-clause-এ verb-এর base form বসে, -s নয়।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the correct Bangla meaning of 'nevertheless'?",
     "options": [
      "তবুও / তা সত্ত্বেও",
      "শর্ত হলো যে / যদি",
      "সত্ত্বেও",
      "যদিও"
     ],
     "answer": 0
    },
    {
     "q": "What is the correct Bangla meaning of 'whereas'?",
     "options": [
      "বিবেচনায় নেওয়া",
      "অথচ / যেখানে",
      "ফলস্বরূপ / সুতরাং",
      "এর মাধ্যমে / ফলে"
     ],
     "answer": 1
    },
    {
     "q": "What is the correct Bangla meaning of 'provided that'?",
     "options": [
      "ফলস্বরূপ ঘটা / পরিণতি হওয়া",
      "যদিও",
      "শর্ত হলো যে / যদি",
      "অন্যদিকে"
     ],
     "answer": 2
    },
    {
     "q": "What is the correct Bangla meaning of 'take into account'?",
     "options": [
      "সত্ত্বেও",
      "এর মাধ্যমে / ফলে",
      "তবুও / তা সত্ত্বেও",
      "বিবেচনায় নেওয়া"
     ],
     "answer": 3
    },
    {
     "q": "What is the correct Bangla meaning of 'result in'?",
     "options": [
      "ফলস্বরূপ ঘটা / পরিণতি হওয়া",
      "ফলস্বরূপ / সুতরাং",
      "অন্যদিকে",
      "অথচ / যেখানে"
     ],
     "answer": 0
    },
    {
     "q": "What is the correct Bangla meaning of 'in spite of'?",
     "options": [
      "যদিও",
      "সত্ত্বেও",
      "তবুও / তা সত্ত্বেও",
      "শর্ত হলো যে / যদি"
     ],
     "answer": 1
    },
    {
     "q": "What is the correct Bangla meaning of 'consequently'?",
     "options": [
      "এর মাধ্যমে / ফলে",
      "অথচ / যেখানে",
      "ফলস্বরূপ / সুতরাং",
      "বিবেচনায় নেওয়া"
     ],
     "answer": 2
    },
    {
     "q": "What is the correct Bangla meaning of 'albeit'?",
     "options": [
      "অন্যদিকে",
      "শর্ত হলো যে / যদি",
      "ফলস্বরূপ ঘটা / পরিণতি হওয়া",
      "যদিও"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "If they had left earlier, they ___ stuck in traffic now.",
     "options": [
      "would not be",
      "will not be",
      "would not have be",
      "are not"
     ],
     "answer": 0
    },
    {
     "q": "Rarely ___ such an honest answer.",
     "options": [
      "we hear",
      "do we hear",
      "we do hear",
      "hear we"
     ],
     "answer": 1
    },
    {
     "q": "Not only ___ the exam, but she also got a scholarship.",
     "options": [
      "she passed",
      "she did pass",
      "did she pass",
      "passed she"
     ],
     "answer": 2
    },
    {
     "q": "___ finished the report, he emailed it to his boss.",
     "options": [
      "Have",
      "Had been",
      "Has",
      "Having"
     ],
     "answer": 3
    },
    {
     "q": "What I admire most ___ her honesty.",
     "options": [
      "is",
      "are",
      "were",
      "be"
     ],
     "answer": 0
    },
    {
     "q": "The doctor recommended that the patient ___ for a week.",
     "options": [
      "rests",
      "rest",
      "rested",
      "resting"
     ],
     "answer": 1
    },
    {
     "q": "Hardly ___ the house when it started to rain.",
     "options": [
      "we left had",
      "we had left",
      "had we left",
      "did we left"
     ],
     "answer": 2
    },
    {
     "q": "You may borrow the car ___ you return it by evening.",
     "options": [
      "consequently",
      "in spite of",
      "whereas",
      "provided that"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "You hear: 'Had I known about the meeting, I would have attended.' What does the speaker mean?",
     "options": [
      "She did not know, so she did not attend",
      "She attended the meeting",
      "She will attend tomorrow",
      "The meeting was cancelled"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'The plan is risky; nevertheless, we should try it.' The speaker is...",
     "options": [
      "against the plan",
      "in favour of trying despite the risk",
      "unsure about the plan's cost",
      "asking for more time"
     ],
     "answer": 1
    },
    {
     "q": "You hear: 'Rarely do we get such an opportunity.' This means the opportunity is...",
     "options": [
      "common",
      "dangerous",
      "unusual",
      "expensive"
     ],
     "answer": 2
    },
    {
     "q": "You hear: 'You can join provided that you register today.' Joining depends on...",
     "options": [
      "paying extra",
      "arriving early",
      "bringing a friend",
      "registering today"
     ],
     "answer": 3
    },
    {
     "q": "You hear: 'It was the rain that delayed our flight.' What caused the delay?",
     "options": [
      "The rain",
      "The pilot",
      "The passengers",
      "The airport"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'If I were you, I would have apologised yesterday.' The speaker is giving...",
     "options": [
      "an order",
      "advice about a past action",
      "a promise",
      "a complaint"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'Albeit small, the shop attracts customers from across the city.' The shop is...",
     "options": [
      "large",
      "closed",
      "small but popular",
      "new"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'He saved a little every month, thereby building a fund for emergencies.' 'Thereby' shows...",
     "options": [
      "contrast",
      "condition",
      "time",
      "result/method"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'Whereas the north received heavy rain, the south remained dry.' The sentence shows...",
     "options": [
      "contrast",
      "similarity",
      "cause",
      "sequence"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'Walking home, she found a wallet on the road.' Who was walking?",
     "options": [
      "The wallet",
      "She",
      "Nobody",
      "A stranger"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'Consequently, the company changed its policy.' This sentence probably follows...",
     "options": [
      "a question",
      "a greeting",
      "a problem or result",
      "a joke"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write 4-5 sentences about a past decision and its present result, using a mixed conditional.",
     "model": "If I had joined the English club at school, I would be a confident speaker now. At that time I felt shy and avoided speaking in front of others. Nevertheless, I have started practising daily, and my confidence is growing. Had I begun earlier, the journey would have been easier, but it is never too late to improve."
    },
    {
     "prompt": "Rewrite in your own paragraph: use 'in spite of' and 'consequently' about a student who succeeded despite difficulties.",
     "model": "In spite of working part-time every evening, Tanvir attended all his classes and completed his assignments on time. He often studied late at night; consequently, he had little time for entertainment. Nevertheless, his discipline helped him graduate with excellent results."
    },
    {
     "prompt": "Write a short paragraph comparing village life and city life using whereas and on the other hand.",
     "model": "Village life is calm and close to nature, whereas city life is fast and full of opportunities. In a village, people know each other well. On the other hand, cities offer better hospitals, universities and jobs. Both lifestyles have real advantages."
    },
    {
     "prompt": "Write 4 sentences giving advice to a friend using 'I suggest that...' and 'provided that...'.",
     "model": "I suggest that you revise a little every day instead of studying all night before the exam. You can join our study group provided that you come prepared. I also recommend that you sleep well. Small, regular effort will bring a better result."
    }
   ],
   "speaking": [
    {
     "prompt": "Describe a time when you were late. Use 'Had I...' in your answer.",
     "model": "Last month I missed an important class because my bus was stuck in traffic. Had I left home thirty minutes earlier, I would have arrived on time. Since then, I always check the traffic before leaving. It was a useful lesson."
    },
    {
     "prompt": "What would your life be like now if you had chosen a different subject? Speak for one minute.",
     "model": "If I had chosen computer science, I would probably be working as a programmer now. I enjoy technology, so that life might have suited me. Nevertheless, my present path has taught me communication and management skills. I can still learn coding in my free time."
    },
    {
     "prompt": "Give your opinion: Is success mainly luck or hard work? Use nevertheless and whereas.",
     "model": "Luck can create an opportunity, whereas hard work prepares a person to use it. Some talented people never get a chance; nevertheless, most successful people practise for years. In my view, hard work matters more because it is within our control."
    },
    {
     "prompt": "Talk about something you rarely do, starting with 'Rarely do I...'.",
     "model": "Rarely do I watch television these days because my schedule is full. Instead, I read articles and listen to English podcasts while travelling. On holidays, however, I enjoy a good film with my family. Balance is important."
    }
   ]
  }
 },
 {
  "level": 22,
  "title": "Vocabulary Power",
  "objectives": [
   "Collocation, phrasal verb ও idiom স্বাভাবিকভাবে ব্যবহার করে native-এর মতো শোনাতে পারবে।",
   "Word formation (prefix/suffix) দিয়ে এক শব্দ থেকে পুরো word family বানাতে পারবে।",
   "Synonym-এর সূক্ষ্ম পার্থক্য (nuance) বুঝে সঠিক প্রসঙ্গে সঠিক শব্দ বেছে নিতে পারবে।"
  ],
  "teacherLesson": "Vocabulary power মানে শুধু কঠিন শব্দ জানা নয়, সঠিক শব্দ সঠিক জায়গায় বসানো। প্রথমে Collocation শেখো — শব্দের স্বাভাবিক জুটি: make a decision (do a decision নয়), take responsibility, heavy rain, deeply concerned, highly recommend। ভুল জুটি বসালেই বাক্য অস্বাভাবিক শোনায়।\n\nদ্বিতীয়ত Phrasal verb: come up with (নতুন ধারণা বের করা), put off (পিছিয়ে দেওয়া), look into (তদন্ত করা), bring about (ঘটানো), run out of (ফুরিয়ে যাওয়া)। যেমন: 'We ran out of time, so we put off the meeting.' তৃতীয়ত Idiom: break the ice (জড়তা ভাঙা), once in a blue moon (কদাচিৎ), hit the books (পড়তে বসা), cost an arm and a leg (অনেক দামি)।\n\nচতুর্থত Word formation: decide → decision → decisive → decisively; happy → unhappy → happiness। Prefix un-, dis-, re-, mis- এবং suffix -tion, -ness, -ful, -less শিখলে হাজারো শব্দ নিজে বানাতে পারবে। সবশেষে Nuance: big, huge, enormous এক নয়; say, claim, admit, deny — প্রতিটির আলাদা ভাব আছে। প্রতিদিন ৫টি নতুন expression বাক্যে ব্যবহার করলেই vocabulary সক্রিয় (active) হবে।",
  "vocabulary": [
   {
    "word": "meticulous",
    "bangla": "অত্যন্ত যত্নবান / খুঁটিনাটিতে মনোযোগী",
    "type": "adjective",
    "example": "She is meticulous about checking every figure.",
    "exampleBangla": "সে প্রতিটি সংখ্যা যাচাইয়ে অত্যন্ত যত্নবান।",
    "pronunciation": "মেটিকিউলাস"
   },
   {
    "word": "ambiguous",
    "bangla": "দ্ব্যর্থক / অস্পষ্ট অর্থের",
    "type": "adjective",
    "example": "His ambiguous answer confused everyone.",
    "exampleBangla": "তার দ্ব্যর্থক উত্তর সবাইকে বিভ্রান্ত করল।",
    "pronunciation": "অ্যামবিগিউয়াস"
   },
   {
    "word": "inevitable",
    "bangla": "অনিবার্য / এড়ানো যায় না এমন",
    "type": "adjective",
    "example": "Change is inevitable in a growing company.",
    "exampleBangla": "বর্ধনশীল কোম্পানিতে পরিবর্তন অনিবার্য।",
    "pronunciation": "ইনেভিটেবল"
   },
   {
    "word": "come up with",
    "bangla": "নতুন ধারণা/সমাধান বের করা",
    "type": "phrasal verb",
    "example": "She came up with a brilliant idea for the campaign.",
    "exampleBangla": "সে ক্যাম্পেইনের জন্য চমৎকার একটি ধারণা বের করল।",
    "pronunciation": "কাম আপ উইথ"
   },
   {
    "word": "put off",
    "bangla": "পিছিয়ে দেওয়া",
    "type": "phrasal verb",
    "example": "Do not put off today's work until tomorrow.",
    "exampleBangla": "আজকের কাজ আগামীকালের জন্য পিছিয়ে দিও না।",
    "pronunciation": "পুট অফ"
   },
   {
    "word": "make a decision",
    "bangla": "সিদ্ধান্ত নেওয়া",
    "type": "collocation",
    "example": "We need to make a decision before Friday.",
    "exampleBangla": "শুক্রবারের আগে আমাদের সিদ্ধান্ত নিতে হবে।",
    "pronunciation": "মেক আ ডিসিশন"
   },
   {
    "word": "take responsibility",
    "bangla": "দায়িত্ব নেওয়া",
    "type": "collocation",
    "example": "A good leader takes responsibility for mistakes.",
    "exampleBangla": "ভালো নেতা ভুলের দায়িত্ব নেন।",
    "pronunciation": "টেক রেসপনসিবিলিটি"
   },
   {
    "word": "break the ice",
    "bangla": "জড়তা/নীরবতা ভাঙা",
    "type": "idiom",
    "example": "A funny story helped break the ice at the meeting.",
    "exampleBangla": "একটি মজার গল্প সভার জড়তা ভাঙতে সাহায্য করল।",
    "pronunciation": "ব্রেক দি আইস"
   },
   {
    "word": "once in a blue moon",
    "bangla": "কদাচিৎ / খুব কম",
    "type": "idiom",
    "example": "He visits his village once in a blue moon.",
    "exampleBangla": "সে কদাচিৎ তার গ্রামে যায়।",
    "pronunciation": "ওয়ান্স ইন আ ব্লু মুন"
   },
   {
    "word": "reluctant",
    "bangla": "অনিচ্ছুক",
    "type": "adjective",
    "example": "She was reluctant to speak in front of a large audience.",
    "exampleBangla": "বড় দর্শকের সামনে বলতে সে অনিচ্ছুক ছিল।",
    "pronunciation": "রিলাক্ট্যান্ট"
   }
  ],
  "grammar": {
   "title": "Word Formation and Collocation Patterns",
   "ruleBangla": "নিয়ম: একই root থেকে noun/verb/adjective/adverb হয় — success (noun), succeed (verb), successful (adjective), successfully (adverb)। Prefix অর্থ বদলায়: un- (বিপরীত), re- (আবার), mis- (ভুল), dis- (না)। Collocation-এ verb নির্দিষ্ট: make a decision/mistake, do homework/business, take a photo/responsibility, have a meeting/break। Adjective + preposition জুটি মুখস্থ করো: interested in, good at, responsible for, afraid of, proud of।",
   "examples": [
    {
     "en": "Her decision was decisive and helped the team succeed.",
     "bn": ""
    },
    {
     "en": "Please do your homework and make a list of new words.",
     "bn": ""
    },
    {
     "en": "He is responsible for training and proud of his students.",
     "bn": ""
    },
    {
     "en": "Misunderstanding often happens when instructions are ambiguous.",
     "bn": ""
    }
   ],
   "pattern": "verb → noun: decide → decision · make/do + noun (collocation)"
  },
  "listening": {
   "script": "Welcome to Vocabulary Power. Many students memorise hundreds of words but still cannot use them in conversation. The secret is to learn words in chunks, such as 'make a decision' or 'take responsibility'. When you meet a new word, write your own sentence immediately. Review it after one day, then after one week, so it moves into long-term memory. Also learn the whole word family: decide, decision, decisive. Finally, use new expressions with a friend, because speaking turns passive knowledge into active power.",
   "questions": [
    {
     "q": "What is the main problem mentioned?",
     "options": [
      "Students memorise words but cannot use them",
      "Students learn too few words",
      "Students speak too fast",
      "Students dislike reading"
     ],
     "answer": 0
    },
    {
     "q": "What does the speaker recommend learning?",
     "options": [
      "Grammar rules only",
      "Words in chunks/collocations",
      "Single words only",
      "Only idioms"
     ],
     "answer": 1
    },
    {
     "q": "How often should learners review a new word?",
     "options": [
      "Never",
      "Every hour",
      "After one day and then one week",
      "Once a year"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "Talk about your study habits for one minute. Use come up with, put off and make a decision.",
   "modelAnswer": "I used to put off my English practice until late at night, so I often felt too tired to study. Last month, I came up with a simple plan: twenty minutes every morning before work. I made a decision to learn five collocations a day and use them in sentences. Now my vocabulary is growing steadily, and speaking feels much easier than before.",
   "phrases": [
    "I came up with a plan to ...",
    "I used to put off ..., but now ...",
    "I made a decision to ...",
    "Once in a blue moon, I ..."
   ]
  },
  "reading": {
   "passage": "Building a powerful vocabulary is not simply a matter of memorising long lists of difficult words. Learners often remember a word for a day and then forget it because they never meet it again in a meaningful context. A more effective method is to study words in collocations, such as make a decision, take responsibility and face a challenge. These natural combinations help speakers sound fluent and reduce the need to translate every sentence from their first language. Reading widely also exposes learners to the same words in different situations, which gradually makes their meanings clearer and more flexible. When students write short paragraphs using new expressions, they move from passive recognition to active control. Regular review remains essential, but it should be brief, frequent and connected to real communication. In this way, vocabulary becomes a practical tool for expressing precise ideas rather than a collection of impressive words that are rarely used.",
   "questions": [
    {
     "q": "Why do learners forget memorised words?",
     "options": [
      "They write too often",
      "The words are too easy",
      "They read too much",
      "They never meet them again in context"
     ],
     "answer": 3
    },
    {
     "q": "Which is an example of a collocation in the passage?",
     "options": [
      "Make a decision",
      "Long lists",
      "Short paragraphs",
      "First language"
     ],
     "answer": 0
    },
    {
     "q": "What happens when students write using new expressions?",
     "options": [
      "They translate more",
      "They move to active control",
      "They forget faster",
      "They stop reading"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "Write a paragraph (120-150 words) about a skill you want to improve. Use at least four expressions from this level (phrasal verb, idiom or collocation).",
   "modelAnswer": "I want to improve my public speaking because I often feel reluctant to address a large audience. To break the ice, I now begin every presentation with a short, friendly question. I have made a decision to practise for fifteen minutes every day and record my voice. Whenever I come up with a new idea, I write it down instead of putting off the work. Progress is slow, but it is inevitable if I stay consistent. A meticulous review of each recording helps me notice mistakes and correct them. Step by step, speaking is becoming a strength rather than a fear."
  },
  "quiz": [
   {
    "q": "Choose the correct collocation: Please ___ a decision soon.",
    "options": [
     "have decision",
     "do",
     "make",
     "take photo"
    ],
    "answer": 2
   },
   {
    "q": "'Put off' means...",
    "options": [
     "switch on",
     "cancel forever",
     "wear clothes",
     "postpone"
    ],
    "answer": 3
   },
   {
    "q": "The noun form of 'decide' is...",
    "options": [
     "decision",
     "decisive",
     "decidedly",
     "decisively"
    ],
    "answer": 0
   },
   {
    "q": "'Once in a blue moon' means...",
    "options": [
     "very often",
     "very rarely",
     "every night",
     "at full moon only"
    ],
    "answer": 1
   },
   {
    "q": "She is interested ___ learning French.",
    "options": [
     "for",
     "on",
     "in",
     "at"
    ],
    "answer": 2
   },
   {
    "q": "An 'ambiguous' statement is...",
    "options": [
     "completely false",
     "very clear",
     "very loud",
     "open to more than one meaning"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "শব্দ একা নয়, collocation-সহ শেখো: make a decision, take responsibility।",
   "Phrasal verb-এর অর্থ আলাদা মুখস্থ করো: come up with, put off, look into।",
   "Word family শেখো: decide–decision–decisive; success–succeed–successful।",
   "নতুন শব্দ নিজের বাক্যে ব্যবহার না করলে তা passive থেকে যাবে।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the correct Bangla meaning of 'meticulous'?",
     "options": [
      "অত্যন্ত যত্নবান / খুঁটিনাটিতে মনোযোগী",
      "জড়তা/নীরবতা ভাঙা",
      "অনিবার্য / এড়ানো যায় না এমন",
      "সিদ্ধান্ত নেওয়া"
     ],
     "answer": 0
    },
    {
     "q": "What is the correct Bangla meaning of 'ambiguous'?",
     "options": [
      "কদাচিৎ / খুব কম",
      "দ্ব্যর্থক / অস্পষ্ট অর্থের",
      "নতুন ধারণা/সমাধান বের করা",
      "দায়িত্ব নেওয়া"
     ],
     "answer": 1
    },
    {
     "q": "What is the correct Bangla meaning of 'inevitable'?",
     "options": [
      "অনিচ্ছুক",
      "পিছিয়ে দেওয়া",
      "অনিবার্য / এড়ানো যায় না এমন",
      "জড়তা/নীরবতা ভাঙা"
     ],
     "answer": 2
    },
    {
     "q": "What is the correct Bangla meaning of 'come up with'?",
     "options": [
      "অত্যন্ত যত্নবান / খুঁটিনাটিতে মনোযোগী",
      "সিদ্ধান্ত নেওয়া",
      "কদাচিৎ / খুব কম",
      "নতুন ধারণা/সমাধান বের করা"
     ],
     "answer": 3
    },
    {
     "q": "What is the correct Bangla meaning of 'put off'?",
     "options": [
      "পিছিয়ে দেওয়া",
      "দ্ব্যর্থক / অস্পষ্ট অর্থের",
      "দায়িত্ব নেওয়া",
      "অনিচ্ছুক"
     ],
     "answer": 0
    },
    {
     "q": "What is the correct Bangla meaning of 'make a decision'?",
     "options": [
      "অনিবার্য / এড়ানো যায় না এমন",
      "সিদ্ধান্ত নেওয়া",
      "জড়তা/নীরবতা ভাঙা",
      "অত্যন্ত যত্নবান / খুঁটিনাটিতে মনোযোগী"
     ],
     "answer": 1
    },
    {
     "q": "What is the correct Bangla meaning of 'take responsibility'?",
     "options": [
      "নতুন ধারণা/সমাধান বের করা",
      "কদাচিৎ / খুব কম",
      "দায়িত্ব নেওয়া",
      "দ্ব্যর্থক / অস্পষ্ট অর্থের"
     ],
     "answer": 2
    },
    {
     "q": "What is the correct Bangla meaning of 'break the ice'?",
     "options": [
      "পিছিয়ে দেওয়া",
      "অনিচ্ছুক",
      "অনিবার্য / এড়ানো যায় না এমন",
      "জড়তা/নীরবতা ভাঙা"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "We need to ___ a decision before the deadline.",
     "options": [
      "make",
      "do",
      "have",
      "take a photo"
     ],
     "answer": 0
    },
    {
     "q": "He is very good ___ mathematics.",
     "options": [
      "for",
      "at",
      "in",
      "on"
     ],
     "answer": 1
    },
    {
     "q": "The adjective form of 'success' is...",
     "options": [
      "succeeding",
      "succeed",
      "successful",
      "successfully"
     ],
     "answer": 2
    },
    {
     "q": "Please ___ your homework before dinner.",
     "options": [
      "break",
      "make",
      "take",
      "do"
     ],
     "answer": 3
    },
    {
     "q": "She is responsible ___ the whole project.",
     "options": [
      "for",
      "of",
      "with",
      "to"
     ],
     "answer": 0
    },
    {
     "q": "Add the correct prefix: ___understand (to understand wrongly)",
     "options": [
      "dis",
      "mis",
      "re",
      "un"
     ],
     "answer": 1
    },
    {
     "q": "Heavy rain is a collocation. Which is also correct?",
     "options": [
      "hard rain traffic",
      "strong rain",
      "heavy traffic",
      "big traffic jam rain"
     ],
     "answer": 2
    },
    {
     "q": "He spoke ___ and convinced everyone. (adverb of 'decisive')",
     "options": [
      "decisive",
      "decision",
      "decide",
      "decisively"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "You hear: 'We ran out of paper, so we put off printing.' What happened?",
     "options": [
      "They had no paper and postponed printing",
      "They printed everything",
      "They cancelled the office",
      "They bought paper"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'She came up with the idea during lunch.' She...",
     "options": [
      "rejected the idea",
      "invented/thought of the idea",
      "forgot the idea",
      "copied the idea"
     ],
     "answer": 1
    },
    {
     "q": "You hear: 'That car costs an arm and a leg.' The car is...",
     "options": [
      "very fast",
      "very cheap",
      "very expensive",
      "broken"
     ],
     "answer": 2
    },
    {
     "q": "You hear: 'He was reluctant to answer.' He...",
     "options": [
      "shouted the answer",
      "answered happily",
      "answered twice",
      "did not want to answer"
     ],
     "answer": 3
    },
    {
     "q": "You hear: 'Let's break the ice with a quick game.' The purpose is to...",
     "options": [
      "make people comfortable",
      "start an argument",
      "cool the room",
      "end the meeting"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'Her instructions were ambiguous.' They were...",
     "options": [
      "written in Bangla",
      "unclear in meaning",
      "crystal clear",
      "very long"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'The meticulous editor checked every comma.' The editor is...",
     "options": [
      "angry",
      "careless",
      "very careful about details",
      "very fast"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'Change is inevitable, so we should prepare for it.' Change...",
     "options": [
      "is slow",
      "can be avoided",
      "is dangerous",
      "cannot be avoided"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'He took responsibility for the error.' He...",
     "options": [
      "accepted that it was his duty/fault",
      "blamed others",
      "ignored it",
      "hid the error"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'They visit the sea once in a blue moon.' They visit...",
     "options": [
      "in winter only",
      "very rarely",
      "every week",
      "at night"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'A comprehensive report covers all aspects.' Comprehensive means...",
     "options": [
      "expensive",
      "short",
      "complete and thorough",
      "confusing"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write 4-5 sentences about a goal, using make a decision, come up with and put off.",
     "model": "I made a decision to learn English speaking this year. I came up with a daily routine of listening and shadowing for twenty minutes. I no longer put off practice, even on busy days. Small steps every day will bring a big change."
    },
    {
     "prompt": "Describe a meticulous person you know in 4 sentences.",
     "model": "My elder sister is meticulous about her work. She checks every number twice and keeps her files perfectly organised. Her careful habits prevent mistakes. I admire her discipline and try to learn from her."
    },
    {
     "prompt": "Write a short paragraph using break the ice and once in a blue moon.",
     "model": "At the workshop, the trainer told a funny story to break the ice. Everyone relaxed and started talking. Such enjoyable training happens once in a blue moon, so we made the most of it."
    },
    {
     "prompt": "Write 4 sentences with word families: success/successful, decide/decision.",
     "model": "Success does not come overnight. Successful people make clear decisions and work consistently. Every decision, even a small one, shapes the future. That is why I decide my priorities every morning."
    }
   ],
   "speaking": [
    {
     "prompt": "Talk about something you often put off and how you will change it.",
     "model": "I often put off exercising because I feel tired after work. Now I walk for twenty minutes in the morning instead. I made a decision to treat health as a priority. It is working well so far."
    },
    {
     "prompt": "Describe an idea you came up with recently.",
     "model": "Recently I came up with an idea to record one-minute English videos every day. It helps me practise speaking and track my progress. My friends also give feedback. The idea is simple but effective."
    },
    {
     "prompt": "Which is more important: a big vocabulary or correct grammar? Explain.",
     "model": "Both matter, but vocabulary helps us express ideas even with simple grammar. Nevertheless, correct grammar makes our meaning clear and professional. I think learners should develop both together, step by step."
    },
    {
     "prompt": "Talk about a reluctant moment and how you overcame it.",
     "model": "I was reluctant to speak at a meeting because senior officers were present. I prepared my points carefully and spoke slowly. To my surprise, everyone listened respectfully. That experience gave me confidence."
    }
   ]
  }
 },
 {
  "level": 23,
  "title": "Fluent Conversation",
  "objectives": [
   "Discourse marker ও filler স্বাভাবিকভাবে ব্যবহার করে থেমে না গিয়ে কথা চালিয়ে যেতে পারবে।",
   "ভদ্রভাবে বাধা দেওয়া, মত দেওয়া, একমত/দ্বিমত জানানো ও গল্প বলার কৌশল ব্যবহার করতে পারবে।",
   "Indirect question ও question tag দিয়ে conversation-কে natural ও friendly করতে পারবে।"
  ],
  "teacherLesson": "Fluent conversation মানে দ্রুত বলা নয়, থেমে না গিয়ে স্বাভাবিকভাবে বলা। প্রথম কৌশল Discourse marker: Well..., Actually..., By the way..., Come to think of it..., To be honest..., In other words... — এগুলো ভাবার সময় দেয় এবং কথা জোড়া লাগায়। যেমন: 'Well, to be honest, I prefer tea. By the way, have you tried the new café?'\n\nদ্বিতীয়ত, ভদ্রভাবে বাধা দেওয়া: 'Sorry to interrupt, but...' অথবা 'Can I just add something?' মত দেওয়া: 'In my opinion...', 'If you ask me...', 'It seems to me that...' একমত: 'Exactly!', 'I couldn't agree more.' দ্বিমত ভদ্রভাবে: 'I see your point, but...' অথবা 'I'm not so sure about that.'\n\nতৃতীয়ত, গল্প বলা: 'You'll never guess what happened!', 'So, I was walking home when suddenly...', 'In the end...' — past continuous দিয়ে পটভূমি, past simple দিয়ে ঘটনা। চতুর্থত, Indirect question ভদ্র শোনায়: 'Could you tell me where the station is?' (where is the station নয়)। Question tag কথোপকথন চালায়: 'It's hot today, isn't it?' প্রতিদিন ১০ মিনিট জোরে কথা বলার অভ্যাসই fluency-র আসল চাবিকাঠি।",
  "vocabulary": [
   {
    "word": "by the way",
    "bangla": "প্রসঙ্গক্রমে / যাই হোক",
    "type": "discourse marker / idiom phrase",
    "example": "By the way, have you seen my notebook?",
    "exampleBangla": "প্রসঙ্গক্রমে, তুমি কি আমার খাতাটা দেখেছ?",
    "pronunciation": "বাই দা ওয়ে"
   },
   {
    "word": "to be honest",
    "bangla": "সত্যি বলতে",
    "type": "discourse marker phrase",
    "example": "To be honest, I did not enjoy the film.",
    "exampleBangla": "সত্যি বলতে, সিনেমাটা আমার ভালো লাগেনি।",
    "pronunciation": "টু বি অনেস্ট"
   },
   {
    "word": "come to think of it",
    "bangla": "ভেবে দেখলে / মনে পড়ল",
    "type": "idiom phrase",
    "example": "Come to think of it, I left my umbrella at the office.",
    "exampleBangla": "ভেবে দেখলে, ছাতাটা অফিসেই রেখে এসেছি।",
    "pronunciation": "কাম টু থিংক অব ইট"
   },
   {
    "word": "catch up",
    "bangla": "খোঁজখবর নেওয়া / আড্ডা দিয়ে হাল জানা",
    "type": "phrasal verb",
    "example": "Let's meet this weekend and catch up.",
    "exampleBangla": "এই সপ্তাহান্তে দেখা করে খোঁজখবর নেওয়া যাক।",
    "pronunciation": "ক্যাচ আপ"
   },
   {
    "word": "figure out",
    "bangla": "বুঝে বের করা / সমাধান করা",
    "type": "phrasal verb",
    "example": "I cannot figure out how this app works.",
    "exampleBangla": "এই অ্যাপটা কীভাবে কাজ করে বুঝতে পারছি না।",
    "pronunciation": "ফিগার আউট"
   },
   {
    "word": "make sense",
    "bangla": "যুক্তিসংগত হওয়া / অর্থ বোঝা যাওয়া",
    "type": "collocation",
    "example": "Your explanation makes sense now.",
    "exampleBangla": "তোমার ব্যাখ্যাটা এখন যুক্তিসংগত মনে হচ্ছে।",
    "pronunciation": "মেক সেন্স"
   },
   {
    "word": "keep in touch",
    "bangla": "যোগাযোগ রাখা",
    "type": "collocation / phrase",
    "example": "We promised to keep in touch after graduation.",
    "exampleBangla": "স্নাতকের পর আমরা যোগাযোগ রাখার প্রতিশ্রুতি দিয়েছিলাম।",
    "pronunciation": "কিপ ইন টাচ"
   },
   {
    "word": "small talk",
    "bangla": "হালকা আড্ডা / কুশল বিনিময়",
    "type": "noun phrase",
    "example": "Small talk before a meeting helps people relax.",
    "exampleBangla": "সভার আগে হালকা আড্ডা মানুষকে স্বস্তি দেয়।",
    "pronunciation": "স্মল টক"
   },
   {
    "word": "hang out",
    "bangla": "আড্ডা দেওয়া / একসঙ্গে সময় কাটানো",
    "type": "phrasal verb",
    "example": "We hang out at the tea stall every evening.",
    "exampleBangla": "আমরা প্রতি সন্ধ্যায় চায়ের দোকানে আড্ডা দিই।",
    "pronunciation": "হ্যাং আউট"
   },
   {
    "word": "actually",
    "bangla": "আসলে / প্রকৃতপক্ষে",
    "type": "discourse marker (adverb)",
    "example": "Actually, I have already finished the work.",
    "exampleBangla": "আসলে, আমি কাজটা ইতিমধ্যে শেষ করেছি।",
    "pronunciation": "অ্যাকচুয়ালি"
   }
  ],
  "grammar": {
   "title": "Discourse Markers, Indirect Questions and Question Tags",
   "ruleBangla": "নিয়ম ১: Indirect question-এ word order statement-এর মতো হয় — Could you tell me where he lives? (where does he live নয়)। নিয়ম ২: Question tag-এ মূল বাক্য positive হলে tag negative, negative হলে positive — You are coming, aren't you? / He didn't call, did he? নিয়ম ৩: Discourse marker (well, actually, by the way) বাক্যের শুরুতে কমা দিয়ে বসে এবং ভাবার সময় দেয়। নিয়ম ৪: গল্পে পটভূমি past continuous, হঠাৎ ঘটনা past simple — I was walking home when I saw him।",
   "examples": [
    {
     "en": "Could you tell me where the nearest pharmacy is?",
     "bn": ""
    },
    {
     "en": "It's a beautiful evening, isn't it?",
     "bn": ""
    },
    {
     "en": "Well, actually, I agree with you completely.",
     "bn": ""
    },
    {
     "en": "I was cooking dinner when the electricity suddenly went out.",
     "bn": ""
    }
   ],
   "pattern": "Actually / By the way, … · Could you tell me + wh-word + subject + verb? · …, isn't it?"
  },
  "listening": {
   "script": "Hi, Sara, long time no see. How have you been keeping these days? I have been busy with my new job, but honestly, I am enjoying it a lot. By the way, did you hear that Rahim has moved to Chattogram? Really? I had no idea, so we should call him and catch up properly. That sounds like a great idea, and we could even plan a trip together. Let's keep in touch this time and not wait another year.",
   "questions": [
    {
     "q": "How long has it been since the speakers met?",
     "options": [
      "A long time",
      "They meet daily",
      "They met yesterday",
      "One week"
     ],
     "answer": 0
    },
    {
     "q": "What news does one speaker share?",
     "options": [
      "Rahim lost his job",
      "Rahim moved to Chattogram",
      "Rahim got married",
      "Rahim bought a car"
     ],
     "answer": 1
    },
    {
     "q": "What do they plan to do?",
     "options": [
      "Move to Chattogram",
      "Start a business",
      "Call Rahim and catch up",
      "Forget Rahim"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "Tell a short story (about one minute) about something surprising that happened to you. Start with 'You'll never guess what happened!' and use by the way and in the end.",
   "modelAnswer": "You'll never guess what happened yesterday! I was waiting for a bus when an old man asked me for directions in English. To be honest, I felt nervous at first, but I explained the way clearly. By the way, he turned out to be a retired English teacher. He smiled and said my English was very natural. In the end, we exchanged phone numbers and promised to keep in touch. That small conversation gave me huge confidence.",
   "phrases": [
    "You'll never guess what happened!",
    "To be honest, I felt ...",
    "By the way, ...",
    "In the end, ..."
   ]
  },
  "reading": {
   "passage": "Many learners believe that fluent conversation means speaking quickly without making any mistakes at all. In reality, even confident speakers pause, repeat themselves and search for the right word from time to time. What makes them sound fluent is their ability to keep the conversation moving while they think. Expressions such as 'let me think', 'what I mean is' and 'by the way' give speakers time and help listeners follow their ideas. Good conversationalists also listen carefully, ask follow-up questions and show interest through short responses like 'really?' or 'that sounds great'. They do not dominate every discussion, nor do they remain silent because they fear embarrassment. Fluency therefore grows through regular, relaxed practice with real people. The goal is not perfection, but clear communication, natural rhythm and the confidence to recover quickly whenever a word temporarily disappears. That confidence, built conversation by conversation, eventually turns effortful speaking into an enjoyable habit.",
   "questions": [
    {
     "q": "What do many learners wrongly believe about fluency?",
     "options": [
      "It needs grammar only",
      "It is impossible",
      "It needs listening",
      "It means speaking fast without mistakes"
     ],
     "answer": 3
    },
    {
     "q": "What makes confident speakers sound fluent?",
     "options": [
      "Keeping the conversation moving while thinking",
      "Speaking loudly",
      "Never pausing",
      "Using difficult words"
     ],
     "answer": 0
    },
    {
     "q": "What is the real goal of fluency, according to the passage?",
     "options": [
      "A foreign accent",
      "Clear communication and confidence",
      "Perfection",
      "Memorising dialogues"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "Write a dialogue (10-12 lines) between two friends meeting after a long time. Use by the way, actually, catch up and a question tag.",
   "modelAnswer": "A: Hi, Tanvir! Long time no see. How have you been?\nB: I'm great, thanks. Actually, I started a new job last month.\nA: That's wonderful! You work in a bank now, don't you?\nB: Yes, and I'm learning a lot. By the way, how is your English course going?\nA: It's going well. I practise speaking every day now.\nB: We should catch up properly over tea this weekend.\nA: I'd love that. Let's keep in touch and fix a time tomorrow.\nB: Perfect. See you soon!"
  },
  "quiz": [
   {
    "q": "Could you tell me where ___?",
    "options": [
     "the station",
     "does the station",
     "the station is",
     "is the station"
    ],
    "answer": 2
   },
   {
    "q": "You are coming to the party, ___?",
    "options": [
     "isn't it",
     "don't you",
     "are you",
     "aren't you"
    ],
    "answer": 3
   },
   {
    "q": "'By the way' is used to...",
    "options": [
     "introduce a new topic",
     "give an order",
     "end a conversation",
     "apologise"
    ],
    "answer": 0
   },
   {
    "q": "I was sleeping when the phone ___.",
    "options": [
     "ringing",
     "rang",
     "rings",
     "has ring"
    ],
    "answer": 1
   },
   {
    "q": "'I see your point, but...' is a polite way to...",
    "options": [
     "interrupt rudely",
     "say goodbye",
     "disagree",
     "agree fully"
    ],
    "answer": 2
   },
   {
    "q": "He didn't call you, ___?",
    "options": [
     "does he",
     "isn't he",
     "didn't he",
     "did he"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Well, actually, by the way — এই markerগুলো ভাবার সময় দেয়, থেমে যাওয়া কমায়।",
   "Indirect question-এ statement word order: where he lives, where does he live নয়।",
   "Question tag: positive বাক্যে negative tag, negative বাক্যে positive tag।",
   "গল্পে পটভূমি past continuous, হঠাৎ ঘটনা past simple।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the correct Bangla meaning of 'by the way'?",
     "options": [
      "প্রসঙ্গক্রমে / যাই হোক",
      "হালকা আড্ডা / কুশল বিনিময়",
      "যুক্তিসংগত হওয়া / অর্থ বোঝা যাওয়া",
      "ভেবে দেখলে / মনে পড়ল"
     ],
     "answer": 0
    },
    {
     "q": "What is the correct Bangla meaning of 'to be honest'?",
     "options": [
      "যোগাযোগ রাখা",
      "সত্যি বলতে",
      "খোঁজখবর নেওয়া / আড্ডা দিয়ে হাল জানা",
      "আড্ডা দেওয়া / একসঙ্গে সময় কাটানো"
     ],
     "answer": 1
    },
    {
     "q": "What is the correct Bangla meaning of 'come to think of it'?",
     "options": [
      "বুঝে বের করা / সমাধান করা",
      "আসলে / প্রকৃতপক্ষে",
      "ভেবে দেখলে / মনে পড়ল",
      "হালকা আড্ডা / কুশল বিনিময়"
     ],
     "answer": 2
    },
    {
     "q": "What is the correct Bangla meaning of 'catch up'?",
     "options": [
      "প্রসঙ্গক্রমে / যাই হোক",
      "আড্ডা দেওয়া / একসঙ্গে সময় কাটানো",
      "যুক্তিসংগত হওয়া / অর্থ বোঝা যাওয়া",
      "খোঁজখবর নেওয়া / আড্ডা দিয়ে হাল জানা"
     ],
     "answer": 3
    },
    {
     "q": "What is the correct Bangla meaning of 'figure out'?",
     "options": [
      "বুঝে বের করা / সমাধান করা",
      "সত্যি বলতে",
      "আসলে / প্রকৃতপক্ষে",
      "যোগাযোগ রাখা"
     ],
     "answer": 0
    },
    {
     "q": "What is the correct Bangla meaning of 'make sense'?",
     "options": [
      "প্রসঙ্গক্রমে / যাই হোক",
      "যুক্তিসংগত হওয়া / অর্থ বোঝা যাওয়া",
      "হালকা আড্ডা / কুশল বিনিময়",
      "ভেবে দেখলে / মনে পড়ল"
     ],
     "answer": 1
    },
    {
     "q": "What is the correct Bangla meaning of 'keep in touch'?",
     "options": [
      "আড্ডা দেওয়া / একসঙ্গে সময় কাটানো",
      "খোঁজখবর নেওয়া / আড্ডা দিয়ে হাল জানা",
      "যোগাযোগ রাখা",
      "সত্যি বলতে"
     ],
     "answer": 2
    },
    {
     "q": "What is the correct Bangla meaning of 'small talk'?",
     "options": [
      "বুঝে বের করা / সমাধান করা",
      "ভেবে দেখলে / মনে পড়ল",
      "আসলে / প্রকৃতপক্ষে",
      "হালকা আড্ডা / কুশল বিনিময়"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "Do you know what time ___?",
     "options": [
      "the train leaves",
      "the train leave",
      "does the train leave",
      "leaves the train"
     ],
     "answer": 0
    },
    {
     "q": "She can speak French, ___?",
     "options": [
      "isn't she",
      "can't she",
      "can she",
      "doesn't she"
     ],
     "answer": 1
    },
    {
     "q": "___ I was reading, my brother was playing outside.",
     "options": [
      "Until of",
      "Despite",
      "While",
      "During of"
     ],
     "answer": 2
    },
    {
     "q": "Sorry to interrupt, but can I ___ something?",
     "options": [
      "added",
      "adds",
      "adding",
      "add"
     ],
     "answer": 3
    },
    {
     "q": "Let's go for a walk, ___?",
     "options": [
      "shall we",
      "aren't we",
      "will we",
      "do we"
     ],
     "answer": 0
    },
    {
     "q": "I wonder if you could ___ me the way.",
     "options": [
      "told",
      "tell",
      "tells",
      "telling"
     ],
     "answer": 1
    },
    {
     "q": "It seems to me ___ the plan needs more time.",
     "options": [
      "which of",
      "whom",
      "that",
      "what"
     ],
     "answer": 2
    },
    {
     "q": "He has finished his work, ___?",
     "options": [
      "doesn't he",
      "isn't he",
      "has he",
      "hasn't he"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "You hear: 'By the way, I got the job!' The speaker is...",
     "options": [
      "changing/introducing a topic with news",
      "asking directions",
      "complaining",
      "apologising"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'I couldn't agree more.' The speaker...",
     "options": [
      "is confused",
      "agrees completely",
      "disagrees strongly",
      "wants to leave"
     ],
     "answer": 1
    },
    {
     "q": "You hear: 'Sorry to interrupt, but the meeting starts now.' The speaker is...",
     "options": [
      "telling a story",
      "making small talk",
      "politely interrupting",
      "being rude"
     ],
     "answer": 2
    },
    {
     "q": "You hear: 'It's quite cold today, isn't it?' This is mainly...",
     "options": [
      "a complaint to police",
      "a formal report",
      "an order",
      "small talk expecting agreement"
     ],
     "answer": 3
    },
    {
     "q": "You hear: 'To be honest, I prefer staying home.' The speaker is giving...",
     "options": [
      "an honest opinion",
      "a promise",
      "a false statement",
      "directions"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'Let's catch up this weekend.' They will...",
     "options": [
      "study grammar",
      "meet and share news",
      "run together",
      "travel abroad"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'Come to think of it, we met at this café last year.' The speaker...",
     "options": [
      "is angry",
      "is giving directions",
      "just remembered something",
      "is ordering coffee"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'His explanation didn't make sense to anyone.' Nobody...",
     "options": [
      "liked him",
      "wrote it down",
      "listened",
      "understood it as logical"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'They hang out at the library after class.' They...",
     "options": [
      "spend time together there",
      "hide there",
      "sleep there",
      "work there"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'Actually, the shop closes at nine, not ten.' 'Actually' here...",
     "options": [
      "ends the talk",
      "corrects information",
      "asks a question",
      "shows anger"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'Small talk can build trust before business begins.' Small talk is...",
     "options": [
      "a written report",
      "an argument",
      "light friendly conversation",
      "formal negotiation"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write a dialogue of 8 lines inviting a friend to dinner, using by the way and a question tag.",
     "model": "A: Hi, Rina! We're having dinner at my place on Friday. You'll come, won't you?\nB: I'd love to. What time should I arrive?\nA: Around seven. By the way, my sister will be there too.\nB: Great, I haven't seen her for ages. Shall I bring dessert?\nA: That would be lovely. See you on Friday!"
    },
    {
     "prompt": "Write 4-5 sentences telling a mini-story with 'I was ... when suddenly ...'.",
     "model": "I was walking home from the market when suddenly it started to rain heavily. I ran to a tea stall and waited there. An old friend was sitting inside, so we chatted for an hour. In the end, the rain gave me a happy reunion."
    },
    {
     "prompt": "Write polite disagreements: give 4 sentences starting with 'I see your point, but...'.",
     "model": "I see your point, but online classes can also be interactive. I see your point, but price is not the only factor. I see your point, but we need more data first. I see your point, but beginners may find it difficult."
    },
    {
     "prompt": "Write 4 indirect questions you might ask a stranger politely.",
     "model": "Excuse me, could you tell me where the bus stop is? Do you know what time the bank opens? I wonder if you could show me the way to the hospital. Could you tell me how much this ticket costs?"
    }
   ],
   "speaking": [
    {
     "prompt": "Talk about your weekend plans. Use actually and by the way.",
     "model": "Actually, I have a busy weekend planned. On Friday I will visit my parents, and on Saturday I will practise English with a friend. By the way, we are also planning a small picnic if the weather stays fine. I am looking forward to it."
    },
    {
     "prompt": "Disagree politely with this idea: 'Social media is always bad for students.'",
     "model": "I see your point, because social media can waste a lot of time. However, students also learn from educational videos and groups. In my opinion, the problem is not the platform but how we use it. Balance is the key."
    },
    {
     "prompt": "Describe a friend you want to catch up with and why.",
     "model": "I want to catch up with my school friend Arif. We have not met for two years because he works in another city. I miss our long conversations. This Eid, I hope we can hang out and share our news."
    },
    {
     "prompt": "Tell a one-minute story about a funny incident.",
     "model": "You'll never guess what happened at the market! I was bargaining for mangoes when my phone rang with a funny ringtone. Everyone around started laughing, including the shopkeeper. To be honest, I felt embarrassed, but in the end he gave me a discount. It was a memorable day."
    }
   ]
  }
 },
 {
  "level": 24,
  "title": "Professional English",
  "objectives": [
   "Meeting, presentation ও negotiation-এ আত্মবিশ্বাসের সঙ্গে professional English ব্যবহার করতে পারবে।",
   "Formal email ও report-এর সঠিক কাঠামো, tone ও polite expression ব্যবহার করতে পারবে।",
   "Modal verb ও passive voice দিয়ে ভদ্র অনুরোধ ও formal বিবরণ লিখতে পারবে।"
  ],
  "teacherLesson": "Professional English-এর মূলমন্ত্র: clear, polite, concise। Meeting-এ শুরু করো: 'Let's get started. The purpose of today's meeting is...' মতামত দাও: 'From my perspective...', 'The data suggests that...' একমত হওয়ার চেষ্টা: 'Can we reach a consensus on this?' শেষে সারসংক্ষেপ: 'To sum up, we have agreed that...'\n\nEmail-এর কাঠামো: Subject স্পষ্ট রাখো (Request for Leave on 20 December)। শুরু: 'Dear Mr Rahman,' তারপর উদ্দেশ্য এক লাইনে: 'I am writing to request...' শেষে: 'I would appreciate your approval.' এবং 'Best regards,'। অনুরোধে modal ব্যবহার করো: 'Could you please send the file?' (Send the file-এর চেয়ে অনেক ভদ্র)। 'Would you mind checking this?' এর উত্তর: 'Not at all.'\n\nReport-এ passive voice formal শোনায়: 'The survey was conducted in June.' 'Sales have increased by 15%.' Negotiation-এ: 'We are prepared to offer..., provided that...' এবং 'Let's find a solution that works for both sides.' Presentation-এ signpost: 'Firstly..., Secondly..., Finally..., In conclusion...' এই কাঠামোগুলোই তোমাকে কর্মক্ষেত্রে আলাদা করে তুলবে।",
  "vocabulary": [
   {
    "word": "agenda",
    "bangla": "সভার আলোচ্যসূচি",
    "type": "noun",
    "example": "The first item on the agenda is the budget.",
    "exampleBangla": "আলোচ্যসূচির প্রথম বিষয় হলো বাজেট।",
    "pronunciation": "অ্যাজেন্ডা"
   },
   {
    "word": "deadline",
    "bangla": "শেষ সময়সীমা",
    "type": "noun",
    "example": "The deadline for the report is Thursday.",
    "exampleBangla": "রিপোর্টের শেষ সময়সীমা বৃহস্পতিবার।",
    "pronunciation": "ডেডলাইন"
   },
   {
    "word": "stakeholder",
    "bangla": "অংশীজন / সংশ্লিষ্ট পক্ষ",
    "type": "noun",
    "example": "We must inform all stakeholders about the change.",
    "exampleBangla": "পরিবর্তন সম্পর্কে সব অংশীজনকে জানাতে হবে।",
    "pronunciation": "স্টেকহোল্ডার"
   },
   {
    "word": "negotiate",
    "bangla": "আলোচনার মাধ্যমে সমঝোতা করা",
    "type": "verb",
    "example": "They negotiated a better price with the supplier.",
    "exampleBangla": "তারা সরবরাহকারীর সঙ্গে ভালো দামে সমঝোতা করল।",
    "pronunciation": "নিগোশিয়েট"
   },
   {
    "word": "follow up",
    "bangla": "পরবর্তী খোঁজ নেওয়া / অনুসরণ করা",
    "type": "phrasal verb",
    "example": "I will follow up with the client tomorrow.",
    "exampleBangla": "আগামীকাল আমি ক্লায়েন্টের সঙ্গে পরবর্তী খোঁজ নেব।",
    "pronunciation": "ফলো আপ"
   },
   {
    "word": "reach a consensus",
    "bangla": "ঐকমত্যে পৌঁছানো",
    "type": "collocation",
    "example": "After discussion, the team reached a consensus.",
    "exampleBangla": "আলোচনার পর দলটি ঐকমত্যে পৌঁছাল।",
    "pronunciation": "রিচ আ কনসেনসাস"
   },
   {
    "word": "carry out",
    "bangla": "সম্পন্ন করা / বাস্তবায়ন করা",
    "type": "phrasal verb",
    "example": "The survey was carried out in three districts.",
    "exampleBangla": "জরিপটি তিনটি জেলায় সম্পন্ন করা হয়েছিল।",
    "pronunciation": "ক্যারি আউট"
   },
   {
    "word": "in charge of",
    "bangla": "দায়িত্বে থাকা",
    "type": "phrase",
    "example": "She is in charge of the admission office.",
    "exampleBangla": "তিনি ভর্তি অফিসের দায়িত্বে আছেন।",
    "pronunciation": "ইন চার্জ অব"
   },
   {
    "word": "think outside the box",
    "bangla": "প্রচলিত ধারণার বাইরে ভাবা",
    "type": "idiom",
    "example": "We need to think outside the box to solve this problem.",
    "exampleBangla": "এই সমস্যা সমাধানে আমাদের প্রচলিত ধারণার বাইরে ভাবতে হবে।",
    "pronunciation": "থিংক আউটসাইড দা বক্স"
   },
   {
    "word": "proposal",
    "bangla": "প্রস্তাব",
    "type": "noun",
    "example": "The manager approved our proposal for a new system.",
    "exampleBangla": "ম্যানেজার নতুন সিস্টেমের জন্য আমাদের প্রস্তাব অনুমোদন করলেন।",
    "pronunciation": "প্রোপোজাল"
   }
  ],
  "grammar": {
   "title": "Polite Modals and the Passive Voice in Formal Writing",
   "ruleBangla": "নিয়ম ১: ভদ্র অনুরোধে could/would ব্যবহার হয় — Could you please review this file? Would you mind waiting a moment? নিয়ম ২: Would you mind + verb-ing; সম্মতি জানাতে 'Not at all' / 'Of course not'। নিয়ম ৩: Formal report-এ passive: be + past participle — The results were published yesterday. নিয়ম ৪: I would appreciate it if you could... অত্যন্ত ভদ্র কাঠামো। নিয়ম ৫: পরামর্শে should/ought to, বাধ্যবাধকতায় must/have to, নিষেধে must not।",
   "examples": [
    {
     "en": "Could you please send me the updated list by tomorrow?",
     "bn": ""
    },
    {
     "en": "Would you mind checking the figures once more?",
     "bn": ""
    },
    {
     "en": "The training programme was carried out successfully.",
     "bn": ""
    },
    {
     "en": "I would appreciate it if you could approve my leave.",
     "bn": ""
    }
   ],
   "pattern": "Could you please + verb? · It was decided that … (formal passive)"
  },
  "listening": {
   "script": "Good morning, everyone, and thank you for joining today's meeting. The first item on our agenda is the admission report for this month. As you can see, applications have increased by twenty percent compared with last year. However, we still need to follow up with students who have not completed their documents. Sara, could you please prepare a list of those students by Thursday? Certainly, and I will share it with all stakeholders by email. Finally, let us reach a consensus on the open day date before we finish.",
   "questions": [
    {
     "q": "What is the first agenda item?",
     "options": [
      "The admission report",
      "Staff leave",
      "A new building",
      "The budget"
     ],
     "answer": 0
    },
    {
     "q": "By how much have applications increased?",
     "options": [
      "Fifty percent",
      "Twenty percent",
      "They decreased",
      "Ten percent"
     ],
     "answer": 1
    },
    {
     "q": "What will Sara prepare by Thursday?",
     "options": [
      "An agenda",
      "A presentation",
      "A list of students with incomplete documents",
      "A budget"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "You are in a meeting. Present a proposal to improve your office/school in about one minute. Use Firstly, Secondly, Finally and reach a consensus.",
   "modelAnswer": "Thank you for the opportunity to present my proposal. Firstly, I suggest creating a digital list so that student information can be found within seconds. Secondly, we should follow up with applicants by message instead of waiting for them to visit the office. Finally, a short weekly meeting would help us solve problems early. If we can reach a consensus today, we can start this system next week and save valuable time for everyone.",
   "phrases": [
    "The purpose of today's meeting is ...",
    "Firstly, I propose that ...",
    "Could you please ... by ...?",
    "To sum up, we have agreed that ..."
   ]
  },
  "reading": {
   "passage": "In a modern workplace, technical skill alone is rarely enough to guarantee long-term professional success. Employees must also explain ideas clearly, write concise emails, negotiate respectfully and cooperate with colleagues from different backgrounds. A well-written message can prevent confusion, save time and create trust between teams that seldom meet in person. During meetings, professionals who prepare an agenda, listen actively and summarise decisions help everyone leave with a shared understanding. They avoid blaming others when problems arise; instead, they focus on evidence, possible solutions and clear responsibilities for the next step. Polite language is equally important, especially when requesting help, disagreeing with a senior colleague or delivering unwelcome news. Such communication does not mean being weak or indirect about everything. It means choosing words carefully so that the message is firm, respectful and easy for others to act upon without unnecessary conflict. These habits distinguish dependable professionals in almost every field today.",
   "questions": [
    {
     "q": "According to the passage, technical skill alone is...",
     "options": [
      "enough for success",
      "not important",
      "the only requirement",
      "rarely enough for long-term success"
     ],
     "answer": 3
    },
    {
     "q": "What can a well-written message do?",
     "options": [
      "Prevent confusion and build trust",
      "Replace all meetings",
      "Save paper only",
      "Create confusion"
     ],
     "answer": 0
    },
    {
     "q": "Polite language in the passage means...",
     "options": [
      "avoiding decisions",
      "being firm and respectful",
      "speaking indirectly about everything",
      "being weak"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "Write a formal email (100-130 words) to your manager requesting two days of leave for a family programme. Include subject, polite request and closing.",
   "modelAnswer": "Subject: Request for Two Days' Leave (28-29 December)\n\nDear Sir,\n\nI am writing to request two days' leave on 28 and 29 December to attend an important family programme in my village. I have completed my pending tasks and handed over the admission files to my colleague, so office work will not be affected. I will also be available by phone in case of any urgent matter.\n\nI would appreciate it if you could approve my leave. Thank you for your kind consideration.\n\nBest regards,\nAbdul Latif\nAdmission Office"
  },
  "quiz": [
   {
    "q": "___ you please send the report today? (polite)",
    "options": [
     "Must to",
     "Shall to",
     "Could",
     "Will to"
    ],
    "answer": 2
   },
   {
    "q": "The survey ___ in June last year.",
    "options": [
     "conducted",
     "conducts",
     "conducting",
     "was conducted"
    ],
    "answer": 3
   },
   {
    "q": "Would you mind ___ the door?",
    "options": [
     "closing",
     "closed",
     "to close",
     "close"
    ],
    "answer": 0
   },
   {
    "q": "We need to reach a ___ before Friday.",
    "options": [
     "deadline meeting",
     "consensus",
     "follow",
     "agenda paper"
    ],
    "answer": 1
   },
   {
    "q": "I would appreciate it if you ___ help me.",
    "options": [
     "must to",
     "will to",
     "could",
     "can to"
    ],
    "answer": 2
   },
   {
    "q": "She is in charge ___ the project.",
    "options": [
     "for",
     "with",
     "to",
     "of"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Meeting: agenda → আলোচনা → consensus → সারসংক্ষেপ (To sum up...)।",
   "ভদ্র অনুরোধ: Could you please...? / Would you mind + verb-ing?",
   "Formal report-এ passive voice: was conducted, were published।",
   "Email: স্পষ্ট subject, এক লাইনে উদ্দেশ্য, I would appreciate..., Best regards।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the correct Bangla meaning of 'agenda'?",
     "options": [
      "সভার আলোচ্যসূচি",
      "ঐকমত্যে পৌঁছানো",
      "দায়িত্বে থাকা",
      "অংশীজন / সংশ্লিষ্ট পক্ষ"
     ],
     "answer": 0
    },
    {
     "q": "What is the correct Bangla meaning of 'deadline'?",
     "options": [
      "সম্পন্ন করা / বাস্তবায়ন করা",
      "শেষ সময়সীমা",
      "প্রচলিত ধারণার বাইরে ভাবা",
      "আলোচনার মাধ্যমে সমঝোতা করা"
     ],
     "answer": 1
    },
    {
     "q": "What is the correct Bangla meaning of 'stakeholder'?",
     "options": [
      "দায়িত্বে থাকা",
      "প্রস্তাব",
      "অংশীজন / সংশ্লিষ্ট পক্ষ",
      "পরবর্তী খোঁজ নেওয়া / অনুসরণ করা"
     ],
     "answer": 2
    },
    {
     "q": "What is the correct Bangla meaning of 'negotiate'?",
     "options": [
      "প্রচলিত ধারণার বাইরে ভাবা",
      "সভার আলোচ্যসূচি",
      "ঐকমত্যে পৌঁছানো",
      "আলোচনার মাধ্যমে সমঝোতা করা"
     ],
     "answer": 3
    },
    {
     "q": "What is the correct Bangla meaning of 'follow up'?",
     "options": [
      "পরবর্তী খোঁজ নেওয়া / অনুসরণ করা",
      "প্রস্তাব",
      "শেষ সময়সীমা",
      "সম্পন্ন করা / বাস্তবায়ন করা"
     ],
     "answer": 0
    },
    {
     "q": "What is the correct Bangla meaning of 'reach a consensus'?",
     "options": [
      "সভার আলোচ্যসূচি",
      "ঐকমত্যে পৌঁছানো",
      "অংশীজন / সংশ্লিষ্ট পক্ষ",
      "দায়িত্বে থাকা"
     ],
     "answer": 1
    },
    {
     "q": "What is the correct Bangla meaning of 'carry out'?",
     "options": [
      "শেষ সময়সীমা",
      "আলোচনার মাধ্যমে সমঝোতা করা",
      "সম্পন্ন করা / বাস্তবায়ন করা",
      "প্রচলিত ধারণার বাইরে ভাবা"
     ],
     "answer": 2
    },
    {
     "q": "What is the correct Bangla meaning of 'in charge of'?",
     "options": [
      "অংশীজন / সংশ্লিষ্ট পক্ষ",
      "পরবর্তী খোঁজ নেওয়া / অনুসরণ করা",
      "প্রস্তাব",
      "দায়িত্বে থাকা"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "___ you mind waiting a few minutes?",
     "options": [
      "Would",
      "Shall to",
      "Must",
      "Will to"
     ],
     "answer": 0
    },
    {
     "q": "The new policy ___ last month.",
     "options": [
      "introduces",
      "was introduced",
      "introducing",
      "introduced"
     ],
     "answer": 1
    },
    {
     "q": "Employees ___ wear ID cards inside the office. (obligation)",
     "options": [
      "would like",
      "might to",
      "must",
      "used"
     ],
     "answer": 2
    },
    {
     "q": "I am writing ___ inform you about the schedule.",
     "options": [
      "for",
      "of",
      "with",
      "to"
     ],
     "answer": 3
    },
    {
     "q": "The results will ___ tomorrow.",
     "options": [
      "be announced",
      "announcing",
      "announced",
      "announce"
     ],
     "answer": 0
    },
    {
     "q": "You ___ submit the form by Friday. (strong advice/obligation)",
     "options": [
      "would mind",
      "should",
      "might to",
      "used to"
     ],
     "answer": 1
    },
    {
     "q": "Thank you ___ your kind support.",
     "options": [
      "with",
      "to",
      "for",
      "of"
     ],
     "answer": 2
    },
    {
     "q": "The meeting was postponed ___ the manager was ill.",
     "options": [
      "despite",
      "unless",
      "provided",
      "because"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "You hear: 'Could you please follow up with the client?' The speaker wants you to...",
     "options": [
      "contact the client again",
      "pay the client",
      "meet the client at home",
      "ignore the client"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'The deadline has been extended to Monday.' You now have...",
     "options": [
      "no work",
      "more time",
      "a new job",
      "less time"
     ],
     "answer": 1
    },
    {
     "q": "You hear: 'Let's think outside the box.' The speaker wants...",
     "options": [
      "a formal report",
      "to stop working",
      "creative new ideas",
      "a bigger box"
     ],
     "answer": 2
    },
    {
     "q": "You hear: 'I would appreciate your feedback by tomorrow.' This is...",
     "options": [
      "a rude order",
      "a complaint",
      "an apology",
      "a polite request"
     ],
     "answer": 3
    },
    {
     "q": "You hear: 'We have reached a consensus.' The team has...",
     "options": [
      "agreed together",
      "finished lunch",
      "changed the agenda",
      "disagreed"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'She is in charge of admissions.' She...",
     "options": [
      "applied for admission",
      "is responsible for admissions",
      "left the office",
      "studies admissions"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'All stakeholders were informed about the decision.' Stakeholders are...",
     "options": [
      "visitors",
      "office furniture",
      "people/groups affected or involved",
      "only students"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'The proposal was approved after a long discussion.' The proposal was...",
     "options": [
      "rejected",
      "lost",
      "postponed forever",
      "accepted"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'Please carry out the instructions carefully.' Carry out means...",
     "options": [
      "do/implement",
      "cancel",
      "read aloud",
      "carry in your hand"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'Negotiations continued until both sides were satisfied.' The sides were...",
     "options": [
      "silent",
      "discussing to reach agreement",
      "celebrating",
      "fighting"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'A concise email saves the reader's time.' Concise means...",
     "options": [
      "difficult",
      "polite only",
      "short and clear",
      "very long"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write a formal email requesting permission to attend a training programme.",
     "model": "Subject: Request for Permission to Attend Training Programme\n\nDear Sir,\n\nI am writing to request permission to attend a two-day training programme on digital office management. The training will help me improve our admission record system. I will complete my urgent tasks before leaving.\n\nI would appreciate your kind approval.\n\nBest regards,\nAbdul Latif"
    },
    {
     "prompt": "Write a short meeting summary (4-5 sentences) with decisions and responsibilities.",
     "model": "The meeting discussed the admission fair and the document verification process. It was decided that a digital checklist would be introduced from next week. Sara will prepare the checklist by Wednesday, and I will follow up with applicants. The next meeting will be held on Sunday."
    },
    {
     "prompt": "Write a polite email to a colleague asking for a file by tomorrow.",
     "model": "Subject: Request for Updated Student List\n\nDear Rahman,\n\nI hope you are well. Could you please send me the updated student list by tomorrow morning? I need it to prepare the weekly report. I would appreciate your help.\n\nBest regards,\nAbdul Latif"
    },
    {
     "prompt": "Write 4 sentences of a report using passive voice about a survey.",
     "model": "A survey was conducted among first-year students in November. Two hundred responses were collected within one week. The results were analysed by the admission team. A summary will be presented at the next meeting."
    }
   ],
   "speaking": [
    {
     "prompt": "Introduce yourself professionally in about 45 seconds.",
     "model": "Good morning. My name is Abdul Latif, and I work in the admission office of Sonargaon University. I am responsible for student verification, records and admission support. I enjoy helping students and improving office systems with technology. Thank you."
    },
    {
     "prompt": "Present one idea to improve teamwork in your office.",
     "model": "I propose a short fifteen-minute meeting every Sunday morning. Firstly, each member can share priorities for the week. Secondly, problems can be solved before they grow. This simple habit will improve communication and trust in our team."
    },
    {
     "prompt": "Politely disagree with a senior colleague's proposal in a meeting.",
     "model": "Thank you for the proposal, Sir. I see its benefits, but I am concerned about the cost in the first month. Perhaps we could start with a small pilot project. That way, we can check the results before investing more."
    },
    {
     "prompt": "Explain how you handle a tight deadline.",
     "model": "When I face a tight deadline, I first list the tasks by priority. Then I focus on the most urgent work and avoid distractions. If necessary, I politely ask colleagues for support. Planning early helps me finish calmly and accurately."
    }
   ]
  }
 },
 {
  "level": 25,
  "title": "Fluency Championship",
  "objectives": [
   "Debate ও presentation-এ যুক্তি, counterargument ও conclusion দক্ষভাবে উপস্থাপন করতে পারবে।",
   "Emphasis কাঠামো (cleft, fronting, inversion) দিয়ে বক্তব্যকে শক্তিশালী ও স্মরণীয় করতে পারবে।",
   "Chapter 5-এর সব skill একসঙ্গে ব্যবহার করে championship-level fluency প্রদর্শন করতে পারবে।"
  ],
  "teacherLesson": "Championship level-এ fluency মানে শুধু বলা নয়, প্রভাব ফেলা। প্রথমে Argument-এর কাঠামো: Point (মূল বক্তব্য) → Evidence (প্রমাণ/উদাহরণ) → Explanation (ব্যাখ্যা) → Link (উপসংহারের সঙ্গে যোগ)। যেমন: 'Regular exercise improves memory. Studies show that active students score higher in exams. This happens because exercise increases blood flow to the brain. Therefore, schools should protect sports time.'\n\nদ্বিতীয়ত Counterargument সামলানো: 'Some people argue that..., however...' অথবা 'Admittedly, ...; nevertheless...' — বিপক্ষের যুক্তি স্বীকার করে তারপর খণ্ডন করলে বক্তব্য বিশ্বাসযোগ্য হয়। তৃতীয়ত Emphasis: 'What matters most is consistency.' 'Never before has technology changed education so fast.' 'It is practice, not talent, that builds fluency.'\n\nচতুর্থত, Nuance ও hedging: নিশ্চিত না হলে 'tend to', 'is likely to', 'in many cases' ব্যবহার করো — এতে বক্তব্য পরিণত শোনায়। সবশেষে Conclusion: 'In a nutshell...', 'On the whole...', 'All things considered...' দিয়ে শেষ করো। মনে রেখো, championship জেতা মানে অন্যের মতো শোনানো নয় — নিজের কথা নির্ভুল, স্বাভাবিক ও প্রভাবশালীভাবে বলা।",
  "vocabulary": [
   {
    "word": "articulate",
    "bangla": "স্পষ্টভাবে প্রকাশ করতে পারা / সুবক্তা",
    "type": "adjective / verb",
    "example": "She is an articulate speaker who explains ideas clearly.",
    "exampleBangla": "তিনি একজন সুবক্তা যিনি ধারণা স্পষ্টভাবে ব্যাখ্যা করেন।",
    "pronunciation": "আর্টিকিউলেট"
   },
   {
    "word": "persuasive",
    "bangla": "প্ররোচনামূলক / বিশ্বাস করাতে সক্ষম",
    "type": "adjective",
    "example": "His persuasive argument convinced the whole committee.",
    "exampleBangla": "তার প্ররোচনামূলক যুক্তি পুরো কমিটিকে রাজি করাল।",
    "pronunciation": "পারসুয়েসিভ"
   },
   {
    "word": "coherent",
    "bangla": "সুসংগত / যুক্তিসংগতভাবে সাজানো",
    "type": "adjective",
    "example": "A coherent essay has a clear beginning, middle and end.",
    "exampleBangla": "সুসংগত রচনার স্পষ্ট শুরু, মধ্য ও শেষ থাকে।",
    "pronunciation": "কোহিয়ারেন্ট"
   },
   {
    "word": "nuanced",
    "bangla": "সূক্ষ্ম পার্থক্যসহ / গভীরতাসম্পন্ন",
    "type": "adjective",
    "example": "The issue needs a nuanced discussion, not simple slogans.",
    "exampleBangla": "বিষয়টির জন্য সরল স্লোগান নয়, সূক্ষ্ম আলোচনা দরকার।",
    "pronunciation": "নিউয়ান্সড"
   },
   {
    "word": "compelling",
    "bangla": "জোরালো / মনোযোগ কাড়ে এমন",
    "type": "adjective",
    "example": "She presented compelling evidence for the change.",
    "exampleBangla": "তিনি পরিবর্তনের পক্ষে জোরালো প্রমাণ উপস্থাপন করলেন।",
    "pronunciation": "কম্পেলিং"
   },
   {
    "word": "counterargument",
    "bangla": "বিপক্ষ যুক্তি",
    "type": "noun",
    "example": "A strong essay answers the main counterargument.",
    "exampleBangla": "শক্তিশালী রচনা প্রধান বিপক্ষ যুক্তির উত্তর দেয়।",
    "pronunciation": "কাউন্টার-আর্গুমেন্ট"
   },
   {
    "word": "in a nutshell",
    "bangla": "সংক্ষেপে বলতে গেলে",
    "type": "idiom phrase",
    "example": "In a nutshell, practice is the key to fluency.",
    "exampleBangla": "সংক্ষেপে বলতে গেলে, অনুশীলনই fluency-র চাবিকাঠি।",
    "pronunciation": "ইন আ নাটশেল"
   },
   {
    "word": "on the whole",
    "bangla": "সব মিলিয়ে / মোটের উপর",
    "type": "idiom phrase",
    "example": "On the whole, the programme was a success.",
    "exampleBangla": "সব মিলিয়ে, কর্মসূচিটি সফল ছিল।",
    "pronunciation": "অন দা হোল"
   },
   {
    "word": "shed light on",
    "bangla": "বিষয়ে আলোকপাত করা / স্পষ্ট করা",
    "type": "idiom / phrasal phrase",
    "example": "The report sheds light on why students drop out.",
    "exampleBangla": "রিপোর্টটি শিক্ষার্থীদের ঝরে পড়ার কারণে আলোকপাত করে।",
    "pronunciation": "শেড লাইট অন"
   },
   {
    "word": "admittedly",
    "bangla": "স্বীকার করতেই হবে যে",
    "type": "adverb (linker)",
    "example": "Admittedly, the plan is expensive; nevertheless, it is necessary.",
    "exampleBangla": "স্বীকার করতেই হবে পরিকল্পনাটি ব্যয়বহুল; তবুও তা প্রয়োজনীয়।",
    "pronunciation": "অ্যাডমিটেডলি"
   }
  ],
  "grammar": {
   "title": "Emphasis Structures: Cleft Sentences, Fronting and Inversion",
   "ruleBangla": "নিয়ম ১: What-cleft — What + clause + is/was + জোর দেওয়া অংশ: What we need is more practice. নিয়ম ২: It-cleft — It is/was + অংশ + that/who: It is consistency that matters. নিয়ম ৩: Fronting — জোরের অংশ শুরুতে: This mistake, I will never repeat. নিয়ম ৪: Negative inversion — Never before have I... / Seldom does he...। নিয়ম ৫: Hedging — tend to, is likely to, in many cases দিয়ে দাবি নরম ও পরিণত করা হয়।",
   "examples": [
    {
     "en": "What matters most is daily practice, not occasional motivation.",
     "bn": ""
    },
    {
     "en": "It is evidence, not emotion, that convinces a committee.",
     "bn": ""
    },
    {
     "en": "Never before has learning been so accessible to everyone.",
     "bn": ""
    },
    {
     "en": "Students who read widely tend to write more coherently.",
     "bn": ""
    }
   ],
   "pattern": "What … is … · It is … that … · Rarely/Never + auxiliary + subject + verb"
  },
  "listening": {
   "script": "Welcome to the Fluency Championship final. Today, our speakers will debate whether technology has made education better or worse. Each speaker will present an argument, answer a counterargument and finish with a clear conclusion. The judges will reward coherent structure, persuasive evidence and natural delivery. Admittedly, both sides have strong points, so this will be a close contest. Remember, fluency is not about speaking the fastest; it is about expressing ideas accurately and confidently. Let the championship begin, and may the best argument win.",
   "questions": [
    {
     "q": "What is the debate topic?",
     "options": [
      "Whether technology has made education better or worse",
      "Sports in schools",
      "The history of English",
      "Online shopping"
     ],
     "answer": 0
    },
    {
     "q": "What will judges reward?",
     "options": [
      "Speed only",
      "Coherent structure, persuasive evidence and natural delivery",
      "Loud voices",
      "Long speeches"
     ],
     "answer": 1
    },
    {
     "q": "According to the host, fluency is about...",
     "options": [
      "speaking fastest",
      "using rare words",
      "expressing ideas accurately and confidently",
      "never pausing"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "Give a one-minute championship speech: 'Practice is more important than talent in learning English.' Use a counterargument (Admittedly... nevertheless...) and end with 'In a nutshell...'.",
   "modelAnswer": "I firmly believe that practice is more important than talent in learning English. Talented learners may start quickly, but without regular practice, their skills fade. Admittedly, talent can make pronunciation easier at the beginning; nevertheless, disciplined learners who practise daily soon overtake those who rely on talent alone. What matters most is consistency: twenty focused minutes every day beats five hours once a month. In a nutshell, fluency is not a gift for a few people; it is a skill that anyone can build through deliberate practice.",
   "phrases": [
    "I firmly believe that ...",
    "Admittedly, ...; nevertheless, ...",
    "What matters most is ...",
    "In a nutshell, ..."
   ]
  },
  "reading": {
   "passage": "True fluency is more than knowing thousands of words or producing grammatically correct sentences on demand. A fluent speaker can adapt language to the listener, the purpose and the situation without losing clarity or confidence. In a friendly conversation, this may mean using humour and informal expressions; in a formal presentation, it requires structure, evidence and precise vocabulary. Fluent speakers also recognise nuance: they understand when a statement sounds too direct, too uncertain or unnecessarily complicated for their audience. They can summarise a long discussion, defend an opinion, acknowledge a counterargument and change direction when new information appears. Such flexibility does not develop overnight, nor does it depend on talent alone. It grows through deliberate practice, honest feedback and repeated exposure to challenging listening and reading material. The final goal is not to sound like someone else, but to express one's own ideas accurately, naturally and persuasively in English. That is the real championship every serious learner can win.",
   "questions": [
    {
     "q": "True fluency, according to the passage, is mainly about...",
     "options": [
      "knowing thousands of words",
      "a foreign accent",
      "perfect grammar only",
      "adapting language to listener, purpose and situation"
     ],
     "answer": 3
    },
    {
     "q": "What can fluent speakers recognise?",
     "options": [
      "Nuance in statements",
      "Every dialect",
      "Silent letters",
      "All idioms"
     ],
     "answer": 0
    },
    {
     "q": "How does flexibility in speaking develop?",
     "options": [
      "Overnight",
      "Through deliberate practice and feedback",
      "Through talent alone",
      "By avoiding challenges"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "Write an opinion essay paragraph (140-170 words): 'Technology has improved education.' Include a counterargument and a conclusion with 'On the whole'.",
   "modelAnswer": "Technology has undoubtedly improved education in many ways. Students can now access lectures, books and language practice from anywhere, which was impossible a generation ago. Online tools also give immediate feedback, helping learners correct mistakes quickly. Admittedly, critics argue that screens distract students and reduce face-to-face interaction. This concern is valid; nevertheless, the problem lies in how technology is used, not in technology itself. When teachers guide students to use digital resources purposefully, learning becomes richer and more personal. On the whole, technology is a powerful servant of education, provided that human guidance remains at its centre."
  },
  "quiz": [
   {
    "q": "What ___ most is consistency.",
    "options": [
     "matter",
     "mattering",
     "matters",
     "to matter"
    ],
    "answer": 2
   },
   {
    "q": "Never before ___ such rapid change.",
    "options": [
     "we have seen",
     "seen we have",
     "we saw have",
     "have we seen"
    ],
    "answer": 3
   },
   {
    "q": "'In a nutshell' means...",
    "options": [
     "in brief",
     "in detail",
     "in secret",
     "in anger"
    ],
    "answer": 0
   },
   {
    "q": "Admittedly, the course is hard; ___, it is worth it.",
    "options": [
     "because",
     "nevertheless",
     "unless",
     "so that"
    ],
    "answer": 1
   },
   {
    "q": "A 'counterargument' is...",
    "options": [
     "your main point",
     "a conclusion",
     "an opposing argument",
     "an example"
    ],
    "answer": 2
   },
   {
    "q": "Students who practise daily ___ to improve faster.",
    "options": [
     "tended to be",
     "tends",
     "tending",
     "tend"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Argument কাঠামো: Point → Evidence → Explanation → Link।",
   "Counterargument স্বীকার করে খণ্ডন করো: Admittedly...; nevertheless...",
   "Emphasis: What matters is... / It is... that... / Never before have I...",
   "Hedging (tend to, is likely to) বক্তব্যকে পরিণত ও বিশ্বাসযোগ্য করে।"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the correct Bangla meaning of 'articulate'?",
     "options": [
      "স্পষ্টভাবে প্রকাশ করতে পারা / সুবক্তা",
      "সুসংগত / যুক্তিসংগতভাবে সাজানো",
      "বিপক্ষ যুক্তি",
      "সব মিলিয়ে / মোটের উপর"
     ],
     "answer": 0
    },
    {
     "q": "What is the correct Bangla meaning of 'persuasive'?",
     "options": [
      "সূক্ষ্ম পার্থক্যসহ / গভীরতাসম্পন্ন",
      "প্ররোচনামূলক / বিশ্বাস করাতে সক্ষম",
      "সংক্ষেপে বলতে গেলে",
      "বিষয়ে আলোকপাত করা / স্পষ্ট করা"
     ],
     "answer": 1
    },
    {
     "q": "What is the correct Bangla meaning of 'coherent'?",
     "options": [
      "জোরালো / মনোযোগ কাড়ে এমন",
      "সব মিলিয়ে / মোটের উপর",
      "সুসংগত / যুক্তিসংগতভাবে সাজানো",
      "স্বীকার করতেই হবে যে"
     ],
     "answer": 2
    },
    {
     "q": "What is the correct Bangla meaning of 'nuanced'?",
     "options": [
      "বিপক্ষ যুক্তি",
      "বিষয়ে আলোকপাত করা / স্পষ্ট করা",
      "স্পষ্টভাবে প্রকাশ করতে পারা / সুবক্তা",
      "সূক্ষ্ম পার্থক্যসহ / গভীরতাসম্পন্ন"
     ],
     "answer": 3
    },
    {
     "q": "What is the correct Bangla meaning of 'compelling'?",
     "options": [
      "জোরালো / মনোযোগ কাড়ে এমন",
      "সংক্ষেপে বলতে গেলে",
      "স্বীকার করতেই হবে যে",
      "প্ররোচনামূলক / বিশ্বাস করাতে সক্ষম"
     ],
     "answer": 0
    },
    {
     "q": "What is the correct Bangla meaning of 'counterargument'?",
     "options": [
      "সব মিলিয়ে / মোটের উপর",
      "বিপক্ষ যুক্তি",
      "স্পষ্টভাবে প্রকাশ করতে পারা / সুবক্তা",
      "সুসংগত / যুক্তিসংগতভাবে সাজানো"
     ],
     "answer": 1
    },
    {
     "q": "What is the correct Bangla meaning of 'in a nutshell'?",
     "options": [
      "বিষয়ে আলোকপাত করা / স্পষ্ট করা",
      "প্ররোচনামূলক / বিশ্বাস করাতে সক্ষম",
      "সংক্ষেপে বলতে গেলে",
      "সূক্ষ্ম পার্থক্যসহ / গভীরতাসম্পন্ন"
     ],
     "answer": 2
    },
    {
     "q": "What is the correct Bangla meaning of 'on the whole'?",
     "options": [
      "স্বীকার করতেই হবে যে",
      "সুসংগত / যুক্তিসংগতভাবে সাজানো",
      "জোরালো / মনোযোগ কাড়ে এমন",
      "সব মিলিয়ে / মোটের উপর"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "What we need ___ a clear plan.",
     "options": [
      "is",
      "are",
      "were",
      "be"
     ],
     "answer": 0
    },
    {
     "q": "Seldom ___ such dedication.",
     "options": [
      "we see",
      "do we see",
      "we do see",
      "see we"
     ],
     "answer": 1
    },
    {
     "q": "It was her evidence ___ convinced the judges.",
     "options": [
      "whom",
      "what",
      "that",
      "whose"
     ],
     "answer": 2
    },
    {
     "q": "Regular readers ___ to have larger vocabularies.",
     "options": [
      "tendency",
      "tends",
      "tending",
      "tend"
     ],
     "answer": 3
    },
    {
     "q": "On the whole, the event was ___.",
     "options": [
      "a success",
      "successfully",
      "succeed",
      "successful to"
     ],
     "answer": 0
    },
    {
     "q": "The report sheds light ___ the problem.",
     "options": [
      "in",
      "on",
      "at",
      "for"
     ],
     "answer": 1
    },
    {
     "q": "___ the cost, the project is necessary. (concession)",
     "options": [
      "Admittedly despite",
      "Because of",
      "Despite",
      "Unless"
     ],
     "answer": 2
    },
    {
     "q": "A coherent speech is one that is...",
     "options": [
      "loud",
      "full of idioms",
      "very long",
      "logically organised"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "You hear: 'In a nutshell, we need more practice.' The speaker is...",
     "options": [
      "summarising briefly",
      "starting a story",
      "asking a question",
      "apologising"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'Admittedly, it is expensive, but it will save money later.' The speaker...",
     "options": [
      "rejects the idea",
      "accepts a weakness but supports the idea",
      "is confused",
      "wants a discount only"
     ],
     "answer": 1
    },
    {
     "q": "You hear: 'What matters most is honesty.' The speaker emphasises...",
     "options": [
      "money",
      "speed",
      "honesty",
      "talent"
     ],
     "answer": 2
    },
    {
     "q": "You hear: 'On the whole, I enjoyed the course.' Overall, the speaker...",
     "options": [
      "disliked it",
      "failed it",
      "left early",
      "liked it"
     ],
     "answer": 3
    },
    {
     "q": "You hear: 'Her argument was compelling.' It was...",
     "options": [
      "strong and convincing",
      "weak",
      "funny",
      "very short"
     ],
     "answer": 0
    },
    {
     "q": "You hear: 'Never before have I seen such teamwork.' The teamwork was...",
     "options": [
      "ordinary",
      "exceptional/unprecedented for the speaker",
      "poor",
      "slow"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'A nuanced answer considers both sides.' Nuanced means...",
     "options": [
      "simple",
      "loud",
      "showing subtle differences",
      "final"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'The evidence sheds light on the cause of the fire.' It...",
     "options": [
      "hides the cause",
      "is irrelevant",
      "starts a fire",
      "clarifies the cause"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'He is articulate and persuasive in meetings.' He...",
     "options": [
      "expresses ideas clearly and convincingly",
      "speaks unclearly",
      "never speaks",
      "argues angrily"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'Flexibility does not depend on talent alone.' Talent is...",
     "options": [
      "everything",
      "not the only factor",
      "useless",
      "harmful"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'The final goal is to express one's own ideas persuasively.' Persuasively means...",
     "options": [
      "quietly",
      "quickly",
      "in a way that convinces others",
      "formally only"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write an opinion paragraph: 'Reading books is better than watching videos for learning.' Include a counterargument.",
     "model": "Reading books develops imagination and deep concentration in a way videos rarely do. Readers must picture scenes themselves and follow complex arguments at their own pace. Admittedly, videos can explain difficult topics visually and quickly. Nevertheless, for building vocabulary and critical thinking, books remain unmatched. On the whole, serious learners should protect daily reading time."
    },
    {
     "prompt": "Write a conclusion paragraph for an essay on online learning, using 'in a nutshell'.",
     "model": "In conclusion, online learning offers flexibility, access and immediate feedback to learners everywhere. Its weaknesses, such as distraction and isolation, can be managed with discipline and guidance. In a nutshell, the future of education will combine the best of technology with the irreplaceable value of human teachers."
    },
    {
     "prompt": "Write 4-5 sentences using emphasis structures (What... is..., It is... that...).",
     "model": "What learners need most is regular, focused practice. It is consistency, not intensity, that produces lasting fluency. What surprised me was how quickly small daily habits changed my confidence. In the end, it is the learner's own effort that decides success."
    },
    {
     "prompt": "Write a persuasive paragraph encouraging students to speak English daily.",
     "model": "If you want to speak English fluently, you must use it every day. Even ten minutes of speaking aloud will train your mouth and mind together. Admittedly, you will make mistakes, but mistakes are evidence of learning, not failure. Start today, record your voice, and watch your confidence grow week by week."
    }
   ],
   "speaking": [
    {
     "prompt": "Debate: 'Social media does more harm than good.' Give your side with a counterargument.",
     "model": "I believe social media does more harm than good when it is used without limits. It steals time, weakens concentration and can damage self-confidence through comparison. Admittedly, it helps people stay connected and learn new skills. Nevertheless, for many young users, the harm outweighs the benefit unless they control their usage carefully."
    },
    {
     "prompt": "Give a one-minute speech on your biggest English-learning achievement.",
     "model": "My biggest achievement is speaking English at work without fear. A year ago, I avoided phone calls in English. Through daily practice and recording my voice, I gradually became confident. What matters most is that I never gave up. In a nutshell, small daily steps created a big change."
    },
    {
     "prompt": "Persuade your friend to join an English speaking club.",
     "model": "You should join our speaking club because practice with real people is the fastest way to fluency. Admittedly, the first day may feel uncomfortable, but everyone there is friendly and supportive. You will gain confidence, new friends and useful feedback. Come once and see for yourself."
    },
    {
     "prompt": "Summarise Chapter 5 in one minute: what have you learned?",
     "model": "In this chapter, I learned complex grammar, powerful vocabulary and fluent conversation skills. I also practised professional English for meetings and emails. Most importantly, I learned to present arguments with evidence and answer counterarguments. On the whole, I now feel ready for advanced English challenges."
    }
   ]
  }
 },
 {
  "level": 26,
  "title": "Advanced Grammar",
  "objectives": [
   "Inversion, cleft sentence ও participle clause ব্যবহার করে জোরালো ও পরিণত বাক্য গঠন করা",
   "Subjunctive ও mixed conditional দিয়ে কাল্পনিক, আনুষ্ঠানিক ও সূক্ষ্ম অর্থ প্রকাশ করা",
   "Nominalisation ও ellipsis দিয়ে academic writing-কে সংক্ষিপ্ত ও আনুষ্ঠানিক করা"
  ],
  "teacherLesson": "Advanced grammar মানে কঠিন শব্দ নয়, বরং একই কথা আরও নিখুঁতভাবে বলা। প্রথমত Inversion: Never, Rarely, Hardly, Not only দিয়ে বাক্য শুরু করলে auxiliary verb subject-এর আগে আসে — যেমন 'Never have I seen such dedication' (আমি কখনো এমন নিষ্ঠা দেখিনি)। দ্বিতীয়ত Cleft sentence দিয়ে কোনো অংশে জোর দেওয়া হয়: 'It was discipline that changed his life' — এখানে discipline-এর ওপর জোর। তৃতীয়ত Participle clause: 'Having finished the report, she left the office' — দুটি কাজ এক বাক্যে সংক্ষেপে। চতুর্থত Subjunctive আনুষ্ঠানিক প্রস্তাবে ব্যবহৃত হয়: 'I suggest that he be present' (be, is নয়)। পঞ্চমত Mixed conditional: অতীতের শর্তের বর্তমান ফল — 'If you had saved money, you would be relaxed now.' সবশেষে Nominalisation: verb-কে noun বানিয়ে academic ভঙ্গি আনা হয় — 'We decided' এর বদলে 'The decision was made'। এই কাঠামোগুলো আয়ত্ত করলে তোমার লেখা ও বলা দুটোই C1 স্তরের শোনাবে।",
  "vocabulary": [
   {
    "word": "albeit",
    "bangla": "যদিও",
    "type": "conjunction",
    "example": "The plan succeeded, albeit slowly.",
    "exampleBangla": "পরিকল্পনাটি সফল হয়েছিল, যদিও ধীরে ধীরে।",
    "pronunciation": "অলবি-ইট"
   },
   {
    "word": "henceforth",
    "bangla": "এখন থেকে",
    "type": "adverb",
    "example": "Henceforth, all reports will be submitted online.",
    "exampleBangla": "এখন থেকে সব রিপোর্ট অনলাইনে জমা দেওয়া হবে।",
    "pronunciation": "হেন্সফোর্থ"
   },
   {
    "word": "notwithstanding",
    "bangla": "সত্ত্বেও",
    "type": "preposition",
    "example": "Notwithstanding the rain, the match continued.",
    "exampleBangla": "বৃষ্টি সত্ত্বেও খেলা চলতে থাকে।",
    "pronunciation": "নটউইথস্ট্যান্ডিং"
   },
   {
    "word": "whereas",
    "bangla": "অথচ / যেখানে",
    "type": "conjunction",
    "example": "He prefers tea, whereas she prefers coffee.",
    "exampleBangla": "সে চা পছন্দ করে, অথচ সে (মেয়ে) কফি পছন্দ করে।",
    "pronunciation": "হোয়েয়ারঅ্যাজ"
   },
   {
    "word": "provided that",
    "bangla": "শর্তে যে",
    "type": "conjunction",
    "example": "You may leave early, provided that you finish the task.",
    "exampleBangla": "তুমি আগেই যেতে পারো, শর্ত হলো কাজটা শেষ করতে হবে।",
    "pronunciation": "প্রোভাইডেড দ্যাট"
   },
   {
    "word": "scarcely",
    "bangla": "প্রায় না / সবে মাত্র",
    "type": "adverb",
    "example": "Scarcely had he arrived when the meeting began.",
    "exampleBangla": "সে সবে পৌঁছেছিল, তখনই সভা শুরু হলো।",
    "pronunciation": "স্কেয়ার্সলি"
   },
   {
    "word": "lest",
    "bangla": "পাছে / যাতে না হয়",
    "type": "conjunction",
    "example": "Speak softly lest you wake the baby.",
    "exampleBangla": "আস্তে কথা বলো, পাছে বাচ্চাটা জেগে যায়।",
    "pronunciation": "লেস্ট"
   },
   {
    "word": "consequently",
    "bangla": "ফলস্বরূপ",
    "type": "adverb",
    "example": "He missed the bus; consequently, he was late.",
    "exampleBangla": "সে বাস মিস করল; ফলস্বরূপ সে দেরি করল।",
    "pronunciation": "কনসিকোয়েন্টলি"
   },
   {
    "word": "furthermore",
    "bangla": "তাছাড়া / অধিকন্তু",
    "type": "adverb",
    "example": "The house is spacious; furthermore, it is affordable.",
    "exampleBangla": "বাড়িটি প্রশস্ত; তাছাড়া এটি সাশ্রয়ী।",
    "pronunciation": "ফারদারমোর"
   },
   {
    "word": "nevertheless",
    "bangla": "তবুও",
    "type": "adverb",
    "example": "It was difficult; nevertheless, she succeeded.",
    "exampleBangla": "এটি কঠিন ছিল; তবুও সে সফল হয়েছিল।",
    "pronunciation": "নেভারদালেস"
   }
  ],
  "grammar": {
   "title": "Inversion, Cleft Sentences and Participle Clauses",
   "ruleBangla": "Never/Rarely/Hardly/Not only দিয়ে শুরু হলে auxiliary + subject + main verb হয়। Cleft: It is/was + জোরের অংশ + that/who + বাকি অংশ। Participle clause-এ একই subject হলে Having + past participle দিয়ে আগের কাজ বোঝানো হয়।",
   "examples": [
    {
     "en": "Rarely do we get such an opportunity.",
     "bn": "আমরা খুব কমই এমন সুযোগ পাই।"
    },
    {
     "en": "It was her honesty that impressed everyone.",
     "bn": "তার সততাই সবাইকে মুগ্ধ করেছিল।"
    },
    {
     "en": "Having completed his degree, he started a business.",
     "bn": "ডিগ্রি শেষ করে সে ব্যবসা শুরু করল।"
    },
    {
     "en": "Not only did he pass, but he also topped the class.",
     "bn": "সে শুধু পাসই করেনি, ক্লাসে প্রথমও হয়েছে।"
    }
   ],
   "pattern": "Rarely + auxiliary + subject · It is … that … · Having + past participle, …"
  },
  "listening": {
   "script": "Professor Rahman opened the lecture by asking a surprising question. Never before had the students heard such a bold claim about language. He explained that grammar is not a set of chains but a set of tools. What matters most, he said, is choosing the right structure for the right purpose. Having taught for twenty years, he knew exactly where learners struggle. He suggested that every student keep a notebook of complex sentences. If they had practised daily, their writing would be far stronger now. The students left the hall feeling that advanced grammar was finally within their reach.",
   "questions": [
    {
     "q": "What did Professor Rahman say grammar is?",
     "options": [
      "A set of tools",
      "A list of rules to memorise",
      "A test of memory",
      "A set of chains"
     ],
     "answer": 0
    },
    {
     "q": "What did he suggest every student do?",
     "options": [
      "Buy a dictionary",
      "Keep a notebook of complex sentences",
      "Avoid writing",
      "Memorise poems"
     ],
     "answer": 1
    },
    {
     "q": "How did the students feel at the end?",
     "options": [
      "Confused",
      "Bored",
      "That advanced grammar was within reach",
      "Angry"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "Explain in 6-8 sentences why advanced grammar matters, using at least one inversion and one cleft sentence.",
   "modelAnswer": "Advanced grammar matters because it lets us express precise meaning. Never before have learners had so many free resources, yet many still write simple, repetitive sentences. It is structure, not vocabulary alone, that makes writing sound mature. Having mastered inversion and cleft sentences, a learner can emphasise exactly what matters. Furthermore, formal structures are essential in exams and professional emails. Consequently, anyone who wants a high band score should practise these patterns daily.",
   "phrases": [
    "Never before have I...",
    "It is ... that makes the difference",
    "Having mastered..., I can...",
    "Furthermore, ... consequently..."
   ]
  },
  "reading": {
   "passage": "For decades, grammar was taught as a list of rules to be memorised and feared. Students copied sentences from textbooks, yet they rarely used those structures in real communication. Modern research, however, suggests a different approach. When learners notice patterns in meaningful texts, they remember them far longer than when they drill isolated rules. A student who reads a powerful speech, for example, naturally absorbs inversion and emphasis without being told their names. Nevertheless, explicit teaching still has value, provided that it is connected to real use. The most effective classrooms therefore combine both methods: they expose learners to rich language and then draw attention to its structure. What ultimately matters is not whether a student can name a rule, but whether they can use it accurately under pressure. Grammar, in this view, is not the enemy of fluency. It is the framework that allows fluency to become precise, persuasive and memorable in speech and writing alike for every serious learner today.",
   "questions": [
    {
     "q": "What does modern research suggest about learning grammar?",
     "options": [
      "Grammar should not be taught",
      "Drilling is the only method",
      "Memorising rules is best",
      "Noticing patterns in meaningful texts works better"
     ],
     "answer": 3
    },
    {
     "q": "According to the passage, explicit teaching is valuable when...",
     "options": [
      "it is connected to real use",
      "students fear it",
      "it is done silently",
      "it replaces reading"
     ],
     "answer": 0
    },
    {
     "q": "The writer's main conclusion is that grammar...",
     "options": [
      "is useless",
      "supports precise and persuasive fluency",
      "is only for exams",
      "blocks fluency"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "Write a paragraph (120-150 words) arguing that discipline is more important than talent. Use an inversion, a cleft sentence and a mixed conditional.",
   "modelAnswer": "Talent may open a door, but it is discipline that keeps a person inside the room. Rarely does a gifted student succeed without regular practice, whereas an average learner who works daily steadily improves. If many talented people had trained consistently, they would be at the top of their fields now. Having observed both types of students, I believe habits defeat gifts in the long run. Furthermore, discipline can be built by anyone, while talent is largely a matter of birth. Consequently, schools should praise effort as much as ability, lest learners give up too early."
  },
  "quiz": [
   {
    "q": "Choose the correct inversion: 'Never ___ such a beautiful place.'",
    "options": [
     "did I saw",
     "I have seen",
     "have I seen",
     "I seen"
    ],
    "answer": 2
   },
   {
    "q": "Which is a cleft sentence?",
    "options": [
     "She winning the prize.",
     "The prize was won.",
     "She won the prize.",
     "It was she who won the prize."
    ],
    "answer": 3
   },
   {
    "q": "'I suggest that he ___ present.'",
    "options": [
     "be",
     "was",
     "being",
     "is"
    ],
    "answer": 0
   },
   {
    "q": "'If you had studied, you ___ confident now.'",
    "options": [
     "would have been yesterday",
     "would be",
     "will be",
     "are"
    ],
    "answer": 1
   },
   {
    "q": "Which word means 'তবুও'?",
    "options": [
     "scarcely",
     "furthermore",
     "nevertheless",
     "henceforth"
    ],
    "answer": 2
   },
   {
    "q": "'Having finished lunch, ___' — correct ending:",
    "options": [
     "the table was cleaned by him",
     "lunch was over",
     "the plate was washed",
     "he washed the plate"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Inversion-এ Never/Rarely-এর পর auxiliary আগে আসে: Never have I...",
   "Cleft sentence (It was...that...) দিয়ে নির্দিষ্ট অংশে জোর দেওয়া হয়",
   "Subjunctive-এ suggest/insist-এর পর base verb: I suggest that he be...",
   "Mixed conditional: If + had done, would be + now (অতীত শর্ত, বর্তমান ফল)"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the Bangla meaning of 'albeit'?",
     "options": [
      "যদিও",
      "এখন থেকে",
      "অথচ / যেখানে",
      "প্রায় না / সবে মাত্র"
     ],
     "answer": 0
    },
    {
     "q": "What is the Bangla meaning of 'henceforth'?",
     "options": [
      "সত্ত্বেও",
      "এখন থেকে",
      "শর্তে যে",
      "পাছে / যাতে না হয়"
     ],
     "answer": 1
    },
    {
     "q": "What is the Bangla meaning of 'notwithstanding'?",
     "options": [
      "অথচ / যেখানে",
      "প্রায় না / সবে মাত্র",
      "সত্ত্বেও",
      "ফলস্বরূপ"
     ],
     "answer": 2
    },
    {
     "q": "What is the Bangla meaning of 'whereas'?",
     "options": [
      "শর্তে যে",
      "পাছে / যাতে না হয়",
      "তাছাড়া / অধিকন্তু",
      "অথচ / যেখানে"
     ],
     "answer": 3
    },
    {
     "q": "What is the Bangla meaning of 'provided that'?",
     "options": [
      "শর্তে যে",
      "প্রায় না / সবে মাত্র",
      "ফলস্বরূপ",
      "তবুও"
     ],
     "answer": 0
    },
    {
     "q": "What is the Bangla meaning of 'scarcely'?",
     "options": [
      "পাছে / যাতে না হয়",
      "প্রায় না / সবে মাত্র",
      "তাছাড়া / অধিকন্তু",
      "যদিও"
     ],
     "answer": 1
    },
    {
     "q": "What is the Bangla meaning of 'lest'?",
     "options": [
      "ফলস্বরূপ",
      "তবুও",
      "পাছে / যাতে না হয়",
      "এখন থেকে"
     ],
     "answer": 2
    },
    {
     "q": "What is the Bangla meaning of 'consequently'?",
     "options": [
      "তাছাড়া / অধিকন্তু",
      "যদিও",
      "সত্ত্বেও",
      "ফলস্বরূপ"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "Hardly ___ the office when it rained.",
     "options": [
      "had he left",
      "he had leave",
      "did he left",
      "he left"
     ],
     "answer": 0
    },
    {
     "q": "Not only ___ hard, but she also helps others.",
     "options": [
      "she works",
      "does she work",
      "she does work",
      "works she"
     ],
     "answer": 1
    },
    {
     "q": "It was in Dhaka ___ he was born.",
     "options": [
      "when",
      "where",
      "that",
      "which"
     ],
     "answer": 2
    },
    {
     "q": "What I need ___ a clear plan.",
     "options": [
      "were",
      "be",
      "are",
      "is"
     ],
     "answer": 3
    },
    {
     "q": "The committee insisted that the report ___ revised.",
     "options": [
      "be",
      "was being",
      "are",
      "is"
     ],
     "answer": 0
    },
    {
     "q": "If she had taken the job, she ___ in London now.",
     "options": [
      "would have lived yesterday",
      "would live",
      "will live",
      "lives"
     ],
     "answer": 1
    },
    {
     "q": "___ the instructions, he began the test.",
     "options": [
      "To reading",
      "Read",
      "Having read",
      "Reads"
     ],
     "answer": 2
    },
    {
     "q": "No sooner had we sat down ___ the phone rang.",
     "options": [
      "then",
      "that",
      "when",
      "than"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "A speaker says: 'Rarely do prices fall so fast.' What does it mean?",
     "options": [
      "Prices seldom fall so fast",
      "Prices never fall",
      "Prices will fall",
      "Prices often fall fast"
     ],
     "answer": 0
    },
    {
     "q": "In 'It was the teacher who helped me', emphasis is on...",
     "options": [
      "helped",
      "the teacher",
      "the past",
      "me"
     ],
     "answer": 1
    },
    {
     "q": "Which sentence is formal subjunctive?",
     "options": [
      "Suggest he is going.",
      "I suggest he goes.",
      "I suggest that he go.",
      "He goes I suggest."
     ],
     "answer": 2
    },
    {
     "q": "'Having eaten, she rested.' Which happened first?",
     "options": [
      "Both together",
      "Neither",
      "Resting",
      "Eating"
     ],
     "answer": 3
    },
    {
     "q": "Speaker: 'If I had saved, I would be rich now.' The speaker...",
     "options": [
      "did not save in the past",
      "will save tomorrow",
      "saved a lot",
      "is rich now"
     ],
     "answer": 0
    },
    {
     "q": "Which connector shows result?",
     "options": [
      "whereas",
      "consequently",
      "lest",
      "albeit"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'Scarcely had the train left when he arrived.' He arrived...",
     "options": [
      "the next day",
      "long before departure",
      "just after the train left",
      "on the train"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'The shop is small; nevertheless, it is profitable.' The shop...",
     "options": [
      "is large",
      "is closed",
      "loses money",
      "makes profit despite being small"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'Provided that you pay, you may enter.' Entry depends on...",
     "options": [
      "payment",
      "age",
      "weather",
      "time"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'What surprised us was his calmness.' Emphasis is on...",
     "options": [
      "surprise",
      "his calmness",
      "the past",
      "us"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'He spoke quietly lest he disturb others.' Why quietly?",
     "options": [
      "To impress others",
      "To be heard",
      "So as not to disturb others",
      "Because he was ill"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write 4-5 sentences about a memorable teacher using one inversion and one cleft sentence.",
     "model": "Never have I met a teacher so patient as Mr Karim. It was his encouragement that kept me going when I wanted to quit. Having explained a topic once, he would gladly explain it again. Rarely did he raise his voice, yet the whole class listened. Consequently, his lessons remain with me to this day."
    },
    {
     "prompt": "Rewrite formally: 'We decided to postpone the meeting because many members were absent.' Use nominalisation.",
     "model": "The decision to postpone the meeting was made owing to the absence of many members."
    },
    {
     "prompt": "Write a formal suggestion to your manager about flexible working hours, using subjunctive.",
     "model": "I suggest that the company introduce flexible working hours for all departments. It is essential that every employee be given the option to start between eight and ten. Having reviewed recent productivity data, I believe this change would improve both morale and output."
    },
    {
     "prompt": "Write 4 sentences contrasting city and village life using whereas and nevertheless.",
     "model": "City life offers more jobs, whereas village life offers peace and clean air. Cities are noisy; nevertheless, many people prefer their convenience. Villages lack hospitals, whereas cities lack open space. Ultimately, the better choice depends on one's priorities."
    }
   ],
   "speaking": [
    {
     "prompt": "Speak for one minute: Is talent or hard work more important? Use an inversion.",
     "model": "Rarely does talent alone lead to lasting success. It is hard work that turns ability into achievement. Having watched many students, I have seen average learners overtake gifted ones through daily practice. If talented people had trained consistently, they would dominate every field, but many do not. Therefore, I believe hard work matters more."
    },
    {
     "prompt": "Describe a difficult decision you made, using a participle clause.",
     "model": "Having considered all the options, I decided to change my career. It was not an easy choice, but it was the right one. Never before had I taken such a risk, yet I felt calm once I decided."
    },
    {
     "prompt": "Give formal advice to a junior colleague using subjunctive structures.",
     "model": "I suggest that you arrive early and that you be prepared for every meeting. It is important that you listen carefully before you speak. Having built a good reputation, you will find that opportunities come to you."
    },
    {
     "prompt": "Explain a rule in your workplace using provided that and lest.",
     "model": "You may work from home, provided that you attend the morning meeting online. Please inform your manager in advance lest your absence cause confusion. Furthermore, all reports must be submitted by Friday."
    }
   ]
  }
 },
 {
  "level": 27,
  "title": "Vocabulary Legend",
  "objectives": [
   "Academic ও advanced শব্দ অর্থ, collocation ও সূক্ষ্ম পার্থক্যসহ আয়ত্ত করা",
   "Synonym-এর nuance বুঝে সঠিক প্রসঙ্গে সঠিক শব্দ বাছাই করা",
   "নতুন শব্দ নিজের বাক্য, লেখা ও বলায় স্বাভাবিকভাবে ব্যবহার করা"
  ],
  "teacherLesson": "Vocabulary Legend হওয়া মানে হাজার শব্দ মুখস্থ করা নয়; মানে প্রতিটি শব্দের অর্থ, সঙ্গী শব্দ (collocation) ও মেজাজ (connotation) জানা। যেমন 'cheap' আর 'affordable' দুটোই সস্তা, কিন্তু affordable ইতিবাচক, cheap কখনো নিম্নমানের ইঙ্গিত দেয়। 'Meticulous' মানে খুঁটিনাটিতে যত্নশীল, শুধু careful নয়। শেখার সেরা পদ্ধতি: শব্দটাকে একটি ছবি বা ঘটনার সঙ্গে জোড়া, তারপর নিজের জীবনের বাক্যে ব্যবহার করা। যেমন 'ephemeral' (ক্ষণস্থায়ী) মনে রাখো ভোরের শিশির দিয়ে। প্রতিদিন ১০টি শব্দ গভীরভাবে শেখা ১০০টি শব্দ উপর-উপর পড়ার চেয়ে ভালো। পড়ার সময় অজানা শব্দের অর্থ প্রসঙ্গ থেকে অনুমান করো, তারপর অভিধানে যাচাই করো। লেখায় একই শব্দ বারবার না এনে precise synonym ব্যবহার করলে তোমার English পরিণত শোনাবে।",
  "vocabulary": [
   {
    "word": "meticulous",
    "bangla": "খুঁটিনাটিতে অত্যন্ত যত্নশীল",
    "type": "adjective",
    "example": "She is meticulous about checking every figure.",
    "exampleBangla": "সে প্রতিটি সংখ্যা যাচাইয়ে অত্যন্ত যত্নশীল।",
    "pronunciation": "মেটিকিউলাস"
   },
   {
    "word": "ambiguous",
    "bangla": "দ্ব্যর্থক / অস্পষ্ট",
    "type": "adjective",
    "example": "His answer was ambiguous, so nobody was sure.",
    "exampleBangla": "তার উত্তরটি দ্ব্যর্থক ছিল, তাই কেউ নিশ্চিত ছিল না।",
    "pronunciation": "অ্যামবিগিউয়াস"
   },
   {
    "word": "ephemeral",
    "bangla": "ক্ষণস্থায়ী",
    "type": "adjective",
    "example": "Fame on social media is often ephemeral.",
    "exampleBangla": "সামাজিক মাধ্যমে খ্যাতি প্রায়ই ক্ষণস্থায়ী।",
    "pronunciation": "ইফেমেরাল"
   },
   {
    "word": "ubiquitous",
    "bangla": "সর্বত্র বিরাজমান",
    "type": "adjective",
    "example": "Smartphones have become ubiquitous in Bangladesh.",
    "exampleBangla": "বাংলাদেশে স্মার্টফোন সর্বত্র বিরাজমান হয়ে গেছে।",
    "pronunciation": "ইউবিকুইটাস"
   },
   {
    "word": "pragmatic",
    "bangla": "বাস্তববাদী / ব্যবহারিক",
    "type": "adjective",
    "example": "We need a pragmatic solution, not a perfect theory.",
    "exampleBangla": "আমাদের দরকার বাস্তবসম্মত সমাধান, নিখুঁত তত্ত্ব নয়।",
    "pronunciation": "প্র্যাগম্যাটিক"
   },
   {
    "word": "scrutinise",
    "bangla": "খুঁটিয়ে পরীক্ষা করা",
    "type": "verb",
    "example": "The auditor will scrutinise every transaction.",
    "exampleBangla": "নিরীক্ষক প্রতিটি লেনদেন খুঁটিয়ে পরীক্ষা করবেন।",
    "pronunciation": "স্ক্রুটিনাইজ"
   },
   {
    "word": "alleviate",
    "bangla": "লাঘব করা / কমানো",
    "type": "verb",
    "example": "This medicine will alleviate your pain.",
    "exampleBangla": "এই ওষুধটি তোমার ব্যথা লাঘব করবে।",
    "pronunciation": "অ্যালিভিয়েট"
   },
   {
    "word": "deteriorate",
    "bangla": "অবনতি হওয়া",
    "type": "verb",
    "example": "Without maintenance, the road will deteriorate.",
    "exampleBangla": "রক্ষণাবেক্ষণ ছাড়া রাস্তাটির অবস্থা খারাপ হবে।",
    "pronunciation": "ডিটিরিয়োরেট"
   },
   {
    "word": "profound",
    "bangla": "গভীর / সুদূরপ্রসারী",
    "type": "adjective",
    "example": "The book had a profound effect on me.",
    "exampleBangla": "বইটি আমার ওপর গভীর প্রভাব ফেলেছিল।",
    "pronunciation": "প্রোফাউন্ড"
   },
   {
    "word": "versatile",
    "bangla": "বহুমুখী প্রতিভার",
    "type": "adjective",
    "example": "He is a versatile player who can bat and bowl.",
    "exampleBangla": "সে একজন বহুমুখী খেলোয়াড় যে ব্যাট ও বল দুটোই করতে পারে।",
    "pronunciation": "ভার্সাটাইল"
   }
  ],
  "grammar": {
   "title": "Word Formation: Prefixes, Suffixes and Collocations",
   "ruleBangla": "Prefix অর্থ বদলায় (un-, re-, mis-, over-), suffix শব্দের শ্রেণি বদলায় (decide→decision, happy→happiness)। Collocation হলো স্বাভাবিক শব্দজুটি: make a decision, heavy rain, deeply concerned — এগুলো মুখস্থ জুটি হিসেবে শিখতে হয়।",
   "examples": [
    {
     "en": "It is impossible to undo the damage.",
     "bn": "ক্ষতিটি ফিরিয়ে নেওয়া অসম্ভব।"
    },
    {
     "en": "She made a wise decision after deep thought.",
     "bn": "গভীর চিন্তার পর সে বুদ্ধিমানের মতো সিদ্ধান্ত নিল।"
    },
    {
     "en": "Heavy rain caused severe flooding.",
     "bn": "প্রবল বৃষ্টিতে মারাত্মক বন্যা হয়েছিল।"
    },
    {
     "en": "His happiness was obvious to everyone.",
     "bn": "তার আনন্দ সবার কাছে স্পষ্ট ছিল।"
    }
   ],
   "pattern": "un-/re-/pre- + word · word + -ness/-tion/-ful/-less · make/take/do + noun"
  },
  "listening": {
   "script": "Dr Farhana told her students that vocabulary is power. A precise word, she said, can replace a whole clumsy sentence. She warned them against memorising long lists without context. Instead, she asked them to notice how words travel together in real texts. For example, we say heavy rain, not strong rain. She also explained that some words carry feelings, so cheap and affordable are not identical. Her students began keeping a personal word diary with their own examples. Within three months, their essays sounded noticeably more mature and confident.",
   "questions": [
    {
     "q": "What did Dr Farhana warn against?",
     "options": [
      "Memorising lists without context",
      "Writing essays",
      "Using a dictionary",
      "Reading books"
     ],
     "answer": 0
    },
    {
     "q": "Which collocation is correct according to the talk?",
     "options": [
      "strong rain",
      "heavy rain",
      "big rain",
      "hard rain"
     ],
     "answer": 1
    },
    {
     "q": "What did students keep?",
     "options": [
      "A diary of dreams",
      "A grammar book",
      "A personal word diary",
      "A list of rules"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "Talk about three advanced words you have learned recently. Explain each meaning and give your own example.",
   "modelAnswer": "Recently I learned three useful words. The first is meticulous, which means extremely careful about details; my manager is meticulous about checking every report. The second is ephemeral, meaning lasting a very short time; online fame is ephemeral, so we should build real skills. The third is pragmatic, meaning practical; a pragmatic leader solves problems instead of only discussing theory. Using these words makes my English sound more precise and mature.",
   "phrases": [
    "A precise word for this is...",
    "It means..., for example...",
    "Unlike..., this word suggests...",
    "I use this word when..."
   ]
  },
  "reading": {
   "passage": "Every year, thousands of learners memorise long vocabulary lists, yet many of them cannot use those words in a single natural sentence. The problem is not effort but method. Words learned in isolation fade quickly because the brain stores them without connections. Research in language learning shows that we remember vocabulary best when we meet it in meaningful contexts, notice its partner words, and then produce it ourselves. A learner who reads about a meticulous surgeon, writes a sentence about a meticulous teacher, and later describes their own meticulous habits has built three bridges to the same word. Such depth beats shallow breadth. Ten words mastered completely will serve a speaker better than a hundred words half-known. Moreover, precise vocabulary changes how others judge us: the person who chooses exactly the right word sounds thoughtful, educated and trustworthy. Vocabulary, therefore, is not decoration added to language. It is the very material from which clear thought is built, sentence by sentence, day by day.",
   "questions": [
    {
     "q": "Why do words learned in isolation fade?",
     "options": [
      "Teachers dislike them",
      "They are never tested",
      "They are too long",
      "The brain stores them without connections"
     ],
     "answer": 3
    },
    {
     "q": "What does the writer say beats shallow breadth?",
     "options": [
      "Depth of learning",
      "Longer lists",
      "Louder practice",
      "Speed"
     ],
     "answer": 0
    },
    {
     "q": "Precise vocabulary makes a speaker sound...",
     "options": [
      "arrogant",
      "thoughtful, educated and trustworthy",
      "foreign",
      "slow"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "Write a paragraph (120-150 words) about the importance of learning vocabulary deeply, using at least five words from this level.",
   "modelAnswer": "Learning vocabulary deeply has a profound effect on communication. A meticulous learner does not merely collect words; they scrutinise how each word behaves in real sentences. Such a pragmatic approach may seem slow, but its results are not ephemeral. When words are learned with their collocations, they become ubiquitous in the learner's own speech and writing. Ambiguous expressions are replaced by precise ones, and misunderstandings are alleviated. In contrast, shallow memorisation deteriorates within weeks. Therefore, anyone who wishes to become versatile in English should master fewer words completely rather than many words superficially."
  },
  "quiz": [
   {
    "q": "Which word means 'ক্ষণস্থায়ী'?",
    "options": [
     "profound",
     "ubiquitous",
     "ephemeral",
     "versatile"
    ],
    "answer": 2
   },
   {
    "q": "Choose the correct collocation:",
    "options": [
     "do a decision",
     "take a decisioning",
     "build a decide",
     "make a decision"
    ],
    "answer": 3
   },
   {
    "q": "'Scrutinise' means:",
    "options": [
     "examine closely",
     "celebrate",
     "hide",
     "ignore"
    ],
    "answer": 0
   },
   {
    "q": "Which prefix means 'again'?",
    "options": [
     "un-",
     "re-",
     "mis-",
     "over-"
    ],
    "answer": 1
   },
   {
    "q": "'Affordable' sounds more ___ than 'cheap'.",
    "options": [
     "old",
     "negative",
     "positive",
     "rude"
    ],
    "answer": 2
   },
   {
    "q": "A versatile person can...",
    "options": [
     "never learn",
     "speak loudly",
     "do only one thing",
     "do many different things well"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "শব্দ শুধু অর্থ নয় — collocation ও connotation-সহ শিখতে হয়",
   "প্রতিদিন ১০টি শব্দ গভীরভাবে > ১০০টি শব্দ উপর-উপর",
   "নিজের জীবনের বাক্যে ব্যবহার করলেই শব্দ স্থায়ী হয়",
   "Prefix অর্থ বদলায়, suffix শব্দের শ্রেণি বদলায়"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the Bangla meaning of 'meticulous'?",
     "options": [
      "খুঁটিনাটিতে অত্যন্ত যত্নশীল",
      "দ্ব্যর্থক / অস্পষ্ট",
      "সর্বত্র বিরাজমান",
      "খুঁটিয়ে পরীক্ষা করা"
     ],
     "answer": 0
    },
    {
     "q": "What is the Bangla meaning of 'ambiguous'?",
     "options": [
      "ক্ষণস্থায়ী",
      "দ্ব্যর্থক / অস্পষ্ট",
      "বাস্তববাদী / ব্যবহারিক",
      "লাঘব করা / কমানো"
     ],
     "answer": 1
    },
    {
     "q": "What is the Bangla meaning of 'ephemeral'?",
     "options": [
      "সর্বত্র বিরাজমান",
      "খুঁটিয়ে পরীক্ষা করা",
      "ক্ষণস্থায়ী",
      "অবনতি হওয়া"
     ],
     "answer": 2
    },
    {
     "q": "What is the Bangla meaning of 'ubiquitous'?",
     "options": [
      "বাস্তববাদী / ব্যবহারিক",
      "লাঘব করা / কমানো",
      "গভীর / সুদূরপ্রসারী",
      "সর্বত্র বিরাজমান"
     ],
     "answer": 3
    },
    {
     "q": "What is the Bangla meaning of 'pragmatic'?",
     "options": [
      "বাস্তববাদী / ব্যবহারিক",
      "খুঁটিয়ে পরীক্ষা করা",
      "অবনতি হওয়া",
      "বহুমুখী প্রতিভার"
     ],
     "answer": 0
    },
    {
     "q": "What is the Bangla meaning of 'scrutinise'?",
     "options": [
      "লাঘব করা / কমানো",
      "খুঁটিয়ে পরীক্ষা করা",
      "গভীর / সুদূরপ্রসারী",
      "খুঁটিনাটিতে অত্যন্ত যত্নশীল"
     ],
     "answer": 1
    },
    {
     "q": "What is the Bangla meaning of 'alleviate'?",
     "options": [
      "অবনতি হওয়া",
      "বহুমুখী প্রতিভার",
      "লাঘব করা / কমানো",
      "দ্ব্যর্থক / অস্পষ্ট"
     ],
     "answer": 2
    },
    {
     "q": "What is the Bangla meaning of 'deteriorate'?",
     "options": [
      "গভীর / সুদূরপ্রসারী",
      "খুঁটিনাটিতে অত্যন্ত যত্নশীল",
      "ক্ষণস্থায়ী",
      "অবনতি হওয়া"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "The noun form of 'decide' is:",
     "options": [
      "decision",
      "decidedly",
      "decidering",
      "decisive"
     ],
     "answer": 0
    },
    {
     "q": "Which is correct?",
     "options": [
      "thick rain",
      "heavy rain",
      "strong rain",
      "big rain"
     ],
     "answer": 1
    },
    {
     "q": "'Misunderstand' contains the prefix meaning:",
     "options": [
      "not",
      "again",
      "wrongly",
      "too much"
     ],
     "answer": 2
    },
    {
     "q": "Choose the adjective form of 'care':",
     "options": [
      "carefully",
      "caringly",
      "carement",
      "careful"
     ],
     "answer": 3
    },
    {
     "q": "We say 'deeply ___' :",
     "options": [
      "concerned",
      "rain",
      "decision",
      "happying"
     ],
     "answer": 0
    },
    {
     "q": "The opposite of 'possible' with a prefix is:",
     "options": [
      "repossible",
      "impossible",
      "mispossible",
      "overpossible"
     ],
     "answer": 1
    },
    {
     "q": "Which pair is a natural collocation?",
     "options": [
      "take homeworking",
      "make homework",
      "do homework",
      "build homework"
     ],
     "answer": 2
    },
    {
     "q": "'Happiness' is formed from 'happy' by adding:",
     "options": [
      "nothing",
      "a verb",
      "a prefix",
      "a suffix"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "Speaker: 'His instructions were ambiguous.' Listeners probably felt:",
     "options": [
      "unsure",
      "happy",
      "angry",
      "certain"
     ],
     "answer": 0
    },
    {
     "q": "Speaker: 'The pain was alleviated.' The pain:",
     "options": [
      "increased",
      "decreased",
      "stayed",
      "moved"
     ],
     "answer": 1
    },
    {
     "q": "Speaker: 'Phones are ubiquitous here.' Phones are:",
     "options": [
      "banned",
      "rare",
      "everywhere",
      "expensive"
     ],
     "answer": 2
    },
    {
     "q": "Speaker: 'She is meticulous.' She is:",
     "options": [
      "very fast",
      "very quiet",
      "careless",
      "very careful with details"
     ],
     "answer": 3
    },
    {
     "q": "Speaker: 'The road deteriorated.' The road became:",
     "options": [
      "worse",
      "wider",
      "shorter",
      "better"
     ],
     "answer": 0
    },
    {
     "q": "Speaker: 'A pragmatic plan' is a plan that is:",
     "options": [
      "theoretical",
      "practical",
      "expensive",
      "secret"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'His fame proved ephemeral.' His fame:",
     "options": [
      "was deserved",
      "lasted forever",
      "lasted a short time",
      "grew slowly"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'The effect was profound.' The effect was:",
     "options": [
      "funny",
      "delayed",
      "small",
      "deep and strong"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'A versatile singer' can:",
     "options": [
      "sing many styles",
      "not sing",
      "sing loudly only",
      "sing one song"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'Auditors scrutinised the accounts.' They:",
     "options": [
      "ignored them",
      "examined them closely",
      "burned them",
      "published them"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'The answer remained ambiguous.' The answer was:",
     "options": [
      "wrong",
      "clear",
      "unclear / two-meaning",
      "long"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Use meticulous, ephemeral and pragmatic in three original sentences.",
     "model": "My father is meticulous about keeping records. Social media fame is ephemeral, so I focus on skills. A pragmatic student plans revision instead of panicking before exams."
    },
    {
     "prompt": "Write 4 sentences about your city using ubiquitous, deteriorate and alleviate.",
     "model": "Mobile phones are ubiquitous in my city. Some old buildings have deteriorated badly. New parks will alleviate the lack of green space. Life here is busy but full of opportunity."
    },
    {
     "prompt": "Explain the difference between cheap and affordable with examples.",
     "model": "Cheap can suggest low quality, as in a cheap plastic toy that breaks quickly. Affordable sounds positive, as in affordable housing for young families. Both refer to low price, but their feelings differ."
    },
    {
     "prompt": "Write a short paragraph praising a versatile person you know.",
     "model": "My elder brother is truly versatile. He can repair a computer, cook a full meal and teach mathematics with patience. Whatever the problem, he finds a pragmatic solution. His versatility inspires our whole family."
    }
   ],
   "speaking": [
    {
     "prompt": "Describe your study habits using meticulous and pragmatic.",
     "model": "I am meticulous about my study routine. I keep a pragmatic plan: two hours daily, with revision every Friday. This system has had a profound effect on my results."
    },
    {
     "prompt": "Talk about something ephemeral in modern life.",
     "model": "Online trends are ephemeral. A song may be ubiquitous this week and forgotten the next. That is why I invest in skills that last."
    },
    {
     "prompt": "Describe a problem in your area and how to alleviate it.",
     "model": "Traffic congestion is a serious problem in my area. Better buses would alleviate it, and wider footpaths would help pedestrians. Without action, the situation will deteriorate further."
    },
    {
     "prompt": "Explain why precise vocabulary matters in a job interview.",
     "model": "Precise vocabulary makes a candidate sound thoughtful and confident. Ambiguous answers create doubt, whereas clear words build trust. A versatile vocabulary also helps us adapt to different questions."
    }
   ]
  }
 },
 {
  "level": 28,
  "title": "Critical Reading",
  "objectives": [
   "লেখকের মূল দাবি, প্রমাণ ও যুক্তির দুর্বলতা শনাক্ত করা",
   "Inference, tone ও bias বুঝে লাইনের বাইরের অর্থ পড়া",
   "তথ্য যাচাই করে বিশ্বাসযোগ্য উৎস আলাদা করা"
  ],
  "teacherLesson": "Critical reading মানে শুধু পড়া নয়, প্রশ্ন করে পড়া। প্রথম প্রশ্ন: লেখকের মূল দাবি (claim) কী? দ্বিতীয়: প্রমাণ (evidence) কি যথেষ্ট ও বিশ্বাসযোগ্য (credible)? তৃতীয়: লেখক কি কোনো পক্ষপাত (bias) লুকাচ্ছেন? Inference হলো সরাসরি না বলা অর্থ বোঝা — যেমন 'The room fell silent' থেকে বোঝা যায় সবাই অবাক। Tone বোঝা যায় শব্দচয়ন থেকে: 'regime' আর 'government' একই জিনিস হলেও মেজাজ আলাদা। Fallacy হলো যুক্তির ভুল, যেমন একজন বিখ্যাত ব্যক্তি বলেছেন বলেই সত্য ধরে নেওয়া। ভালো পাঠক concede করে — অর্থাৎ প্রতিপক্ষের যুক্তির ভালো দিক স্বীকার করে তারপর refute করে। প্রতিটি লেখা পড়ার সময় জিজ্ঞেস করো: কে লিখেছে, কেন লিখেছে, প্রমাণ কোথায়? এই তিন প্রশ্নই তোমাকে গুজব ও ভুয়া খবর থেকে বাঁচাবে।",
  "vocabulary": [
   {
    "word": "infer",
    "bangla": "অনুমান করে বোঝা",
    "type": "verb",
    "example": "From his smile, we can infer that he is pleased.",
    "exampleBangla": "তার হাসি থেকে আমরা অনুমান করতে পারি সে খুশি।",
    "pronunciation": "ইনফার"
   },
   {
    "word": "imply",
    "bangla": "ইঙ্গিত করা",
    "type": "verb",
    "example": "Her silence seemed to imply disagreement.",
    "exampleBangla": "তার নীরবতা অসম্মতির ইঙ্গিত দিচ্ছিল বলে মনে হলো।",
    "pronunciation": "ইমপ্লাই"
   },
   {
    "word": "premise",
    "bangla": "মূল ধারণা / ভিত্তি",
    "type": "noun",
    "example": "The argument rests on a false premise.",
    "exampleBangla": "যুক্তিটি একটি ভুল ধারণার ওপর দাঁড়িয়ে আছে।",
    "pronunciation": "প্রেমিস"
   },
   {
    "word": "fallacy",
    "bangla": "যুক্তির ভুল ধারণা",
    "type": "noun",
    "example": "Believing famous people are always right is a fallacy.",
    "exampleBangla": "বিখ্যাত ব্যক্তিরা সবসময় ঠিক — এটা ভাবা একটি যুক্তির ভুল।",
    "pronunciation": "ফ্যালাসি"
   },
   {
    "word": "corroborate",
    "bangla": "সমর্থনকারী প্রমাণ দেওয়া",
    "type": "verb",
    "example": "Witnesses corroborated her story.",
    "exampleBangla": "সাক্ষীরা তার বক্তব্যকে সমর্থন করলেন।",
    "pronunciation": "করোবোরেট"
   },
   {
    "word": "refute",
    "bangla": "খণ্ডন করা",
    "type": "verb",
    "example": "He refuted the claim with clear data.",
    "exampleBangla": "তিনি স্পষ্ট তথ্য দিয়ে দাবিটি খণ্ডন করলেন।",
    "pronunciation": "রিফিউট"
   },
   {
    "word": "concede",
    "bangla": "স্বীকার করা (প্রতিপক্ষের যুক্তি)",
    "type": "verb",
    "example": "She conceded that the plan had some merit.",
    "exampleBangla": "তিনি স্বীকার করলেন পরিকল্পনাটির কিছু গুণ আছে।",
    "pronunciation": "কনসিড"
   },
   {
    "word": "nuanced",
    "bangla": "সূক্ষ্ম পার্থক্যসম্পন্ন",
    "type": "adjective",
    "example": "We need a nuanced discussion, not slogans.",
    "exampleBangla": "আমাদের দরকার সূক্ষ্ম আলোচনা, স্লোগান নয়।",
    "pronunciation": "নিউয়ান্সড"
   },
   {
    "word": "subjective",
    "bangla": "ব্যক্তিগত মতামতনির্ভর",
    "type": "adjective",
    "example": "Beauty is subjective; opinions differ.",
    "exampleBangla": "সৌন্দর্য ব্যক্তিগত মতামতের বিষয়; মত ভিন্ন হয়।",
    "pronunciation": "সাবজেক্টিভ"
   },
   {
    "word": "credible",
    "bangla": "বিশ্বাসযোগ্য",
    "type": "adjective",
    "example": "Only share news from credible sources.",
    "exampleBangla": "শুধু বিশ্বাসযোগ্য উৎস থেকে খবর শেয়ার করো।",
    "pronunciation": "ক্রেডিবল"
   }
  ],
  "grammar": {
   "title": "Reporting Verbs and Hedging Language",
   "ruleBangla": "Academic লেখায় দাবি নরম করতে hedging ব্যবহৃত হয়: may, might, tends to, suggests that। Reporting verb বেছে নেওয়ায় লেখকের মনোভাব বোঝা যায়: claim (সন্দেহ), demonstrate (শক্ত প্রমাণ), admit (অনিচ্ছায় স্বীকার)।",
   "examples": [
    {
     "en": "The data suggests that exercise improves memory.",
     "bn": "তথ্য ইঙ্গিত করে ব্যায়াম স্মৃতিশক্তি বাড়ায়।"
    },
    {
     "en": "He claimed to be innocent, but evidence proved otherwise.",
     "bn": "সে নিজেকে নির্দোষ দাবি করল, কিন্তু প্রমাণ উল্টোটা দেখাল।"
    },
    {
     "en": "Regular reading tends to expand vocabulary.",
     "bn": "নিয়মিত পড়া শব্দভাণ্ডার বাড়াতে সাহায্য করে।"
    },
    {
     "en": "The study demonstrates a clear link between sleep and learning.",
     "bn": "গবেষণাটি ঘুম ও শেখার মধ্যে স্পষ্ট সম্পর্ক প্রমাণ করে।"
    }
   ],
   "pattern": "suggest/argue/claim that … · It may/might be that … (hedging)"
  },
  "listening": {
   "script": "In today's media lesson, Ms Tanvir showed two headlines about the same event. One called the protest peaceful, while the other called it chaotic. She asked the class which words carried judgement rather than fact. Students noticed that each writer had selected different details to support a different impression. Ms Tanvir explained that this selection is where bias often hides. She taught them to look for credible sources and corroborating evidence. By the end, the class agreed that reading critically is a form of self-defence. Nobody, she said, should outsource their thinking to a headline.",
   "questions": [
    {
     "q": "What differed between the two headlines?",
     "options": [
      "The judgement words used",
      "The language",
      "The length",
      "The date"
     ],
     "answer": 0
    },
    {
     "q": "Where does bias often hide, according to Ms Tanvir?",
     "options": [
      "In photographs",
      "In the selection of details",
      "In headlines only",
      "In advertisements"
     ],
     "answer": 1
    },
    {
     "q": "Critical reading is described as...",
     "options": [
      "a waste of time",
      "a hobby",
      "a form of self-defence",
      "a school subject only"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "Analyse a news headline or advertisement critically: claim, evidence, bias and your conclusion.",
   "modelAnswer": "Yesterday I saw a headline claiming that one drink could make students brilliant overnight. The claim was bold, but the evidence was only one student's story. The advertisement implied that hard work was unnecessary, which is a fallacy. A credible source would show research with many participants, not a single example. I concede the drink may help concentration slightly, but the headline exaggerated. Therefore, I would not share it without checking reliable sources first.",
   "phrases": [
    "The writer claims that..., but the evidence...",
    "This implies..., although it is not stated directly",
    "I concede..., nevertheless...",
    "A credible source would..."
   ]
  },
  "reading": {
   "passage": "In an age of endless information, the scarcest skill is not finding answers but judging them. Every day, confident voices compete for our attention, each armed with statistics, stories and slogans. Yet confidence is not evidence. A claim repeated a thousand times remains only a claim until it is supported by credible data and open to challenge. Critical readers therefore ask uncomfortable questions. Who produced this information, and what do they gain if I believe it? Does the evidence actually support the conclusion, or merely decorate it? Are opposing views presented fairly, or mocked and dismissed? Such questions do not make us cynical; they make us free. The cynic rejects everything, but the critical thinker weighs everything. Schools that teach this distinction produce citizens who cannot be easily manipulated by rumour, advertising or propaganda. Reading, in this sense, is never passive. It is an active conversation between the writer's mind and the reader's judgement, and the reader must always have the final word.",
   "questions": [
    {
     "q": "According to the passage, confidence is not...",
     "options": [
      "information",
      "a skill",
      "attention",
      "evidence"
     ],
     "answer": 3
    },
    {
     "q": "How does a critical thinker differ from a cynic?",
     "options": [
      "The critical thinker weighs everything; the cynic rejects everything",
      "Both reject everything",
      "Neither asks questions",
      "The cynic weighs everything"
     ],
     "answer": 0
    },
    {
     "q": "The final word in reading belongs to...",
     "options": [
      "the writer",
      "the reader's judgement",
      "the advertiser",
      "the statistic"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "Write an opinion paragraph (120-150 words): Should students be taught to question news and social media? Use claim, evidence and concession.",
   "modelAnswer": "Students must be taught to question news and social media, because information without judgement is dangerous. Every day, false stories spread faster than corrections, and many young people share them without checking credible sources. Admittedly, questioning everything takes time, and not every headline is a lie. Nevertheless, a few simple habits — checking the source, looking for corroborating evidence and noticing emotional language — can prevent serious mistakes. Schools that teach critical reading produce citizens who think independently rather than follow crowds. In a world where attention is sold to advertisers, the ability to infer, doubt and verify is not a luxury; it is a necessity for every learner."
  },
  "quiz": [
   {
    "q": "To infer means to...",
    "options": [
     "forget",
     "copy exactly",
     "understand what is not directly stated",
     "shout"
    ],
    "answer": 2
   },
   {
    "q": "Which is a fallacy?",
    "options": [
     "Checking sources",
     "Asking questions",
     "Using data",
     "Believing something because a celebrity said it"
    ],
    "answer": 3
   },
   {
    "q": "'Credible' means:",
    "options": [
     "believable / trustworthy",
     "expensive",
     "recent",
     "loud"
    ],
    "answer": 0
   },
   {
    "q": "Hedging language includes:",
    "options": [
     "always, never",
     "may, tends to, suggests",
     "must, certainly",
     "everyone knows"
    ],
    "answer": 1
   },
   {
    "q": "To refute a claim is to...",
    "options": [
     "praise it",
     "repeat it",
     "prove it wrong",
     "hide it"
    ],
    "answer": 2
   },
   {
    "q": "Bias is best detected by examining...",
    "options": [
     "page number",
     "author's photo",
     "font size",
     "word choice and selected details"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "প্রতিটি লেখায় জিজ্ঞেস করো: কে লিখেছে, কেন, প্রমাণ কোথায়?",
   "Inference = সরাসরি না বলা অর্থ; tone বোঝা যায় শব্দচয়নে",
   "Hedging (may, suggests) দাবিকে সতর্ক ও academic করে",
   "Concede করে তারপর refute করলে যুক্তি শক্তিশালী হয়"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the Bangla meaning of 'infer'?",
     "options": [
      "অনুমান করে বোঝা",
      "ইঙ্গিত করা",
      "যুক্তির ভুল ধারণা",
      "খণ্ডন করা"
     ],
     "answer": 0
    },
    {
     "q": "What is the Bangla meaning of 'imply'?",
     "options": [
      "মূল ধারণা / ভিত্তি",
      "ইঙ্গিত করা",
      "সমর্থনকারী প্রমাণ দেওয়া",
      "স্বীকার করা (প্রতিপক্ষের যুক্তি)"
     ],
     "answer": 1
    },
    {
     "q": "What is the Bangla meaning of 'premise'?",
     "options": [
      "যুক্তির ভুল ধারণা",
      "খণ্ডন করা",
      "মূল ধারণা / ভিত্তি",
      "সূক্ষ্ম পার্থক্যসম্পন্ন"
     ],
     "answer": 2
    },
    {
     "q": "What is the Bangla meaning of 'fallacy'?",
     "options": [
      "সমর্থনকারী প্রমাণ দেওয়া",
      "স্বীকার করা (প্রতিপক্ষের যুক্তি)",
      "ব্যক্তিগত মতামতনির্ভর",
      "যুক্তির ভুল ধারণা"
     ],
     "answer": 3
    },
    {
     "q": "What is the Bangla meaning of 'corroborate'?",
     "options": [
      "সমর্থনকারী প্রমাণ দেওয়া",
      "খণ্ডন করা",
      "সূক্ষ্ম পার্থক্যসম্পন্ন",
      "বিশ্বাসযোগ্য"
     ],
     "answer": 0
    },
    {
     "q": "What is the Bangla meaning of 'refute'?",
     "options": [
      "স্বীকার করা (প্রতিপক্ষের যুক্তি)",
      "খণ্ডন করা",
      "ব্যক্তিগত মতামতনির্ভর",
      "অনুমান করে বোঝা"
     ],
     "answer": 1
    },
    {
     "q": "What is the Bangla meaning of 'concede'?",
     "options": [
      "সূক্ষ্ম পার্থক্যসম্পন্ন",
      "বিশ্বাসযোগ্য",
      "স্বীকার করা (প্রতিপক্ষের যুক্তি)",
      "ইঙ্গিত করা"
     ],
     "answer": 2
    },
    {
     "q": "What is the Bangla meaning of 'nuanced'?",
     "options": [
      "ব্যক্তিগত মতামতনির্ভর",
      "অনুমান করে বোঝা",
      "মূল ধারণা / ভিত্তি",
      "সূক্ষ্ম পার্থক্যসম্পন্ন"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "Which sentence uses hedging?",
     "options": [
      "Exercise may improve memory.",
      "Exercise is magic.",
      "Everyone must exercise.",
      "Exercise always cures everything."
     ],
     "answer": 0
    },
    {
     "q": "'He claimed...' suggests the writer...",
     "options": [
      "fully believes him",
      "may doubt him",
      "admires him",
      "copied him"
     ],
     "answer": 1
    },
    {
     "q": "Choose the reporting verb for strong proof:",
     "options": [
      "whisper",
      "claim",
      "demonstrate",
      "guess"
     ],
     "answer": 2
    },
    {
     "q": "Which is subjective?",
     "options": [
      "Dhaka is a capital.",
      "Two plus two is four.",
      "Water boils at 100°C.",
      "This is the most beautiful song ever."
     ],
     "answer": 3
    },
    {
     "q": "'The data suggests that...' is used to:",
     "options": [
      "present a cautious conclusion",
      "ask a question",
      "give an order",
      "shout a fact"
     ],
     "answer": 0
    },
    {
     "q": "Which word shows concession?",
     "options": [
      "Obviously",
      "Admittedly",
      "Certainly",
      "Never"
     ],
     "answer": 1
    },
    {
     "q": "A premise is:",
     "options": [
      "an example",
      "a conclusion",
      "the basic idea an argument rests on",
      "a headline"
     ],
     "answer": 2
    },
    {
     "q": "'Tends to' expresses:",
     "options": [
      "a command",
      "the past",
      "certainty",
      "a general pattern"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "Speaker: 'The headline implied the minister was guilty.' The headline:",
     "options": [
      "suggested guilt without stating it",
      "praised him",
      "ignored him",
      "proved guilt"
     ],
     "answer": 0
    },
    {
     "q": "Speaker: 'Witnesses corroborated the report.' The report was:",
     "options": [
      "contradicted",
      "supported by witnesses",
      "deleted",
      "doubted"
     ],
     "answer": 1
    },
    {
     "q": "Speaker: 'She conceded the point.' She:",
     "options": [
      "left",
      "denied it",
      "admitted it was partly right",
      "shouted"
     ],
     "answer": 2
    },
    {
     "q": "Speaker: 'That is a subjective judgement.' It is based on:",
     "options": [
      "law",
      "data",
      "measurement",
      "personal opinion"
     ],
     "answer": 3
    },
    {
     "q": "Speaker: 'We need a nuanced view.' We need a view that is:",
     "options": [
      "sensitive to fine differences",
      "angry",
      "short",
      "simple and loud"
     ],
     "answer": 0
    },
    {
     "q": "Speaker: 'He refuted the accusation with records.' He:",
     "options": [
      "accepted it",
      "proved it wrong",
      "hid records",
      "repeated it"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'The so-called expert offered no evidence.' The writer's tone is:",
     "options": [
      "grateful",
      "admiring",
      "sceptical",
      "neutral"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'Prices soared after the announcement.' We can infer prices:",
     "options": [
      "stayed",
      "were banned",
      "fell",
      "rose sharply"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'Admittedly, the plan is costly; however, it will save lives.' The writer:",
     "options": [
      "concedes cost but supports the plan",
      "ignores cost",
      "wrote the plan",
      "rejects the plan"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'Everyone knows this brand is best.' This is weak because it relies on:",
     "options": [
      "data",
      "popular belief without evidence",
      "research",
      "law"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'The study of 10,000 patients demonstrates...' This evidence is:",
     "options": [
      "a fallacy",
      "weak",
      "stronger due to large sample",
      "subjective"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write 4-5 sentences critically analysing an advertisement you have seen.",
     "model": "An advertisement claimed that a fairness cream would guarantee success in life. The claim had no credible evidence, only smiling models. It implied that skin colour determines worth, which is both false and harmful. I concede that presentation matters in interviews, but confidence and skill matter far more. Therefore, the advertisement should not be believed."
    },
    {
     "prompt": "Write a paragraph beginning: 'Confidence is not evidence...'",
     "model": "Confidence is not evidence. A speaker may sound certain while offering no data at all. Critical listeners ask for sources, samples and corroborating reports. Only then can a claim be trusted."
    },
    {
     "prompt": "Concede and refute: 'Online learning is useless because there is no teacher in the room.'",
     "model": "Admittedly, online learning lacks the warmth of a physical classroom. Nevertheless, recorded lessons, live discussions and instant feedback can be highly effective. Many students learn better at their own pace, so calling it useless is an exaggeration."
    },
    {
     "prompt": "Write 4 sentences explaining how you check whether news is credible.",
     "model": "First, I check who published the news and whether the source is credible. Then I look for the same story in other reliable outlets. I also examine emotional words that may imply bias. Only after corroboration do I share it."
    }
   ],
   "speaking": [
    {
     "prompt": "Argue for or against: Social media does more harm than good. Concede one point.",
     "model": "Social media connects families across the world, and I concede that benefit is real. Nevertheless, misinformation, addiction and comparison harm mental health daily. A nuanced view is that the tool is powerful, so regulation and critical reading are essential."
    },
    {
     "prompt": "Explain a fallacy you often hear, with an example.",
     "model": "A common fallacy is believing something because many people share it. For example, a false remedy may go viral, but popularity is not evidence. We must check credible medical sources before believing."
    },
    {
     "prompt": "Describe how tone changes meaning: 'government' vs 'regime'.",
     "model": "Both words can refer to rulers, but their tone differs. Government sounds neutral, whereas regime implies illegitimacy and oppression. Critical readers notice such word choices because they reveal the writer's attitude."
    },
    {
     "prompt": "Summarise a text you read recently and give your judgement of its evidence.",
     "model": "I recently read an article claiming that reading ten minutes daily improves memory. The writer cited a study of two thousand adults, which made the claim credible. I concede correlation is not proof, but the evidence was presented fairly."
    }
   ]
  }
 },
 {
  "level": 29,
  "title": "Public Speaking",
  "objectives": [
   "শক্তিশালী hook, গল্প ও স্পষ্ট কাঠামো দিয়ে বক্তৃতা সাজানো",
   "কণ্ঠ, বিরতি, চোখের যোগাযোগ ও অঙ্গভঙ্গি নিয়ন্ত্রণ করা",
   "প্রশ্নোত্তর ও আপত্তি আত্মবিশ্বাসের সঙ্গে সামলানো"
  ],
  "teacherLesson": "Public speaking-এর ভয় প্রায় সবারই থাকে; পার্থক্য হলো প্রস্তুতি। ভালো বক্তৃতার কাঠামো তিন ভাগে: hook (প্রথম ৩০ সেকেন্ডে মনোযোগ), body (২-৩টি মূল পয়েন্ট, প্রতিটির সঙ্গে গল্প বা উদাহরণ), closing (একটি মনে রাখার মতো লাইন ও আহ্বান)। Rhetorical question শ্রোতাকে ভাবায়: 'What would you do if...?' Anecdote অর্থাৎ ছোট ব্যক্তিগত গল্প তথ্যের চেয়ে বেশি মনে থাকে। Delivery-তে pause হলো অস্ত্র — গুরুত্বপূর্ণ কথার আগে-পরে থামো। কণ্ঠের projection মানে চিৎকার নয়, পেছনের সারি পর্যন্ত স্পষ্ট পৌঁছানো। চোখের যোগাযোগ একজনের দিকে ৩-৫ সেকেন্ড করে ঘোরাও। মুখস্থ না করে মূল পয়েন্টের কার্ড রাখো, যাতে স্বাভাবিক শোনায়। প্রশ্ন এলে আগে ধন্যবাদ দাও, তারপর সংক্ষেপে উত্তর দাও; না জানলে সত্যভাবে বলো পরে জানাবে। মনে রাখো: শ্রোতা তোমার পক্ষে, তারা তোমার সাফল্যই চায়।",
  "vocabulary": [
   {
    "word": "articulate",
    "bangla": "স্পষ্টভাবে প্রকাশ করা",
    "type": "verb",
    "example": "She can articulate complex ideas simply.",
    "exampleBangla": "তিনি জটিল ধারণা সহজভাবে প্রকাশ করতে পারেন।",
    "pronunciation": "আর্টিকিউলেট"
   },
   {
    "word": "eloquent",
    "bangla": "বাগ্মী / সুবক্তা",
    "type": "adjective",
    "example": "He gave an eloquent speech on education.",
    "exampleBangla": "তিনি শিক্ষা নিয়ে একটি বাগ্মী বক্তৃতা দিলেন।",
    "pronunciation": "এলোকোয়েন্ট"
   },
   {
    "word": "captivate",
    "bangla": "মুগ্ধ করা",
    "type": "verb",
    "example": "Her story captivated the whole audience.",
    "exampleBangla": "তার গল্প পুরো শ্রোতাদের মুগ্ধ করেছিল।",
    "pronunciation": "ক্যাপ্টিভেট"
   },
   {
    "word": "resonate",
    "bangla": "মনে গভীরভাবে সাড়া জাগানো",
    "type": "verb",
    "example": "His message resonated with young people.",
    "exampleBangla": "তার বার্তা তরুণদের মনে গভীর সাড়া জাগিয়েছিল।",
    "pronunciation": "রেজোনেট"
   },
   {
    "word": "compelling",
    "bangla": "আকর্ষণীয় ও বিশ্বাসযোগ্য",
    "type": "adjective",
    "example": "She presented a compelling argument.",
    "exampleBangla": "তিনি একটি আকর্ষণীয় ও বিশ্বাসযোগ্য যুক্তি উপস্থাপন করলেন।",
    "pronunciation": "কম্পেলিং"
   },
   {
    "word": "anecdote",
    "bangla": "ছোট ব্যক্তিগত গল্প",
    "type": "noun",
    "example": "He began with an anecdote from his childhood.",
    "exampleBangla": "তিনি শৈশবের একটি ছোট গল্প দিয়ে শুরু করলেন।",
    "pronunciation": "অ্যানেকডোট"
   },
   {
    "word": "emphatic",
    "bangla": "জোরালো",
    "type": "adjective",
    "example": "Her answer was an emphatic yes.",
    "exampleBangla": "তার উত্তর ছিল জোরালো হ্যাঁ।",
    "pronunciation": "এমফ্যাটিক"
   },
   {
    "word": "posture",
    "bangla": "শরীরের ভঙ্গি",
    "type": "noun",
    "example": "Good posture makes a speaker look confident.",
    "exampleBangla": "ভালো শরীরের ভঙ্গি বক্তাকে আত্মবিশ্বাসী দেখায়।",
    "pronunciation": "পসচার"
   },
   {
    "word": "concise",
    "bangla": "সংক্ষিপ্ত ও স্পষ্ট",
    "type": "adjective",
    "example": "Keep your introduction concise.",
    "exampleBangla": "তোমার ভূমিকা সংক্ষিপ্ত ও স্পষ্ট রাখো।",
    "pronunciation": "কনসাইস"
   },
   {
    "word": "authentic",
    "bangla": "খাঁটি / আন্তরিক",
    "type": "adjective",
    "example": "Audiences trust an authentic speaker.",
    "exampleBangla": "শ্রোতারা আন্তরিক বক্তাকে বিশ্বাস করে।",
    "pronunciation": "অথেন্টিক"
   }
  ],
  "grammar": {
   "title": "Rhetorical Devices: Repetition, Triads and Rhetorical Questions",
   "ruleBangla": "Repetition জোর তৈরি করে (We can, we must, we will)। Triad অর্থাৎ তিনের তালিকা মনে থাকে সহজে (clear, concise, compelling)। Rhetorical question উত্তর চায় না, ভাবায়। Parallel structure: একই কাঠামোর পুনরাবৃত্তি বক্তৃতাকে ছন্দ দেয়।",
   "examples": [
    {
     "en": "We came to learn, we came to grow, we came to lead.",
     "bn": "আমরা এসেছি শিখতে, বেড়ে উঠতে, নেতৃত্ব দিতে।"
    },
    {
     "en": "What if failure is simply the first step to success?",
     "bn": "ব্যর্থতা যদি সাফল্যের প্রথম ধাপই হয়, তাহলে?"
    },
    {
     "en": "A great speech is clear, concise and compelling.",
     "bn": "একটি মহান বক্তৃতা স্পষ্ট, সংক্ষিপ্ত ও আকর্ষণীয় হয়।"
    },
    {
     "en": "Ask not what your team can do for you; ask what you can do for your team.",
     "bn": "দল তোমার জন্য কী করতে পারে তা নয়, তুমি দলের জন্য কী করতে পারো তা ভাবো।"
    }
   ],
   "pattern": "We came to …, we came to … (triad) · Why should we …? (rhetorical question)"
  },
  "listening": {
   "script": "When Ayesha was invited to speak at her college, her hands trembled with fear. She remembered her teacher's advice: begin with a story, not an apology. So she opened with an anecdote about failing her first English test. The audience laughed, relaxed, and leaned forward to listen. She spoke slowly, paused before key points, and looked at different faces. Her message was simple: confidence is built, not born. By the end, students were nodding and taking notes. Afterwards, many thanked her, saying her honesty had resonated with them deeply.",
   "questions": [
    {
     "q": "How did Ayesha begin her speech?",
     "options": [
      "With a personal anecdote",
      "With statistics",
      "With a song",
      "With an apology"
     ],
     "answer": 0
    },
    {
     "q": "What was her main message?",
     "options": [
      "Confidence is born",
      "Confidence is built, not born",
      "Tests are easy",
      "Speaking is scary"
     ],
     "answer": 1
    },
    {
     "q": "Why did the audience thank her?",
     "options": [
      "She gave gifts",
      "She finished early",
      "Her honesty resonated with them",
      "She spoke quickly"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "Deliver a 1-minute motivational speech opening for students who fear speaking English. Use a hook, an anecdote and a triad.",
   "modelAnswer": "Let me ask you a question: what if your fear is not a weakness, but a sign that you care? Two years ago, I froze in front of my class and forgot every English word I knew. That night, I promised myself one thing — small practice, every single day. Today I stand before you, still learning, but no longer silent. Remember this: be brave, be consistent, be authentic. Your voice deserves to be heard, and your story deserves to be told. So let us begin, together, one sentence at a time.",
   "phrases": [
    "Let me ask you a question...",
    "Two years ago, I...",
    "Be brave, be consistent, be authentic",
    "Your voice deserves to be heard"
   ]
  },
  "reading": {
   "passage": "The fear of public speaking is so common that many people rank it above the fear of heights, spiders or even death. Yet the speakers we admire were rarely born confident. History's great orators rehearsed obsessively, studied their audiences and revised their words until every sentence earned its place. What separates them from nervous beginners is not talent but preparation joined with purpose. A speaker who knows exactly why they are speaking can survive a forgotten line, a broken microphone or a restless crowd. Techniques matter, of course: a strong opening, vivid stories, deliberate pauses and honest eye contact all help a message land. But technique without sincerity feels like performance, and audiences detect performance instantly. The most compelling speakers therefore speak as themselves, only more clearly. They respect the audience's time, they make one message unforgettable, and they end with an invitation to act. Confidence, in the end, is not the absence of fear. It is the decision that the message matters more than the fear.",
   "questions": [
    {
     "q": "What separates great speakers from beginners?",
     "options": [
      "Loud voices",
      "Expensive clothes",
      "Talent",
      "Preparation joined with purpose"
     ],
     "answer": 3
    },
    {
     "q": "Audiences instantly detect...",
     "options": [
      "performance without sincerity",
      "pauses",
      "stories",
      "preparation"
     ],
     "answer": 0
    },
    {
     "q": "Confidence is defined as...",
     "options": [
      "absence of fear",
      "deciding the message matters more than fear",
      "speaking fast",
      "memorising everything"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "Write the opening and closing of a speech (120-150 words) for a school farewell programme.",
   "modelAnswer": "Honourable teachers and my dear friends, let me begin with a memory. On my first day at this school, I stood at the gate, too nervous to enter. A senior student smiled and said, 'You belong here.' That single sentence changed everything. Today, as we leave, I realise this school gave us more than lessons; it gave us courage, friendship and character. We came as children, we grew as learners, and we leave as leaders of our own futures. Wherever life takes us, let us carry these values with pride. Thank you for believing in us — we will make you proud."
  },
  "quiz": [
   {
    "q": "A rhetorical question is used to...",
    "options": [
     "introduce a guest",
     "get a written answer",
     "make the audience think",
     "end a speech"
    ],
    "answer": 2
   },
   {
    "q": "Which is a triad?",
    "options": [
     "very clear",
     "clearly",
     "clear and concise",
     "clear, concise and compelling"
    ],
    "answer": 3
   },
   {
    "q": "An anecdote is...",
    "options": [
     "a short personal story",
     "a joke book",
     "a rule",
     "a statistic"
    ],
    "answer": 0
   },
   {
    "q": "'Captivate' means:",
    "options": [
     "bore",
     "fascinate / hold attention",
     "interrupt",
     "forget"
    ],
    "answer": 1
   },
   {
    "q": "A good pause in speaking helps to...",
    "options": [
     "end early",
     "waste time",
     "emphasise key points",
     "hide mistakes only"
    ],
    "answer": 2
   },
   {
    "q": "Projection means:",
    "options": [
     "speaking fast",
     "using slides",
     "shouting",
     "voice reaching the back clearly"
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Hook প্রথম ৩০ সেকেন্ডে — গল্প বা প্রশ্ন দিয়ে শুরু করো, ক্ষমা চেয়ে নয়",
   "Triad ও repetition বক্তৃতাকে মনে রাখার মতো করে",
   "Pause, eye contact ও posture — delivery-র তিন স্তম্ভ",
   "মুখস্থ নয়, মূল পয়েন্টের কার্ড; আন্তরিকতাই শ্রোতার আস্থা"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the Bangla meaning of 'articulate'?",
     "options": [
      "স্পষ্টভাবে প্রকাশ করা",
      "বাগ্মী / সুবক্তা",
      "মনে গভীরভাবে সাড়া জাগানো",
      "ছোট ব্যক্তিগত গল্প"
     ],
     "answer": 0
    },
    {
     "q": "What is the Bangla meaning of 'eloquent'?",
     "options": [
      "মুগ্ধ করা",
      "বাগ্মী / সুবক্তা",
      "আকর্ষণীয় ও বিশ্বাসযোগ্য",
      "জোরালো"
     ],
     "answer": 1
    },
    {
     "q": "What is the Bangla meaning of 'captivate'?",
     "options": [
      "মনে গভীরভাবে সাড়া জাগানো",
      "ছোট ব্যক্তিগত গল্প",
      "মুগ্ধ করা",
      "শরীরের ভঙ্গি"
     ],
     "answer": 2
    },
    {
     "q": "What is the Bangla meaning of 'resonate'?",
     "options": [
      "আকর্ষণীয় ও বিশ্বাসযোগ্য",
      "জোরালো",
      "সংক্ষিপ্ত ও স্পষ্ট",
      "মনে গভীরভাবে সাড়া জাগানো"
     ],
     "answer": 3
    },
    {
     "q": "What is the Bangla meaning of 'compelling'?",
     "options": [
      "আকর্ষণীয় ও বিশ্বাসযোগ্য",
      "ছোট ব্যক্তিগত গল্প",
      "শরীরের ভঙ্গি",
      "খাঁটি / আন্তরিক"
     ],
     "answer": 0
    },
    {
     "q": "What is the Bangla meaning of 'anecdote'?",
     "options": [
      "জোরালো",
      "ছোট ব্যক্তিগত গল্প",
      "সংক্ষিপ্ত ও স্পষ্ট",
      "স্পষ্টভাবে প্রকাশ করা"
     ],
     "answer": 1
    },
    {
     "q": "What is the Bangla meaning of 'emphatic'?",
     "options": [
      "শরীরের ভঙ্গি",
      "খাঁটি / আন্তরিক",
      "জোরালো",
      "বাগ্মী / সুবক্তা"
     ],
     "answer": 2
    },
    {
     "q": "What is the Bangla meaning of 'posture'?",
     "options": [
      "সংক্ষিপ্ত ও স্পষ্ট",
      "স্পষ্টভাবে প্রকাশ করা",
      "মুগ্ধ করা",
      "শরীরের ভঙ্গি"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "Which uses parallel structure?",
     "options": [
      "We came to learn, to grow, to lead.",
      "We came learning, grew, leadership.",
      "Learn, growing, lead us.",
      "We learn, we grew, leading."
     ],
     "answer": 0
    },
    {
     "q": "Choose the rhetorical question:",
     "options": [
      "What time is it?",
      "Who does not want a better future?",
      "Where is the hall?",
      "How many chairs?"
     ],
     "answer": 1
    },
    {
     "q": "Which opening is a hook?",
     "options": [
      "Thank you, bye.",
      "Sorry, I am nervous.",
      "Imagine a world without fear.",
      "My name is long."
     ],
     "answer": 2
    },
    {
     "q": "'Clear, concise and compelling' is an example of:",
     "options": [
      "hedging",
      "inversion",
      "a fallacy",
      "a triad"
     ],
     "answer": 3
    },
    {
     "q": "Repetition in speeches mainly creates:",
     "options": [
      "emphasis and rhythm",
      "silence",
      "length",
      "confusion"
     ],
     "answer": 0
    },
    {
     "q": "Which closing invites action?",
     "options": [
      "That is all.",
      "Let us start today, together.",
      "I forgot my lines.",
      "The end, maybe."
     ],
     "answer": 1
    },
    {
     "q": "An emphatic answer is:",
     "options": [
      "late",
      "weak",
      "strong and forceful",
      "silent"
     ],
     "answer": 2
    },
    {
     "q": "To articulate an idea is to:",
     "options": [
      "repeat it loudly",
      "write it secretly",
      "hide it",
      "express it clearly"
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "Speaker: 'Her words resonated with the crowd.' The crowd:",
     "options": [
      "felt deeply connected",
      "left early",
      "laughed only",
      "ignored her"
     ],
     "answer": 0
    },
    {
     "q": "Speaker begins: 'What if we dared to try?' This is:",
     "options": [
      "a real question needing data",
      "a rhetorical hook",
      "an apology",
      "a closing"
     ],
     "answer": 1
    },
    {
     "q": "Speaker: 'Be honest, be kind, be brave.' This device is:",
     "options": [
      "hedging",
      "a premise",
      "a triad",
      "a fallacy"
     ],
     "answer": 2
    },
    {
     "q": "Speaker pauses long before the final line. The pause:",
     "options": [
      "ends the speech",
      "is rude",
      "shows forgetting only",
      "builds emphasis"
     ],
     "answer": 3
    },
    {
     "q": "Speaker: 'His argument was compelling.' It was:",
     "options": [
      "convincing and attractive",
      "short",
      "loud",
      "boring"
     ],
     "answer": 0
    },
    {
     "q": "Speaker tells a childhood story first. She is using:",
     "options": [
      "statistics",
      "an anecdote",
      "a triad",
      "inversion"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'She captivated the hall within a minute.' The audience was:",
     "options": [
      "sleeping",
      "bored",
      "completely engaged",
      "leaving"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'Keep it concise.' The speech should be:",
     "options": [
      "loud",
      "emotional",
      "long",
      "brief and clear"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'An authentic speaker admits mistakes.' Authentic means:",
     "options": [
      "genuine and sincere",
      "famous",
      "fast",
      "perfect"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'Good posture signals confidence.' Posture refers to:",
     "options": [
      "voice",
      "body position",
      "slides",
      "clothing"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'He is an eloquent debater.' He speaks:",
     "options": [
      "in writing",
      "rarely",
      "fluently and persuasively",
      "quietly only"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write a speech opening with a rhetorical question and an anecdote.",
     "model": "What if one sentence could change your life? Mine did. When I was twelve, my teacher wrote 'You can do it' on my notebook, and I have carried those words ever since."
    },
    {
     "prompt": "Write a closing paragraph for a speech on saving water, with a call to action.",
     "model": "Water is life, and every drop we waste is borrowed from our children. Let us repair leaks, reuse wisely and teach others. Start today, in your own home, and together we will protect our future."
    },
    {
     "prompt": "Write three parallel lines for a motivational poster.",
     "model": "Dream boldly. Work honestly. Rise together."
    },
    {
     "prompt": "Write a 4-sentence introduction of a guest speaker, concise and warm.",
     "model": "It is my honour to introduce Dr Rahman, a teacher, author and mentor to thousands. His eloquent talks have captivated audiences across the country. Please join me in welcoming him warmly."
    }
   ],
   "speaking": [
    {
     "prompt": "Give a 1-minute speech: Why students should read books daily.",
     "model": "Let me ask you: what if ten minutes a day could change your mind? Reading builds vocabulary, sharpens thinking and opens new worlds. I began with one page nightly, and within a year books became my best teachers. Be curious, be consistent, be a reader — your future self will thank you."
    },
    {
     "prompt": "Introduce yourself to a new audience in 4-5 sentences, authentically.",
     "model": "Good morning everyone. I am Ayan, a learner who once feared speaking English. I am still improving, and that is exactly why I am here. I believe honest effort beats perfect talent, and I look forward to learning with you."
    },
    {
     "prompt": "Handle a tough question: 'Why should we trust your plan?' Answer calmly.",
     "model": "Thank you for that important question. Our plan is based on tested data, not promises, and we have prepared for the main risks. I concede no plan is perfect, but ours is practical, transparent and open to your feedback."
    },
    {
     "prompt": "Deliver a short speech thanking your teachers.",
     "model": "Honourable teachers, you gave us knowledge, but more importantly, you gave us belief. When we doubted ourselves, you stood beside us. We came as students, we leave as confident young people. Thank you for every lesson, every correction and every encouragement."
    }
   ]
  }
 },
 {
  "level": 30,
  "title": "Ultimate English Master",
  "objectives": [
   "সব skill সমন্বয় করে C1 স্তরের নির্ভুল ও প্রভাবশালী English ব্যবহার করা",
   "জটিল বিষয়ে যুক্তি, বিশ্লেষণ ও উপস্থাপনা আত্মবিশ্বাসের সঙ্গে করা",
   "আজীবন শেখার নিজস্ব ব্যবস্থা গড়ে mastery ধরে রাখা"
  ],
  "teacherLesson": "Ultimate mastery মানে সব জানা নয়; মানে যেকোনো পরিস্থিতিতে স্পষ্ট, সঠিক ও প্রভাবশালীভাবে নিজেকে প্রকাশ করা। এই স্তরে grammar, vocabulary, reading, listening, speaking ও writing আলাদা বিষয় থাকে না — একসঙ্গে কাজ করে। তুমি একটি জটিল লেখা পড়ে তার যুক্তি বিশ্লেষণ করতে পারো, তারপর সেই বিষয়ে বক্তৃতা দিতে ও প্রবন্ধ লিখতে পারো। Precision এখন তোমার অভ্যাস: সঠিক শব্দ, সঠিক কাঠামো, সঠিক সুর। তবু mastery কোনো শেষবিন্দু নয়; ভাষা জীবন্ত, তাই প্রতিদিন পড়া, শোনা ও লেখার ব্যবস্থা রাখতে হয়। ভুলকে এখন তুমি শত্রু নয়, তথ্য হিসেবে দেখো। নিজের অগ্রগতি মাপো: মাসে একবার রেকর্ডিং, প্রবন্ধ ও শব্দভাণ্ডার যাচাই করো। অন্যদের শেখালে নিজের শেখা আরও গভীর হয়। এই level শেষ করা মানে তুমি আর শুধু learner নও — তুমি English-এর একজন স্বাধীন ব্যবহারকারী, যে নিজের কণ্ঠ নিজেই গড়তে পারে।",
  "vocabulary": [
   {
    "word": "mastery",
    "bangla": "পূর্ণ দক্ষতা / আয়ত্ত",
    "type": "noun",
    "example": "Mastery comes from years of deliberate practice.",
    "exampleBangla": "পূর্ণ দক্ষতা আসে বছরের পর বছর সচেতন অনুশীলন থেকে।",
    "pronunciation": "মাস্টারি"
   },
   {
    "word": "articulate",
    "bangla": "স্পষ্ট ও যুক্তিপূর্ণভাবে প্রকাশক্ষম",
    "type": "adjective",
    "example": "She is an articulate defender of human rights.",
    "exampleBangla": "তিনি মানবাধিকারের একজন স্পষ্টভাষী রক্ষক।",
    "pronunciation": "আর্টিকিউলেট"
   },
   {
    "word": "synthesise",
    "bangla": "সমন্বয় করে নতুন ধারণা গঠন করা",
    "type": "verb",
    "example": "A good essay synthesises several viewpoints.",
    "exampleBangla": "একটি ভালো প্রবন্ধ একাধিক দৃষ্টিভঙ্গিকে সমন্বয় করে।",
    "pronunciation": "সিনথেসাইজ"
   },
   {
    "word": "discern",
    "bangla": "বিবেচনা করে পার্থক্য বোঝা",
    "type": "verb",
    "example": "Critical readers discern fact from opinion.",
    "exampleBangla": "সমালোচনামূলক পাঠক তথ্য ও মতামতের পার্থক্য বোঝেন।",
    "pronunciation": "ডিসার্ন"
   },
   {
    "word": "eloquence",
    "bangla": "বাগ্মিতা",
    "type": "noun",
    "example": "His eloquence moved the entire assembly.",
    "exampleBangla": "তার বাগ্মিতা পুরো সভাকে অভিভূত করেছিল।",
    "pronunciation": "এলোকোয়েন্স"
   },
   {
    "word": "rigorous",
    "bangla": "কঠোর ও পুঙ্খানুপুঙ্খ",
    "type": "adjective",
    "example": "The programme demands rigorous daily practice.",
    "exampleBangla": "কর্মসূচিটিতে কঠোর দৈনিক অনুশীলন প্রয়োজন।",
    "pronunciation": "রিগোরাস"
   },
   {
    "word": "autonomous",
    "bangla": "স্বনির্ভর / স্বাধীন",
    "type": "adjective",
    "example": "An autonomous learner sets their own goals.",
    "exampleBangla": "একজন স্বনির্ভর শিক্ষার্থী নিজের লক্ষ্য নিজে ঠিক করে।",
    "pronunciation": "অটোনোমাস"
   },
   {
    "word": "nuance",
    "bangla": "সূক্ষ্ম অর্থপার্থক্য",
    "type": "noun",
    "example": "Translation often loses the nuance of a poem.",
    "exampleBangla": "অনুবাদে প্রায়ই কবিতার সূক্ষ্ম অর্থ হারিয়ে যায়।",
    "pronunciation": "নিউয়ান্স"
   },
   {
    "word": "perseverance",
    "bangla": "অধ্যবসায়",
    "type": "noun",
    "example": "Perseverance, not luck, built her career.",
    "exampleBangla": "ভাগ্য নয়, অধ্যবসায়ই তার ক্যারিয়ার গড়েছে।",
    "pronunciation": "পারসিভিয়ারেন্স"
   },
   {
    "word": "culmination",
    "bangla": "চূড়ান্ত পরিণতি / শীর্ষবিন্দু",
    "type": "noun",
    "example": "This certificate is the culmination of two years of work.",
    "exampleBangla": "এই সনদটি দুই বছরের কাজের চূড়ান্ত পরিণতি।",
    "pronunciation": "কালমিনেশন"
   }
  ],
  "grammar": {
   "title": "Integrated Mastery: Style, Register and Precision",
   "ruleBangla": "Register অনুযায়ী ভাষা বদলায়: বন্ধুর সঙ্গে 'Hey, send it soon', অফিসে 'I would appreciate it if you could send it at your earliest convenience'। Mastery হলো প্রসঙ্গ বুঝে inversion, hedging, precise vocabulary ও rhetorical device একসঙ্গে সঠিক মাত্রায় ব্যবহার করা — অতিরিক্ত জটিলতা নয়, যথাযথতা।",
   "examples": [
    {
     "en": "I would appreciate it if you could review the attached report.",
     "bn": "সংযুক্ত রিপোর্টটি দেখলে কৃতজ্ঞ থাকব।"
    },
    {
     "en": "Never before has technology reshaped education so rapidly.",
     "bn": "প্রযুক্তি কখনো এত দ্রুত শিক্ষাকে বদলে দেয়নি।"
    },
    {
     "en": "The evidence suggests, albeit cautiously, that the policy works.",
     "bn": "প্রমাণ সতর্কভাবে হলেও ইঙ্গিত করে নীতিটি কাজ করে।"
    },
    {
     "en": "It is perseverance, more than talent, that produces mastery.",
     "bn": "প্রতিভার চেয়ে অধ্যবসায়ই দক্ষতা তৈরি করে।"
    }
   ],
   "pattern": "Formal: I would appreciate it if … · Precise word + সঠিক register + পরিষ্কার গঠন"
  },
  "listening": {
   "script": "At the graduation ceremony, the principal addressed the final-year students with unusual honesty. Mastery, she said, is not a certificate on a wall but a habit of mind. She reminded them that they had learned to question headlines, to write with precision and to speak with courage. Never before, she noted, had a generation possessed such powerful tools for learning. Yet tools alone, she warned, cannot replace perseverance. The students who would thrive, she predicted, were those who remained autonomous learners long after examinations ended. Her final words were simple: let your English serve truth, kindness and opportunity. The hall rose in a standing ovation.",
   "questions": [
    {
     "q": "According to the principal, mastery is...",
     "options": [
      "a habit of mind",
      "a tool",
      "an examination",
      "a certificate"
     ],
     "answer": 0
    },
    {
     "q": "Which students will thrive?",
     "options": [
      "Those with certificates",
      "Autonomous learners after exams",
      "The richest",
      "The loudest"
     ],
     "answer": 1
    },
    {
     "q": "Her final advice was to let English serve...",
     "options": [
      "silence",
      "fame",
      "truth, kindness and opportunity",
      "competition"
     ],
     "answer": 2
    }
   ]
  },
  "speaking": {
   "task": "Deliver a graduation-style speech (8-10 sentences) on your English learning journey and future goals, integrating advanced structures.",
   "modelAnswer": "Honourable teachers and dear friends, never before have I stood before you with such gratitude. Two years ago, English felt like a locked door; today, it is a bridge to the world. It was not talent that brought me here, but perseverance and your guidance. Having questioned, read, written and spoken daily, I have learned that mastery is a habit, not a destination. I concede that I still make mistakes, nevertheless each mistake now teaches me something. My goal is to use English for truth, service and opportunity. Let us remain autonomous learners, wherever life takes us. Thank you for believing in this journey.",
   "phrases": [
    "Never before have I...",
    "It was not talent, but perseverance that...",
    "Having learned..., I now...",
    "Mastery is a habit, not a destination"
   ]
  },
  "reading": {
   "passage": "What does it truly mean to master a language? It is tempting to imagine a finish line: a certificate earned, an examination passed, a vocabulary list completed. Yet anyone who has travelled far in a language knows that mastery feels less like arrival and more like freedom. The master of English can enter a room of strangers and build rapport, read a dense report and discern its weaknesses, write an email that persuades without offending, and tell a story that holds a hall in silence. Such ability is never the product of a single method. It is the culmination of thousands of small, deliberate acts: words noticed, sentences revised, speeches rehearsed, mistakes examined without shame. Paradoxically, the closer one comes to mastery, the more clearly one sees how much remains to learn, because nuance multiplies with knowledge. This is not a reason for despair but for humility and continued curiosity. Languages belong to those who keep using them. The ultimate master, therefore, is not the person who knows everything, but the person who never stops learning, and who uses every word in the service of clear thought and human connection.",
   "questions": [
    {
     "q": "Mastery is compared to...",
     "options": [
      "a certificate",
      "a vocabulary list",
      "a finish line",
      "freedom rather than arrival"
     ],
     "answer": 3
    },
    {
     "q": "According to the passage, mastery is the culmination of...",
     "options": [
      "thousands of small deliberate acts",
      "talent alone",
      "examinations",
      "one method"
     ],
     "answer": 0
    },
    {
     "q": "The ultimate master is someone who...",
     "options": [
      "knows everything",
      "never stops learning",
      "never makes mistakes",
      "speaks fastest"
     ],
     "answer": 1
    }
   ]
  },
  "writing": {
   "task": "Write an essay paragraph (150-180 words): 'Mastery is a habit, not a destination.' Integrate inversion, concession, hedging and precise vocabulary.",
   "modelAnswer": "Mastery is a habit, not a destination. Never before have learners possessed such abundant resources, yet abundance alone guarantees nothing. It is daily, deliberate practice that transforms knowledge into ability. Admittedly, examinations and certificates have value; they mark milestones and motivate effort. Nevertheless, the evidence of real life suggests that skills decay quickly when practice stops. A rigorous learner therefore reads critically, writes regularly and seeks feedback without fear. Having built such habits, they become autonomous, able to discern nuance and synthesise new ideas independently. Perseverance, more than talent, carries them through plateaus where progress feels invisible. Ultimately, mastery is not the moment we stop learning; it is the decision, renewed every day, to keep growing with humility, precision and purpose."
  },
  "quiz": [
   {
    "q": "Which sentence is most formal?",
    "options": [
     "Send now.",
     "Send it soon, please.",
     "I would appreciate it if you could send it at your earliest convenience.",
     "Hey, send it."
    ],
    "answer": 2
   },
   {
    "q": "'Synthesise' means:",
    "options": [
     "reject everything",
     "memorise",
     "copy one view",
     "combine ideas into a new whole"
    ],
    "answer": 3
   },
   {
    "q": "Choose the correct inversion:",
    "options": [
     "Never have I seen this.",
     "Never seen I have.",
     "I never have seen this never.",
     "Never I have seen this."
    ],
    "answer": 0
   },
   {
    "q": "'Albeit' is closest in meaning to:",
    "options": [
     "because",
     "although",
     "therefore",
     "unless"
    ],
    "answer": 1
   },
   {
    "q": "An autonomous learner...",
    "options": [
     "studies only before exams",
     "waits for teachers",
     "sets and manages their own learning",
     "avoids goals"
    ],
    "answer": 2
   },
   {
    "q": "Which shows concession + contrast?",
    "options": [
     "It is hard and hard.",
     "Hard, hard, hard.",
     "Because hard, so hard.",
     "Admittedly it is hard; nevertheless, it is worthwhile."
    ],
    "answer": 3
   }
  ],
  "revision": [
   "Mastery = grammar, vocabulary, reading, speaking, writing-এর সমন্বয়",
   "Register বুঝে ভাষা বদলাও — বন্ধু, অফিস ও মঞ্চে সুর আলাদা",
   "ভুলকে তথ্য হিসেবে দেখো; মাসে একবার নিজের অগ্রগতি মাপো",
   "শেখা থামলেই দক্ষতা ক্ষয় হয় — autonomous learner থাকো আজীবন"
  ],
  "examBank": {
   "vocabulary": [
    {
     "q": "What is the Bangla meaning of 'mastery'?",
     "options": [
      "পূর্ণ দক্ষতা / আয়ত্ত",
      "স্পষ্ট ও যুক্তিপূর্ণভাবে প্রকাশক্ষম",
      "বিবেচনা করে পার্থক্য বোঝা",
      "কঠোর ও পুঙ্খানুপুঙ্খ"
     ],
     "answer": 0
    },
    {
     "q": "What is the Bangla meaning of 'articulate'?",
     "options": [
      "সমন্বয় করে নতুন ধারণা গঠন করা",
      "স্পষ্ট ও যুক্তিপূর্ণভাবে প্রকাশক্ষম",
      "বাগ্মিতা",
      "স্বনির্ভর / স্বাধীন"
     ],
     "answer": 1
    },
    {
     "q": "What is the Bangla meaning of 'synthesise'?",
     "options": [
      "বিবেচনা করে পার্থক্য বোঝা",
      "কঠোর ও পুঙ্খানুপুঙ্খ",
      "সমন্বয় করে নতুন ধারণা গঠন করা",
      "সূক্ষ্ম অর্থপার্থক্য"
     ],
     "answer": 2
    },
    {
     "q": "What is the Bangla meaning of 'discern'?",
     "options": [
      "বাগ্মিতা",
      "স্বনির্ভর / স্বাধীন",
      "অধ্যবসায়",
      "বিবেচনা করে পার্থক্য বোঝা"
     ],
     "answer": 3
    },
    {
     "q": "What is the Bangla meaning of 'eloquence'?",
     "options": [
      "বাগ্মিতা",
      "কঠোর ও পুঙ্খানুপুঙ্খ",
      "সূক্ষ্ম অর্থপার্থক্য",
      "চূড়ান্ত পরিণতি / শীর্ষবিন্দু"
     ],
     "answer": 0
    },
    {
     "q": "What is the Bangla meaning of 'rigorous'?",
     "options": [
      "স্বনির্ভর / স্বাধীন",
      "কঠোর ও পুঙ্খানুপুঙ্খ",
      "অধ্যবসায়",
      "পূর্ণ দক্ষতা / আয়ত্ত"
     ],
     "answer": 1
    },
    {
     "q": "What is the Bangla meaning of 'autonomous'?",
     "options": [
      "সূক্ষ্ম অর্থপার্থক্য",
      "চূড়ান্ত পরিণতি / শীর্ষবিন্দু",
      "স্বনির্ভর / স্বাধীন",
      "স্পষ্ট ও যুক্তিপূর্ণভাবে প্রকাশক্ষম"
     ],
     "answer": 2
    },
    {
     "q": "What is the Bangla meaning of 'nuance'?",
     "options": [
      "অধ্যবসায়",
      "পূর্ণ দক্ষতা / আয়ত্ত",
      "সমন্বয় করে নতুন ধারণা গঠন করা",
      "সূক্ষ্ম অর্থপার্থক্য"
     ],
     "answer": 3
    }
   ],
   "grammar": [
    {
     "q": "Hardly had the ceremony begun ___ the lights went out.",
     "options": [
      "when",
      "then",
      "that",
      "than"
     ],
     "answer": 0
    },
    {
     "q": "It was perseverance ___ produced her success.",
     "options": [
      "which",
      "that",
      "who",
      "what"
     ],
     "answer": 1
    },
    {
     "q": "I suggest that every learner ___ a daily journal.",
     "options": [
      "keeping",
      "keeps",
      "keep",
      "kept"
     ],
     "answer": 2
    },
    {
     "q": "If she had practised speaking daily, she ___ fluent now.",
     "options": [
      "is",
      "would have been yesterday",
      "will be",
      "would be"
     ],
     "answer": 3
    },
    {
     "q": "Which is correctly hedged?",
     "options": [
      "This suggests a possible link.",
      "This is certainly magic.",
      "Everyone knows this.",
      "This proves everything always."
     ],
     "answer": 0
    },
    {
     "q": "Not only ___ the exam, but he also won a scholarship.",
     "options": [
      "he passed",
      "did he pass",
      "passed he",
      "he did pass only"
     ],
     "answer": 1
    },
    {
     "q": "___ several viewpoints, the essay reached a balanced conclusion.",
     "options": [
      "To synthesise yesterday",
      "Synthesise",
      "Having synthesised",
      "Synthesises"
     ],
     "answer": 2
    },
    {
     "q": "Choose the formal request:",
     "options": [
      "File, now.",
      "Hey, file please.",
      "Give me the file.",
      "I would be grateful if you could share the file."
     ],
     "answer": 3
    }
   ],
   "listening": [
    {
     "q": "Speaker: 'Mastery is a habit, not a destination.' The speaker believes mastery is:",
     "options": [
      "an ongoing practice",
      "a certificate",
      "impossible",
      "a final point"
     ],
     "answer": 0
    },
    {
     "q": "Speaker: 'Never before have we had such tools.' Tools today are:",
     "options": [
      "fewer than before",
      "greater than ever before",
      "useless",
      "secret"
     ],
     "answer": 1
    },
    {
     "q": "Speaker concedes a point, then says 'nevertheless'. She is:",
     "options": [
      "changing topic",
      "giving up",
      "acknowledging then contrasting",
      "apologising"
     ],
     "answer": 2
    },
    {
     "q": "Speaker: 'Let your words serve truth and kindness.' This is:",
     "options": [
      "a statistic",
      "a question",
      "a warning",
      "a closing call to values"
     ],
     "answer": 3
    },
    {
     "q": "Speaker: 'Autonomous learners thrive after exams.' They succeed because they:",
     "options": [
      "keep learning independently",
      "memorise lists",
      "avoid feedback",
      "stop learning"
     ],
     "answer": 0
    },
    {
     "q": "Speaker uses a triad 'clear, concise, compelling'. The effect is:",
     "options": [
      "confusion",
      "memorable emphasis",
      "hedging",
      "inversion"
     ],
     "answer": 1
    }
   ],
   "reading": [
    {
     "q": "Read: 'Nuance multiplies with knowledge.' As knowledge grows, fine differences:",
     "options": [
      "are banned",
      "disappear",
      "become more visible",
      "matter less"
     ],
     "answer": 2
    },
    {
     "q": "Read: 'Skills decay when practice stops.' Without practice, skills:",
     "options": [
      "stay forever",
      "double",
      "improve",
      "weaken"
     ],
     "answer": 3
    },
    {
     "q": "Read: 'It is perseverance, more than talent, that produces mastery.' Main factor:",
     "options": [
      "perseverance",
      "luck",
      "age",
      "talent"
     ],
     "answer": 0
    },
    {
     "q": "Read: 'The report was rigorous.' The report was:",
     "options": [
      "casual",
      "thorough and strict",
      "short",
      "funny"
     ],
     "answer": 1
    },
    {
     "q": "Read: 'This is the culmination of years of work.' It is:",
     "options": [
      "a pause",
      "the beginning",
      "the final peak/result",
      "a mistake"
     ],
     "answer": 2
    }
   ],
   "writing": [
    {
     "prompt": "Write a formal email (5-6 sentences) requesting feedback on your presentation.",
     "model": "Dear Ms Rahman, I would appreciate it if you could share your feedback on my presentation delivered yesterday. Your comments on structure and delivery would help me improve significantly. I have attached the slides for your convenience. Thank you very much for your time and guidance. Yours sincerely, Ayan"
    },
    {
     "prompt": "Write an essay introduction on whether technology helps or harms education, with concession.",
     "model": "Technology has transformed education more rapidly than any previous invention. Admittedly, screens can distract students and weaken attention. Nevertheless, when used rigorously and purposefully, digital tools give every learner access to world-class knowledge. This essay argues that guidance, not the tool itself, determines the outcome."
    },
    {
     "prompt": "Synthesise two views on homework into a balanced paragraph.",
     "model": "Supporters argue homework builds discipline, whereas critics claim it steals family time. A nuanced position is that short, purposeful homework reinforces learning, while excessive repetitive tasks cause harm. Quality, therefore, matters more than quantity."
    },
    {
     "prompt": "Write a reflective paragraph on a mistake that taught you something important.",
     "model": "Last year I avoided speaking English for fear of mistakes, and my fluency deteriorated. Having recognised this, I began recording myself daily. The lesson was profound: errors are information, not shame, and perseverance turns them into progress."
    }
   ],
   "speaking": [
    {
     "prompt": "Deliver a 1-minute speech: What mastery of English means to you.",
     "model": "Mastery, to me, is freedom. It means reading critically, writing precisely and speaking courageously in any room. Never before have I felt so connected to the world. I will remain an autonomous learner, because mastery is a habit I choose daily."
    },
    {
     "prompt": "Debate: Examinations are the best measure of learning. Argue against, conceding one point.",
     "model": "Admittedly, examinations provide a common standard. Nevertheless, they measure memory under pressure, not creativity, communication or perseverance. A rigorous system would combine exams with projects, presentations and portfolios."
    },
    {
     "prompt": "Explain a complex idea from your field simply, as if to a beginner.",
     "model": "Think of a budget as a map for money. Income is the road in, expenses are the roads out. If more leaves than enters, we must adjust the route. That simple picture helps anyone plan wisely."
    },
    {
     "prompt": "Give a closing speech thanking mentors and stating your next goal.",
     "model": "Honourable mentors, it was your belief that sustained me when progress felt invisible. Having reached this culmination, I set a new goal: to teach others as you taught me. Thank you for turning a learner into a leader."
    }
   ]
  }
 }
];
