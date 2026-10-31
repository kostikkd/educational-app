"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import type { UserGroup, StudyStage } from "@/data/mockData"
import type { AuthUserData } from "@/types/user"
import { authClient, useSession } from "@/lib/auth-client"
import { setCookie, getCookie, removeCookie } from "@/lib/cookies"

const USER_COOKIE_KEY = "gamelearning_user"

interface UserContextType {
  isAuthenticated: boolean
  isLoadingAuth: boolean
  userName: string
  userCode: string
  userGrade: string
  userGroup: UserGroup
  role: "student" | "admin"
  currentStage: StudyStage
  preTestScore: number | null
  postTestScore: number | null
  userXP: number
  userStreak: number
  isDarkMode: boolean
  toastMessage: string | null

  login: (userData: AuthUserData) => void
  logout: () => void
  toggleTheme: () => void
  setCurrentStage: (stage: StudyStage) => void
  handlePreTestComplete: (scorePercentage: number) => void
  handleStudyComplete: () => void
  handlePostTestComplete: (scorePercentage: number) => void
  earnXP: (amount: number) => void
  showToast: (msg: string) => void
}

const UserContext = React.createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { data: sessionData, isPending } = useSession()

  const [isLoadingAuth, setIsLoadingAuth] = React.useState<boolean>(true)
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(false)
  const [userName, setUserName] = React.useState<string>("")
  const [userCode, setUserCode] = React.useState<string>("")
  const [userGrade, setUserGrade] = React.useState<string>("11-А")
  const [userGroup, setUserGroup] = React.useState<UserGroup>("experimental")
  const [role, setRole] = React.useState<"student" | "admin">("student")
  const [currentStage, setCurrentStageState] = React.useState<StudyStage>("courses")
  const [preTestScore, setPreTestScore] = React.useState<number | null>(null)
  const [postTestScore, setPostTestScore] = React.useState<number | null>(null)
  const [userXP, setUserXP] = React.useState<number>(0)
  const [userStreak, setUserStreak] = React.useState<number>(1)
  const [isDarkMode, setIsDarkMode] = React.useState<boolean>(false)
  const [toastMessage, setToastMessage] = React.useState<string | null>(null)

  // Initialize theme & load stored user from Cookies on mount
  React.useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("gamelearning-theme")
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
      if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
        setIsDarkMode(true)
        document.documentElement.classList.add("dark")
      } else {
        setIsDarkMode(false)
        document.documentElement.classList.remove("dark")
      }

      // Check cookie for saved session
      const savedUserJson = getCookie(USER_COOKIE_KEY)
      if (savedUserJson) {
        const u = JSON.parse(savedUserJson) as AuthUserData
        setIsAuthenticated(true)
        setUserName(u.name || "Учень")
        setUserCode(u.code || "")
        setUserGrade(u.grade || "10-А")
        setUserGroup(u.group || "experimental")
        setRole(u.role || "student")
      }
    } catch {
      // ignore parsing error
    } finally {
      setIsLoadingAuth(false)
    }
  }, [])

  // Sync state when Better Auth session is loaded
  React.useEffect(() => {
    if (!isPending && sessionData?.user) {
      const u = sessionData.user as unknown as {
        name?: string
        email?: string
        role?: "student" | "admin"
        grade?: string
        group?: UserGroup
        code?: string
      }
      const authUser: AuthUserData = {
        id: sessionData.user.id,
        name: u.name || "Учень",
        code: u.code || `SQ-${Math.floor(100 + Math.random() * 900)}`,
        grade: u.grade || "10-А",
        group: u.group || "experimental",
        role: u.role || "student",
      }
      setIsAuthenticated(true)
      setUserName(authUser.name)
      setUserCode(authUser.code)
      setUserGrade(authUser.grade)
      setUserGroup(authUser.group)
      setRole(authUser.role)

      // Save cookie
      setCookie(USER_COOKIE_KEY, JSON.stringify(authUser), 30)
    }
  }, [sessionData, isPending])

  const showToast = React.useCallback((msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3500)
  }, [])

  const toggleTheme = React.useCallback(() => {
    setIsDarkMode((prev) => {
      const next = !prev
      if (next) {
        document.documentElement.classList.add("dark")
        try {
          localStorage.setItem("gamelearning-theme", "dark")
        } catch {}
      } else {
        document.documentElement.classList.remove("dark")
        try {
          localStorage.setItem("gamelearning-theme", "light")
        } catch {}
      }
      return next
    })
  }, [])

  const login = React.useCallback(
    (userData: AuthUserData) => {
      setIsAuthenticated(true)
      setUserName(userData.name)
      setUserCode(userData.code)
      setUserGrade(userData.grade)
      setUserGroup(userData.group)
      setRole(userData.role)

      // Persist user in cookies (30 days)
      setCookie(USER_COOKIE_KEY, JSON.stringify(userData), 30)

      if (userData.role === "admin") {
        showToast("Успішний вхід у панель викладача / дослідника МАН")
        router.push("/admin")
      } else {
        setCurrentStageState("courses")
        showToast(
          `Вітаємо, ${userData.name}! Група: ${
            userData.group === "experimental" ? "Експериментальна" : "Контрольна"
          }`
        )
        router.push("/courses")
      }
    },
    [router, showToast]
  )

  const logout = React.useCallback(async () => {
    try {
      await authClient.signOut()
    } catch {
      // ignore
    }
    removeCookie(USER_COOKIE_KEY)
    setIsAuthenticated(false)
    setUserName("Гість")
    setUserCode("")
    setRole("student")
    showToast("Ви вийшли з акаунта")
    router.push("/login")
  }, [router, showToast])

  const setCurrentStage = React.useCallback((stage: StudyStage) => {
    setCurrentStageState(stage)
  }, [])

  const handlePreTestComplete = React.useCallback(
    (scorePercentage: number) => {
      setPreTestScore(scorePercentage)
      setCurrentStageState("study")
      showToast("Вхідний тест завершено. Перехід до навчального модуля.")
      router.push("/study")
    },
    [router, showToast]
  )

  const handleStudyComplete = React.useCallback(() => {
    setCurrentStageState("post_test")
    showToast("Навчальний етап завершено. Розпочніть вихідне тестування.")
    router.push("/study")
  }, [router, showToast])

  const handlePostTestComplete = React.useCallback(
    (scorePercentage: number) => {
      setPostTestScore(scorePercentage)
      setCurrentStageState("completed")
      showToast("Вихідний тест завершено! Дослідження успішно пройдено.")
      router.push("/profile")
    },
    [router, showToast]
  )

  const earnXP = React.useCallback(
    (amount: number) => {
      if (userGroup === "experimental") {
        setUserXP((prev) => prev + amount)
      }
    },
    [userGroup]
  )

  return (
    <UserContext.Provider
      value={{
        isAuthenticated,
        isLoadingAuth,
        userName,
        userCode,
        userGrade,
        userGroup,
        role,
        currentStage,
        preTestScore,
        postTestScore,
        userXP,
        userStreak,
        isDarkMode,
        toastMessage,
        login,
        logout,
        toggleTheme,
        setCurrentStage,
        handlePreTestComplete,
        handleStudyComplete,
        handlePostTestComplete,
        earnXP,
        showToast,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = React.useContext(UserContext)
  if (!context) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
