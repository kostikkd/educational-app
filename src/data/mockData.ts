export type UserGroup = "experimental" | "control"

export type StudyStage = "courses" | "pre_test" | "study" | "post_test" | "completed"

export interface Question {
  id: number
  question: string
  options: string[]
  correctIndex: number
  explanation?: string
  xpReward?: number
}

export interface Course {
  id: string
  title: string
  subject: string
  targetGrade: string
  description: string
  estimatedTime: string
  stages: {
    preTest: string
    study: string
    postTest: string
  }
}

export interface StudentResult {
  id: string
  name: string
  code: string
  group: UserGroup
  grade: string
  preTestScore: number | null
  postTestScore: number | null
  delta: number | null
  xp: number
  streakDays: number
  bestStreak?: number
  totalActiveDays?: number
  conspectusRead?: boolean
  practiceCount?: number
  preDurationMs?: number | null
  postDurationMs?: number | null
  status: "Не розпочато" | "Вхідний тест" | "Навчання" | "Вихідний тест" | "Завершено"
  lastActive: string
  survey?: {
    satisfaction: number
    materialMastery: number
    engagement?: number
    recommend: number
    likedMost?: string
    difficultyFeedback?: string
    suggestions?: string
    createdAt?: string
  } | null
}

// Навчальний курс
export const SINGLE_COURSE: Course = {
  id: "ukr-rev-1917-1921",
  title: "Українська революція 1917–1921 рр.",
  subject: "Історія України",
  targetGrade: "10 клас",
  description:
    "Навчально-дослідницький модуль для порівняльного аналізу ефективності гейміфікованого та традиційного навчання. Охоплює ключові події, персоналії та етапи боротьби за українську державність.",
  estimatedTime: "25–35 хв",
  stages: {
    preTest: "Вхідне тестування (pre-test)",
    study: "Тематичний навчальний блок",
    postTest: "Вихідне тестування (post-test)",
  },
}

// Структура питань вхідного тестування (заглушки для заповнення автором)
export const PRE_TEST_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Тестове питання 1 (Вхідне тестування)",
    options: ["Варіант відповіді A", "Варіант відповіді B", "Варіант відповіді C", "Варіант відповіді D"],
    correctIndex: 0,
    explanation: "Пояснення до тестового питання 1",
  },
  {
    id: 2,
    question: "Тестове питання 2 (Вхідне тестування)",
    options: ["Варіант відповіді A", "Варіант відповіді B", "Варіант відповіді C", "Варіант відповіді D"],
    correctIndex: 1,
    explanation: "Пояснення до тестового питання 2",
  },
  {
    id: 3,
    question: "Тестове питання 3 (Вхідне тестування)",
    options: ["Варіант відповіді A", "Варіант відповіді B", "Варіант відповіді C", "Варіант відповіді D"],
    correctIndex: 2,
    explanation: "Пояснення до тестового питання 3",
  },
]

// Структура навчального матеріалу / питань (однакова для обох груп)
export const STUDY_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Навчальне питання 1: Етап вивчення матеріалу",
    options: ["Варіант відповіді A", "Варіант відповіді B", "Варіант відповіді C", "Варіант відповіді D"],
    correctIndex: 1,
    explanation: "Коментар або пояснення матеріалу до питання 1.",
    xpReward: 30,
  },
  {
    id: 2,
    question: "Навчальне питання 2: Етап вивчення матеріалу",
    options: ["Варіант відповіді A", "Варіант відповіді B", "Варіант відповіді C", "Варіант відповіді D"],
    correctIndex: 0,
    explanation: "Коментар або пояснення матеріалу до питання 2.",
    xpReward: 30,
  },
  {
    id: 3,
    question: "Навчальне питання 3: Етап вивчення матеріалу",
    options: ["Варіант відповіді A", "Варіант відповіді B", "Варіант відповіді C", "Варіант відповіді D"],
    correctIndex: 2,
    explanation: "Коментар або пояснення матеріалу до питання 3.",
    xpReward: 30,
  },
  {
    id: 4,
    question: "Навчальне питання 4: Етап вивчення матеріалу",
    options: ["Варіант відповіді A", "Варіант відповіді B", "Варіант відповіді C", "Варіант відповіді D"],
    correctIndex: 3,
    explanation: "Коментар або пояснення матеріалу до питання 4.",
    xpReward: 30,
  },
]

// Структура питань вихідного тестування (заглушки для заповнення автором)
export const POST_TEST_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Тестове питання 1 (Вихідне тестування)",
    options: ["Варіант відповіді A", "Варіант відповіді B", "Варіант відповіді C", "Варіант відповіді D"],
    correctIndex: 0,
    explanation: "Пояснення до вихідного тестового питання 1",
  },
  {
    id: 2,
    question: "Тестове питання 2 (Вихідне тестування)",
    options: ["Варіант відповіді A", "Варіант відповіді B", "Варіант відповіді C", "Варіант відповіді D"],
    correctIndex: 1,
    explanation: "Пояснення до вихідного тестового питання 2",
  },
  {
    id: 3,
    question: "Тестове питання 3 (Вихідне тестування)",
    options: ["Варіант відповіді A", "Варіант відповіді B", "Варіант відповіді C", "Варіант відповіді D"],
    correctIndex: 2,
    explanation: "Пояснення до вихідного тестового питання 3",
  },
]

// Вибірка учнів (експериментальна та контрольна групи)
export const MOCK_STUDENTS: StudentResult[] = [
  {
    id: "stud-01",
    name: "Олександр Ш.",
    code: "SQ-101",
    group: "experimental",
    grade: "10-А",
    preTestScore: 40,
    postTestScore: 90,
    delta: 50,
    xp: 320,
    streakDays: 4,
    status: "Завершено",
    lastActive: "Сьогодні, 16:30",
  },
  {
    id: "stud-02",
    name: "Максим Д.",
    code: "SQ-102",
    group: "control",
    grade: "10-А",
    preTestScore: 45,
    postTestScore: 70,
    delta: 25,
    xp: 0,
    streakDays: 0,
    status: "Завершено",
    lastActive: "Сьогодні, 15:45",
  },
  {
    id: "stud-03",
    name: "Софія М.",
    code: "SQ-103",
    group: "experimental",
    grade: "10-Б",
    preTestScore: 50,
    postTestScore: 95,
    delta: 45,
    xp: 380,
    streakDays: 5,
    status: "Завершено",
    lastActive: "Сьогодні, 14:10",
  },
  {
    id: "stud-04",
    name: "Артем К.",
    code: "SQ-104",
    group: "control",
    grade: "10-Б",
    preTestScore: 40,
    postTestScore: 65,
    delta: 25,
    xp: 0,
    streakDays: 0,
    status: "Завершено",
    lastActive: "Вчора, 18:20",
  },
  {
    id: "stud-05",
    name: "Олена Б.",
    code: "SQ-105",
    group: "experimental",
    grade: "10-А",
    preTestScore: 55,
    postTestScore: 85,
    delta: 30,
    xp: 290,
    streakDays: 3,
    status: "Навчання",
    lastActive: "Сьогодні, 12:05",
  },
  {
    id: "stud-06",
    name: "Дмитро П.",
    code: "SQ-106",
    group: "control",
    grade: "10-А",
    preTestScore: 35,
    postTestScore: null,
    delta: null,
    xp: 0,
    streakDays: 0,
    status: "Вхідний тест",
    lastActive: "Сьогодні, 11:30",
  },
]
