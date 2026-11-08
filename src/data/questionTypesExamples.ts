/**
 * Приклади структури даних для всіх типів тестових завдань та відповідей учнів.
 * Відповідає оновленій Prisma 8 схемі (моделі Question, Option, QuestionMedia, QuizAttempt, TestAnswer).
 */

export interface QuestionDataExample {
  id?: string;
  externalId: string;
  sourceId?: number;
  type:
    | "SINGLE_CHOICE"
    | "MULTIPLE_CHOICE"
    | "MATCHING"
    | "SEQUENCE"
    | "TEXT_INPUT"
    | "NUMERIC_INPUT"
    | "NUMBER_COMBINATION"
    | "COMPLEX";
  text: string;
  instruction?: string;
  stimulusType?: "historical_quote" | "portrait_identification" | "historical_context";
  stimulusText?: string;
  stimulusInstruction?: string;
  sourceText?: string;
  sourceAuthor?: string;
  sourceUrl?: string;
  points: number;
  difficulty?: "EASY" | "MEDIUM" | "HARD";
  media?: Array<{
    id?: string;
    url: string;
    type: "IMAGE" | "PORTRAIT" | "MAP" | "PHOTO" | "POSTER" | "CHART" | "DOCUMENT";
    alt?: string;
    role?: string;
    attribution?: string;
    order: number;
  }>;
  options?: Array<{
    id?: string;
    key?: string;
    label?: string;
    text: string;
    isCorrect?: boolean;
    order: number;
    subGroup?: "LEFT" | "RIGHT" | "SEQUENCE_ITEM";
    matchKey?: string;
    mediaUrl?: string;
  }>;
  correctAnswers: Record<string, unknown>;
  studentAnswerExample: Record<string, unknown>;
  explanation: string;
}

