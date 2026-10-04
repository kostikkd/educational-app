export interface Question {
  id: number
  topic: string
  difficulty: "Базовий" | "Середній" | "Поглиблений"
  question: string
  codeSnippet?: string
  options: string[]
  correctIndex: number
  explanation: string
  xpReward: number
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  unlockedAt?: string
  rarity: "Звичайний" | "Рідкісний" | "Легендарний"
}

export interface StudentResult {
  id: string
  email: string
  name: string
  grade: string
  testsCompleted: number
  accuracy: number
  xp: number
  streakDays: number
  lastActive: string
  status: "Активний" | "Завершив" | "У процесі"
}

export const SAMPLE_QUESTIONS: Question[] = [
  {
    id: 1,
    topic: "Молекулярна генетика",
    difficulty: "Середній",
    question: "Який фермент здійснює розплітання подвійної спіралі ДНК у реплікаційній вилці під час синтезу дочірніх ланцюгів?",
    options: [
      "ДНК-лігаза",
      "ДНК-хеліказа (геліказа)",
      "РНК-полімераза",
      "Топоізомераза II"
    ],
    correctIndex: 1,
    explanation: "ДНК-хеліказа розриває водневі зв'язки між комплементарними парами азотистих основ, забезпечуючи формування реплікаційної вилки. Топоізомераза при цьому знімає торсійне напруження, а лігаза зшиває фрагменти Окадзакі.",
    xpReward: 25
  },
  {
    id: 2,
    topic: "Алгоритми та структури даних",
    difficulty: "Середній",
    question: "Яка асимптотична часова складність у середньому випадку для пошуку елемента у збалансованому бінарному дереві пошуку (AVL / Червоно-чорне дерево)?",
    codeSnippet: "function searchNode(root: Node | null, target: number): boolean {\n  if (!root) return false;\n  if (root.val === target) return true;\n  return target < root.val \n    ? searchNode(root.left, target) \n    : searchNode(root.right, target);\n}",
    options: [
      "O(1)",
      "O(n)",
      "O(log n)",
      "O(n log n)"
    ],
    correctIndex: 2,
    explanation: "Завдяки підтриманню властивості збалансованості висота дерева гарантовано не перевищує c · log₂(n), тому операції пошуку, вставки та видалення виконуються за час O(log n).",
    xpReward: 30
  },
  {
    id: 3,
    topic: "Біоінформатика та трансляція",
    difficulty: "Поглиблений",
    question: "Якщо кодуючий ланцюг ДНК має послідовність 5'-ATG-CGT-TAG-3', якою буде відповідна послідовність зрелої мРНК?",
    options: [
      "5'-AUG-CGU-UAG-3'",
      "3'-UAC-GCA-AUC-5'",
      "5'-TAC-GCA-ATC-3'",
      "5'-CUA-ACG-CAU-3'"
    ],
    correctIndex: 0,
    explanation: "Кодуючий (змістовний) ланцюг ДНК ідентичний послідовності мРНК за напрямком (5' → 3'), за винятком заміни тиміну (T) на урацил (U).",
    xpReward: 35
  },
  {
    id: 4,
    topic: "Когнітивні моделі та ШІ",
    difficulty: "Середній",
    question: "Яку функцію активації найчастіше використовують у вихідному шарі нейронної мережі для вирішення задачі мультикласової класифікації?",
    options: [
      "ReLU (Rectified Linear Unit)",
      "Sigmoid",
      "Softmax",
      "Hyperbolic Tangent (Tanh)"
    ],
    correctIndex: 2,
    explanation: "Функція Softmax нормалізує вектор дійсних чисел у ймовірнісний розподіл, сума елементів якого дорівнює 1. Це робить її стандартним вибором для мультикласової класифікації.",
    xpReward: 30
  },
  {
    id: 5,
    topic: "Теорія ймовірностей та статистика",
    difficulty: "Поглиблений",
    question: "При перевірці статистичної гіпотези p-значення склало 0.018 при рівні значущості α = 0.05. Який висновок є коректним?",
    options: [
      "Нульова гіпотеза H₀ приймається, відмінності випадкові",
      "Нульова гіпотеза H₀ відхиляється, виявлений ефект є статистично значущим",
      "Необхідно збільшити рівень α до 0.10",
      "Дані не містять достатньої інформації для висновку"
    ],
    correctIndex: 1,
    explanation: "Оскільки p < α (0.018 < 0.05), ми відхиляємо нульову гіпотезу на користь альтернативної з імовірністю помилки I роду менше 5%.",
    xpReward: 40
  }
]

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "badge-1",
    title: "Швидкий старт",
    description: "Успішно пройдено перший блок навчальних завдань",
    icon: "🚀",
    unlocked: true,
    unlockedAt: "28 вересня",
    rarity: "Звичайний"
  },
  {
    id: "badge-2",
    title: "Снайпер точності",
    description: "100% правильних відповідей у поглибленому модулі без помилок",
    icon: "🎯",
    unlocked: true,
    unlockedAt: "1 жовтня",
    rarity: "Рідкісний"
  },
  {
    id: "badge-3",
    title: "Стійкий стрік",
    description: "Підтримання щоденного навчання протягом 5 днів поспіль",
    icon: "🔥",
    unlocked: true,
    unlockedAt: "Вчора",
    rarity: "Рідкісний"
  },
  {
    id: "badge-4",
    title: "Блискавичний розум",
    description: "Правильна відповідь на питання менш ніж за 15 секунд",
    icon: "⚡",
    unlocked: true,
    unlockedAt: "Сьогодні",
    rarity: "Звичайний"
  },
  {
    id: "badge-5",
    title: "Критичне мислення",
    description: "Успішне розв'язання 3 найскладніших завдань модуля",
    icon: "🧠",
    unlocked: false,
    rarity: "Легендарний"
  },
  {
    id: "badge-6",
    title: "Легенда StudyQuest",
    description: "Завершення всіх 8 модулів навчальної програми",
    icon: "🏆",
    unlocked: false,
    rarity: "Легендарний"
  }
]

