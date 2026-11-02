/**
 * Приклади структури даних для всіх типів тестових завдань та відповідей учнів.
 * Відповідає оновленій Prisma 8 схемі (моделі Question, Option, QuizAttempt, TestAnswer).
 */

export interface QuestionDataExample {
  type:
    | "SINGLE_CHOICE"
    | "MULTIPLE_CHOICE"
    | "MATCHING"
    | "SEQUENCE"
    | "TEXT_INPUT"
    | "NUMERIC_INPUT"
    | "NUMBER_COMBINATION"
    | "SOURCE_ANALYSIS"
    | "IMAGE_BASED"
    | "COMPLEX"
  text: string
  instruction?: string
  mediaUrl?: string
  mediaType?: "IMAGE" | "MAP" | "PHOTO" | "CHART"
  sourceText?: string
  sourceAuthor?: string
  points: number
  options?: Array<{
    id?: string
    text: string
    isCorrect?: boolean
    order: number
    subGroup?: "LEFT" | "RIGHT"
    matchKey?: string
    mediaUrl?: string
  }>
  correctAnswers: Record<string, unknown>
  studentAnswerExample: Record<string, unknown>
  explanation: string
}

export const QUESTION_EXAMPLES: Record<string, QuestionDataExample> = {
  // 1. Вибір однієї правильної відповіді (Single Choice)
  singleChoice: {
    type: "SINGLE_CHOICE",
    text: "Коли Українська Центральна Рада проголосила IV Універсал?",
    instruction: "Оберіть один правильний варіант відповіді.",
    points: 1,
    options: [
      { id: "opt_1", text: "20 листопада 1917 р.", order: 1, isCorrect: false },
      { id: "opt_2", text: "22 січня 1918 р.", order: 2, isCorrect: true },
      { id: "opt_3", text: "29 квітня 1918 р.", order: 3, isCorrect: false },
      { id: "opt_4", text: "1 листопада 1918 р.", order: 4, isCorrect: false },
    ],
    correctAnswers: {
      optionId: "opt_2",
    },
    studentAnswerExample: {
      selectedOptionId: "opt_2",
    },
    explanation: "IV Універсалом 22 січня 1918 року УНР проголошено самостійною і незалежною державою.",
  },

  // 2. Вибір декількох правильних відповідей (Multiple Choice)
  multipleChoice: {
    type: "MULTIPLE_CHOICE",
    text: "Які з наведених положень закріплювалися в І Універсалі Центральної Ради? (3 відповіді з 7)",
    instruction: "Виберіть три правильні відповіді серед запропонованих.",
    points: 3,
    options: [
      { id: "opt_1", text: "Проголошення автономії України", order: 1, isCorrect: true },
      { id: "opt_2", text: "Створення Генерального Секретаріату", order: 2, isCorrect: true },
      { id: "opt_3", text: "Введення власної грошової одиниці — гривні", order: 3, isCorrect: false },
      { id: "opt_4", text: "Збір коштів на рідну справу (податок)", order: 4, isCorrect: true },
      { id: "opt_5", text: "Повна державна незалежність УНР", order: 5, isCorrect: false },
    ],
    correctAnswers: {
      optionIds: ["opt_1", "opt_2", "opt_4"],
      scoringMode: "PARTIAL", // 1 бал за кожне правильне попадання
    },
    studentAnswerExample: {
      selectedOptionIds: ["opt_1", "opt_2", "opt_4"],
    },
    explanation: "Перший Універсал проголосив автономію України без розриву з Росією та заклав основи самоврядування.",
  },

  // 3. Встановлення відповідності (Matching / Логічні пари)
  matching: {
    type: "MATCHING",
    text: "Встановіть відповідність між універсалами Центральної Ради та їхніми основними положеннями.",
    instruction: "До кожного елемента першого стовпчика доберіть відповідник із другого.",
    points: 4,
    options: [
      { id: "L1", text: "І Універсал", subGroup: "LEFT", matchKey: "1", order: 1 },
      { id: "L2", text: "ІІ Універсал", subGroup: "LEFT", matchKey: "2", order: 2 },
      { id: "L3", text: "ІІІ Універсал", subGroup: "LEFT", matchKey: "3", order: 3 },
      { id: "L4", text: "IV Універсал", subGroup: "LEFT", matchKey: "4", order: 4 },
      { id: "R1", text: "Проголошення автономії України", subGroup: "RIGHT", matchKey: "А", order: 1 },
      { id: "R2", text: "Компроміс із Тимчасовим урядом", subGroup: "RIGHT", matchKey: "Б", order: 2 },
      { id: "R3", text: "Проголошення Української Народної Республіки", subGroup: "RIGHT", matchKey: "В", order: 3 },
      { id: "R4", text: "Проголошення незалежності УНР", subGroup: "RIGHT", matchKey: "Г", order: 4 },
      { id: "R5", text: "Передача влади гетьману Скоропадському", subGroup: "RIGHT", matchKey: "Д", order: 5 },
    ],
    correctAnswers: {
      pairs: [
        { leftId: "L1", rightId: "R1" }, // 1 - А
        { leftId: "L2", rightId: "R2" }, // 2 - Б
        { leftId: "L3", rightId: "R3" }, // 3 - В
        { leftId: "L4", rightId: "R4" }, // 4 - Г
      ],
    },
    studentAnswerExample: {
      pairs: [
        { leftId: "L1", rightId: "R1" },
        { leftId: "L2", rightId: "R2" },
        { leftId: "L3", rightId: "R3" },
        { leftId: "L4", rightId: "R4" },
      ],
    },
    explanation: "Відповідність за хронологією та змістом нормативних актів Центральної Ради: 1-А, 2-Б, 3-В, 4-Г.",
  },

  // 4. Встановлення хронологічної / логічної послідовності (Sequence)
  sequence: {
    type: "SEQUENCE",
    text: "Розташуйте події Української революції у хронологічній послідовності.",
    instruction: "Перетягніть або пронумеруйте події від найранішої до найпізнішої.",
    points: 3,
    options: [
      { id: "evt_1", text: "Бій під Крутами", order: 1 },
      { id: "evt_2", text: "Утворення Української Центральної Ради", order: 2 },
      { id: "evt_3", text: "Підписання Брест-Литовського мирного договору УНР", order: 3 },
      { id: "evt_4", text: "Гетьманський переворот Павла Скоропадського", order: 4 },
    ],
    correctAnswers: {
      sequence: ["evt_2", "evt_1", "evt_3", "evt_4"], // Березень 1917 -> Січень 1918 -> Лютий 1918 -> Квітень 1918
    },
    studentAnswerExample: {
      sequence: ["evt_2", "evt_1", "evt_3", "evt_4"],
    },
    explanation: "Хронологія: Утворення УЦР (березень 1917) -> Крути (січень 1918) -> Брестський мир (лютий 1918) -> Гетьманат (квітень 1918).",
  },

  // 5. Введення текстової відповіді (Text Input)
  textInput: {
    type: "TEXT_INPUT",
    text: "Як називався перший український уряд, сформований Центральною Радою у червні 1917 р.?",
    instruction: "Запишіть назву уряду в називному відмінку.",
    points: 2,
    correctAnswers: {
      accepted: [
        "Генеральний Секретаріат",
        "Генеральний секретаріат",
        "генеральний секретаріат",
      ],
      caseSensitive: false,
      trimWhitespace: true,
    },
    studentAnswerExample: {
      text: "Генеральний секретаріат",
    },
    explanation: "Генеральний Секретаріат УЦР очолив Володимир Винниченко у червні 1917 року.",
  },

  // 6. Введення числової відповіді (Numeric Input)
  numericInput: {
    type: "NUMERIC_INPUT",
    text: "У якому році було укладено Брест-Литовський мирний договір між УНР та державами Четверного союзу?",
    instruction: "Введіть чотиризначне число (рік).",
    points: 1,
    correctAnswers: {
      value: 1918,
      tolerance: 0,
    },
    studentAnswerExample: {
      numeric: 1918,
    },
    explanation: "Брестський мир було підписано 9 лютого 1918 року (27 січня за ст. ст.).",
  },

  // 7. Вибір комбінації цифр (Number Combination)
  numberCombination: {
    type: "NUMBER_COMBINATION",
    text: "Укажіть комбінацію цифр, що відповідає діячам доби Української Центральної Ради: 1) М. Грушевський, 2) П. Скоропадський, 3) В. Винниченко, 4) С. Петлюра, 5) Є. Петрушевич, 6) Н. Махно.",
    instruction: "Запишіть послідовність трьох цифр у порядку зростання.",
    points: 3,
    correctAnswers: {
      combination: "134",
    },
    studentAnswerExample: {
      combination: "134",
    },
    explanation: "Грушевський (1), Винниченко (3) та Петлюра (4) були лідерами Центральної Ради.",
  },

  // 8. Аналіз історичного джерела (Source Analysis)
  sourceAnalysis: {
    type: "SOURCE_ANALYSIS",
    text: "Про який історичний документ ідеться в уривку з джерела?",
    instruction: "Уважно прочитайте цитату та вкажіть назву нормативно-правового акта.",
    sourceText: "«Однині Україна стає Українською Народною Республікою. Не відділяючись від республіки Російської і зберігаючи єдність її, ми твердо станемо на нашій землі...»",
    sourceAuthor: "Українська Центральна Рада, листопад 1917 р.",
    points: 2,
    options: [
      { id: "opt_1", text: "Перший Універсал", order: 1, isCorrect: false },
      { id: "opt_2", text: "Другий Універсал", order: 2, isCorrect: false },
      { id: "opt_3", text: "Третій Універсал", order: 3, isCorrect: true },
      { id: "opt_4", text: "Четвертий Універсал", order: 4, isCorrect: false },
    ],
    correctAnswers: {
      optionId: "opt_3",
    },
    studentAnswerExample: {
      selectedOptionId: "opt_3",
    },
    explanation: "Уривок належить до ІІІ Універсалу від 7 (20) листопада 1917 року, яким було проголошено УНР у федеративному зв'язку.",
  },

  // 9. Завдання з картою або зображенням (Image Based)
  imageBased: {
    type: "IMAGE_BASED",
    text: "Яку історичну подію відображено на картосхемі стрілками наступу військ Муравйова на Київ?",
    mediaUrl: "/images/maps/bolshevik-offensive-1918.png",
    mediaType: "MAP",
    points: 2,
    options: [
      { id: "opt_1", text: "Перша війна більшовицької Росії проти УНР (зима 1917–1918 рр.)", order: 1, isCorrect: true },
      { id: "opt_2", text: "Друга радянсько-українська війна (зима 1918–1919 рр.)", order: 2, isCorrect: false },
      { id: "opt_3", text: "Похід польсько-українських військ на Київ (1920 р.)", order: 3, isCorrect: false },
      { id: "opt_4", text: "Брусиловський прорив (1916 р.)", order: 4, isCorrect: false },
    ],
    correctAnswers: {
      optionId: "opt_1",
    },
    studentAnswerExample: {
      selectedOptionId: "opt_1",
    },
    explanation: "Карта ілюструє наступ радянських загонів під командуванням Муравйова взимку 1917-1918 років.",
  },

  // 10. Комплексне завдання з кількома підзапитаннями (Complex)
  complex: {
    type: "COMPLEX",
    text: "Комплексний аналіз Брест-Литовського мирного договору.",
    sourceText: "«З одного боку Німеччина, Австро-Угорщина, Болгарія і Туреччина, а з другого Українська Народна Республіка оголошують, що стан війни між ними закінчився...»",
    points: 4,
    correctAnswers: {
      subQuestions: [
        { id: "sub_1", type: "NUMERIC_INPUT", expected: 1918 },
        { id: "sub_2", type: "SINGLE_CHOICE", expected: "Четверний союз" },
        { id: "sub_3", type: "MULTIPLE_CHOICE", expected: ["opt_de", "opt_at"] },
      ],
    },
    studentAnswerExample: {
      subAnswers: [
        { id: "sub_1", value: 1918 },
        { id: "sub_2", value: "Четверний союз" },
        { id: "sub_3", values: ["opt_de", "opt_at"] },
      ],
    },
    explanation: "Брест-Литовський мир став міжнародним дипломатичним визнанням незалежності УНР у 1918 році.",
  },
}