export const QUESTION_EXAMPLES: Record<string, QuestionDataExample> = {
  // 1. Вибір однієї правильної відповіді (Single Choice)
  singleChoice: {
    externalId: "ukr-rev-001",
    sourceId: 1,
    type: "SINGLE_CHOICE",
    text: "Коли Українська Центральна Рада проголосила IV Універсал?",
    instruction: "Оберіть один правильний варіант відповіді.",
    points: 1,
    difficulty: "EASY",
    options: [
      { key: "A", label: "А", text: "20 листопада 1917 р.", order: 1, isCorrect: false },
      { key: "B", label: "Б", text: "22 січня 1918 р.", order: 2, isCorrect: true },
      { key: "C", label: "В", text: "29 квітня 1918 р.", order: 3, isCorrect: false },
      { key: "D", label: "Г", text: "1 листопада 1918 р.", order: 4, isCorrect: false },
    ],
    correctAnswers: {
      optionId: "B",
    },
    studentAnswerExample: {
      selectedOptionId: "B",
    },
    explanation: "IV Універсалом 22 січня 1918 року УНР проголошено самостійною і незалежною державою.",
  },

  // 2. Аналіз історичного джерела (Source Analysis / Single Choice)
  sourceAnalysis: {
    externalId: "ukr-rev-031",
    sourceId: 31,
    type: "SINGLE_CHOICE",
    text: "Яку політичну вимогу відображає наведений фрагмент Першого Універсалу Української Центральної Ради?",
    instruction: "Прочитайте уривок з історичного джерела та дайте відповідь на запитання.",
    stimulusType: "historical_quote",
    stimulusText: "«Хай буде Україна вільною. Не одділяючись від всієї Росії, хай народ український має право сам порядкувати своїм життям».",
    sourceAuthor: "Українська Центральна Рада, Перший Універсал",
    points: 1,
    difficulty: "MEDIUM",
    options: [
      { key: "A", label: "А", text: "Створення незалежної Української Держави.", order: 1, isCorrect: false },
      { key: "B", label: "Б", text: "Здобуття національно-територіальної автономії України.", order: 2, isCorrect: true },
      { key: "C", label: "В", text: "Входження до складу Польщі на правах автономії.", order: 3, isCorrect: false },
      { key: "D", label: "Г", text: "Встановлення радянської форми правління.", order: 4, isCorrect: false },
    ],
    correctAnswers: {
      optionId: "B",
    },
    studentAnswerExample: {
      selectedOptionId: "B",
    },
    explanation: "Перший Універсал проголосив автономію України у складі Російської федеративної держави.",
  },

  // 3. Завдання з портретом / зображенням (QuestionMedia)
  imageChoice: {
    externalId: "ukr-rev-041",
    sourceId: 41,
    type: "SINGLE_CHOICE",
    text: "На портреті зображено діяча, який очолював Українську Центральну Раду в період Української революції.",
    instruction: "Розгляньте портрет діяча та оберіть правильну відповідь.",
    stimulusType: "portrait_identification",
    stimulusInstruction: "Відкрийте зображення та визначте історичного діяча.",
    points: 1,
    difficulty: "EASY",
    media: [
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/a/a8/%D0%9F%D0%BE%D1%80%D1%82%D1%80%D0%B5%D1%82_%D0%9C%D0%B8%D1%85%D0%B0%D0%B9%D0%BB%D0%B0_%D0%93%D1%80%D1%83%D1%88%D0%B5%D0%B2%D1%81%D1%8C%D0%BA%D0%BE%D0%B3%D0%BE_%28%D0%9A%D1%80%D0%B0%D1%81%D0%B8%D1%86%D1%8C%D0%BA%D0%B8%D0%B9%29.jpg",
        type: "PORTRAIT",
        alt: "Портрет історичного діяча",
        role: "question_stimulus",
        attribution: "Wikimedia Commons",
        order: 1,
      },
    ],
    options: [
      { key: "A", label: "А", text: "Михайло Грушевський.", order: 1, isCorrect: true },
      { key: "B", label: "Б", text: "Володимир Винниченко.", order: 2, isCorrect: false },
      { key: "C", label: "В", text: "Симон Петлюра.", order: 3, isCorrect: false },
      { key: "D", label: "Г", text: "Павло Скоропадський.", order: 4, isCorrect: false },
    ],
    correctAnswers: {
      optionId: "A",
    },
    studentAnswerExample: {
      selectedOptionId: "A",
    },
    explanation: "На портреті зображено Михайла Грушевського — голову Української Центральної Ради.",
  },

  // 4. Встановлення відповідності (Matching / Логічні пари)
  matching: {
    externalId: "ukr-rev-047",
    sourceId: 47,
    type: "MATCHING",
    text: "Установіть відповідність між Універсалами Української Центральної Ради та їхніми основними положеннями.",
    instruction: "Установіть відповідність (логічні пари) між елементами.",
    points: 4,
    difficulty: "HARD",
    options: [
      { key: "1", label: "1", text: "Перший", subGroup: "LEFT", matchKey: "A", order: 1 },
      { key: "2", label: "2", text: "Другий", subGroup: "LEFT", matchKey: "C", order: 2 },
      { key: "3", label: "3", text: "Третій", subGroup: "LEFT", matchKey: "B", order: 3 },
      { key: "4", label: "4", text: "Четвертий", subGroup: "LEFT", matchKey: "D", order: 4 },
      { key: "A", label: "А", text: "Проголошення автономії України у федеративній Росії", subGroup: "RIGHT", matchKey: "1", order: 1 },
      { key: "B", label: "Б", text: "Проголошення Української Народної Республіки", subGroup: "RIGHT", matchKey: "3", order: 2 },
      { key: "C", label: "В", text: "Досягнення компромісу з Тимчасовим урядом", subGroup: "RIGHT", matchKey: "2", order: 3 },
      { key: "D", label: "Г", text: "Проголошення незалежності УНР", subGroup: "RIGHT", matchKey: "4", order: 4 },
    ],
    correctAnswers: {
      pairs: [
        { leftId: "1", rightId: "A" },
        { leftId: "2", rightId: "C" },
        { leftId: "3", rightId: "B" },
        { leftId: "4", rightId: "D" },
      ],
    },
    studentAnswerExample: {
      pairs: [
        { leftId: "1", rightId: "A" },
        { leftId: "2", rightId: "C" },
        { leftId: "3", rightId: "B" },
        { leftId: "4", rightId: "D" },
      ],
    },
    explanation: "Перший — автономія; Другий — компроміс; Третій — УНР; Четвертий — незалежність.",
  },

  // 5. Встановлення послідовності (Sequence / Хронологія)
  sequence: {
    externalId: "ukr-rev-055",
    sourceId: 55,
    type: "SEQUENCE",
    text: "Розташуйте події Української революції в хронологічній послідовності.",
    instruction: "Розташуйте події в хронологічній послідовності.",
    points: 3,
    difficulty: "HARD",
    options: [
      { key: "A", label: "А", text: "Проголошення Третього Універсалу.", order: 1, matchKey: "4" },
      { key: "B", label: "Б", text: "Створення Української Центральної Ради.", order: 2, matchKey: "1" },
      { key: "C", label: "В", text: "Проголошення Першого Універсалу.", order: 3, matchKey: "3" },
      { key: "D", label: "Г", text: "Проведення Всеукраїнського національного конгресу.", order: 4, matchKey: "2" },
    ],
    correctAnswers: {
      orderedItemIds: ["B", "D", "C", "A"],
    },
    studentAnswerExample: {
      orderedItemIds: ["B", "D", "C", "A"],
    },
    explanation: "Створення УЦР (березень 1917); Національний конгрес (квітень); Перший Універсал (червень); Третій Універсал (листопад).",
  },

  // 6. Вибір декількох правильних відповідей (Multiple Select)
  multipleSelect: {
    externalId: "ukr-rev-058",
    sourceId: 58,
    type: "MULTIPLE_CHOICE",
    text: "Які з наведених положень були передбачені Третім Універсалом Української Центральної Ради? Оберіть усі три правильні відповіді.",
    instruction: "Оберіть усі три правильні відповіді.",
    points: 3,
    difficulty: "HARD",
    options: [
      { key: "A", label: "А", text: "Проголошення Української Народної Республіки.", order: 1, isCorrect: true },
      { key: "B", label: "Б", text: "Проголошення повної незалежності України від Росії.", order: 2, isCorrect: false },
      { key: "C", label: "В", text: "Установлення восьмигодинного робочого дня.", order: 3, isCorrect: true },
      { key: "D", label: "Г", text: "Скасування смертної кари.", order: 4, isCorrect: true },
      { key: "E", label: "Д", text: "Проголошення Української Держави на чолі з гетьманом.", order: 5, isCorrect: false },
    ],
    correctAnswers: {
      optionIds: ["A", "C", "D"],
      requiredCount: 3,
    },
    studentAnswerExample: {
      optionIds: ["A", "C", "D"],
    },
    explanation: "Третій Універсал проголосив УНР, установив восьмигодинний робочий день і скасував смертну кару.",
  },

  // 7. Введення короткої текстової відповіді (Text Input)
  textInput: {
    externalId: "hist-term-001",
    type: "TEXT_INPUT",
    text: "Як називався перший уряд Української Народної Республіки, створений Центральною Радою у червні 1917 року?",
    instruction: "Введіть назву органу влади з великої або малої літери.",
    points: 1,
    difficulty: "MEDIUM",
    correctAnswers: {
      accepted: ["Генеральний Секретаріат", "генеральний секретаріат"],
      caseSensitive: false,
    },
    studentAnswerExample: {
      text: "Генеральний Секретаріат",
    },
    explanation: "Генеральний Секретаріат — вищий виконавчий орган УЦР з 15 (28) червня 1917 р., очолюваний В. Винниченком.",
  },

  // 8. Введення числової відповіді (Numeric Input)
  numericInput: {
    externalId: "hist-year-001",
    type: "NUMERIC_INPUT",
    text: "У якому році Українська Центральна Рада ухвалила IV Універсал про незалежність УНР?",
    instruction: "Введіть чотиризначне число року.",
    points: 1,
    difficulty: "EASY",
    correctAnswers: {
      value: 1918,
      tolerance: 0,
    },
    studentAnswerExample: {
      value: 1918,
    },
    explanation: "IV Універсал проголошено 22 січня 1918 року (за новим стилем).",
  },
};