export const STUDENT_RESULTS: StudentResult[] = [
  {
    id: "std-01",
    email: "anastasia.k@studyquest.dev",
    name: "Анастасія Коваленко",
    grade: "11-А",
    testsCompleted: 8,
    accuracy: 96.5,
    xp: 1840,
    streakDays: 8,
    lastActive: "15 хв тому",
    status: "Завершив"
  },
  {
    id: "std-02",
    email: "dmytro.y@studyquest.dev",
    name: "Дмитро Яковенко",
    grade: "11-Б",
    testsCompleted: 8,
    accuracy: 94.0,
    xp: 1720,
    streakDays: 7,
    lastActive: "1 год тому",
    status: "Завершив"
  },
  {
    id: "std-03",
    email: "olena.b@studyquest.dev",
    name: "Олена Бойко",
    grade: "10-А",
    testsCompleted: 7,
    accuracy: 91.2,
    xp: 1560,
    streakDays: 6,
    lastActive: "3 год тому",
    status: "У процесі"
  },
  {
    id: "std-04",
    email: "alex@studyquest.dev",
    name: "Олександр Шевченко (Ви)",
    grade: "11-А",
    testsCompleted: 6,
    accuracy: 89.4,
    xp: 1420,
    streakDays: 5,
    lastActive: "Зараз",
    status: "У процесі"
  },
  {
    id: "std-05",
    email: "sofia.m@studyquest.dev",
    name: "Софія Мельник",
    grade: "10-Б",
    testsCompleted: 6,
    accuracy: 88.0,
    xp: 1350,
    streakDays: 4,
    lastActive: "Вчора",
    status: "У процесі"
  },
  {
    id: "std-06",
    email: "maksym.b@studyquest.dev",
    name: "Максим Бондаренко",
    grade: "11-А",
    testsCompleted: 5,
    accuracy: 84.5,
    xp: 1190,
    streakDays: 3,
    lastActive: "2 дні тому",
    status: "Активний"
  },
  {
    id: "std-07",
    email: "kateryna.k@studyquest.dev",
    name: "Катерина Кравченко",
    grade: "10-А",
    testsCompleted: 5,
    accuracy: 82.0,
    xp: 1100,
    streakDays: 4,
    lastActive: "Вчора",
    status: "Активний"
  },
  {
    id: "std-08",
    email: "vlad.t@studyquest.dev",
    name: "Владислав Ткач",
    grade: "10-Б",
    testsCompleted: 4,
    accuracy: 78.5,
    xp: 950,
    streakDays: 2,
    lastActive: "3 дні тому",
    status: "Активний"
  }
]
