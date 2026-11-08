import type { UserGroup } from "@/data/mockData"

export interface AuthUserData {
  id: string
  name: string
  code: string
  grade: string
  group: UserGroup
  role: "student" | "admin"
  hasPreTest?: boolean
  preTestScore?: number | null
  currentStreak?: number
  bestStreak?: number
  totalActiveDays?: number
  todayQuestionsCount?: number
  streakCompletedToday?: boolean
}

export type ScreenType =
  | "login"
  | "courses"
  | "pre_test"
  | "study"
  | "post_test"
  | "completed"
  | "profile"
  | "leaderboard"
  | "admin"
