"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import type { UserGroup, StudyStage } from "@/data/mockData"
import type { AuthUserData } from "@/types/user"
export type { UserGroup, StudyStage } from "@/data/mockData"
export type { AuthUserData } from "@/types/user"
import type { BadgeDefinition } from "@/data/badges"
import { BADGES_CATALOG } from "@/data/badges"
import { evaluateStudentBadges } from "@/lib/badgeService"
import { authClient, useSession } from "@/lib/auth-client"
import { setCookie, getCookie, removeCookie } from "@/lib/cookies"

const USER_COOKIE_KEY = "gamelearning_user"

interface UserContextType {
  isAuthenticated: boolean
  isLoadingAuth: boolean
  userId: string
  userName: string
  userCode: string
  userGrade: string
  userGroup: UserGroup
  role: "student" | "admin"
  currentStage: StudyStage
  hasPreTest: boolean
  preTestScore: number | null
  hasPostTest: boolean
  postTestScore: number | null
  delta: number | null
  hasSurveySubmitted: boolean
  conspectusRead: boolean
  isPostTestUnlocked: boolean
  practiceCount: number
  practiceRequired: number
  userXP: number
  userStreak: number
  bestStreak: number
  totalActiveDays: number
  todayQuestionsCount: number
  streakGoal: number
  streakCompletedToday: boolean
  isDarkMode: boolean
  toastMessage: string | null
  unlockedBadgeModal: BadgeDefinition | null
  closeBadgeModal: () => void

  login: (userData: AuthUserData) => void
  logout: () => void
  toggleTheme: () => void
  setCurrentStage: (stage: StudyStage) => void
  handlePreTestComplete: (scorePercentage: number) => void
  handleStudyComplete: () => void
  handlePostTestComplete: (scorePercentage: number) => void
  earnXP: (amount: number) => void
  updateStreakState: (streakData: {
    currentStreak: number
    bestStreak?: number
    todayQuestionsCount?: number
    streakCompletedToday?: boolean
  }) => void
  confirmConspectusRead: () => Promise<{ ok: boolean; isPostTestUnlocked?: boolean; message?: string }>
  showToast: (msg: string) => void
  refreshStatus: () => Promise<void>
}

const UserContext = React.createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { data: sessionData, isPending } = useSession()

  const [isLoadingAuth, setIsLoadingAuth] = React.useState<boolean>(true)
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(false)
  const [userId, setUserId] = React.useState<string>("")
  const [userName, setUserName] = React.useState<string>("")
  const [userCode, setUserCode] = React.useState<string>("")
  const [userGrade, setUserGrade] = React.useState<string>("11-А")
  const [userGroup, setUserGroup] = React.useState<UserGroup>("experimental")
  const [role, setRole] = React.useState<"student" | "admin">("student")
  const [currentStage, setCurrentStageState] = React.useState<StudyStage>("courses")
  const [hasPreTest, setHasPreTest] = React.useState<boolean>(false)
  const [preTestScore, setPreTestScore] = React.useState<number | null>(null)
  const [hasPostTest, setHasPostTest] = React.useState<boolean>(false)
  const [postTestScore, setPostTestScore] = React.useState<number | null>(null)
  const [delta, setDelta] = React.useState<number | null>(null)
  const [hasSurveySubmitted, setHasSurveySubmitted] = React.useState<boolean>(false)
  const [conspectusRead, setConspectusRead] = React.useState<boolean>(false)
  const [isPostTestUnlocked, setIsPostTestUnlocked] = React.useState<boolean>(false)
  const [practiceCount, setPracticeCount] = React.useState<number>(0)
  const practiceRequired = 20
  const [userXP, setUserXP] = React.useState<number>(0)
  const [userStreak, setUserStreak] = React.useState<number>(0)
  const [bestStreak, setBestStreak] = React.useState<number>(0)
  const [totalActiveDays, setTotalActiveDays] = React.useState<number>(0)
  const [todayQuestionsCount, setTodayQuestionsCount] = React.useState<number>(0)
  const [streakCompletedToday, setStreakCompletedToday] = React.useState<boolean>(false)
  const streakGoal = 5
  const [isDarkMode, setIsDarkMode] = React.useState<boolean>(false)
  const [toastMessage, setToastMessage] = React.useState<string | null>(null)
  const [unlockedBadgeModal, setUnlockedBadgeModal] = React.useState<BadgeDefinition | null>(null)
  const knownBadgesRef = React.useRef<Set<string>>(new Set())

  const closeBadgeModal = React.useCallback(() => {
    setUnlockedBadgeModal(null)
  }, [])

  const checkNewBadges = React.useCallback(
    (params: {
      group: UserGroup
      hasPreTest: boolean
      preTestScore?: number | null
      hasPostTest: boolean
      postTestScore?: number | null
      practiceCount: number
      currentStreak: number
      bestStreak: number
    }) => {
      if (params.group !== "experimental") return

      const evaluated = evaluateStudentBadges({
        group: params.group,
        hasPreTest: params.hasPreTest,
        preTestScore: params.preTestScore,
        hasPostTest: params.hasPostTest,
        postTestScore: params.postTestScore,
        practiceCount: params.practiceCount,
        currentStreak: params.currentStreak,
        bestStreak: params.bestStreak,
      })

      let seenBadgeIds = new Set<string>()
      try {
        const stored = localStorage.getItem("gamelearning_seen_badges")
        if (stored) {
          seenBadgeIds = new Set(JSON.parse(stored))
        }
      } catch {}

      for (const id of knownBadgesRef.current) {
        seenBadgeIds.add(id)
      }

      if (seenBadgeIds.size === 0 && knownBadgesRef.current.size === 0) {
        const currentUnlockedIds = evaluated.badges.filter((b) => b.isUnlocked).map((b) => b.id)
        for (const id of currentUnlockedIds) {
          seenBadgeIds.add(id)
          knownBadgesRef.current.add(id)
        }
        try {
          localStorage.setItem("gamelearning_seen_badges", JSON.stringify(Array.from(seenBadgeIds)))
        } catch {}
        return
      }

      const newlyEarned = evaluated.badges.find((b) => b.isUnlocked && !seenBadgeIds.has(b.id))
      if (newlyEarned) {
        seenBadgeIds.add(newlyEarned.id)
        knownBadgesRef.current.add(newlyEarned.id)
        try {
          localStorage.setItem("gamelearning_seen_badges", JSON.stringify(Array.from(seenBadgeIds)))
        } catch {}

        setUnlockedBadgeModal(newlyEarned)
      }
    },
    []
  )

  const showToast = React.useCallback((msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3500)
  }, [])

  const updateStreakState = React.useCallback(
    (streakData: {
      currentStreak: number
      bestStreak?: number
      todayQuestionsCount?: number
      streakCompletedToday?: boolean
    }) => {
      setUserStreak(streakData.currentStreak)
      if (streakData.bestStreak !== undefined) setBestStreak(streakData.bestStreak)
      if (streakData.todayQuestionsCount !== undefined) setTodayQuestionsCount(streakData.todayQuestionsCount)
      if (streakData.streakCompletedToday !== undefined) setStreakCompletedToday(streakData.streakCompletedToday)
    },
    []
  )

  const refreshStatus = React.useCallback(async (overrideId?: string, overrideCode?: string) => {
    try {
      const activeId = overrideId || userId
      const activeCode = overrideCode || userCode
      const params = new URLSearchParams()
      if (activeId) params.set("studentId", activeId)
      if (activeCode) params.set("code", activeCode)
      const queryStr = params.toString() ? `?${params.toString()}` : ""

      const res = await fetch(`/api/student/status${queryStr}`)
      const json = await res.json()
      if (json.ok && json.student) {
        const s = json.student
        setHasPreTest(Boolean(s.hasPreTest))
        if (s.preTestScore !== null && s.preTestScore !== undefined) {
          setPreTestScore(s.preTestScore)
        }
        setHasPostTest(Boolean(s.hasPostTest))
        if (s.postTestScore !== null && s.postTestScore !== undefined) {
          setPostTestScore(s.postTestScore)
        }
        if (s.delta !== null && s.delta !== undefined) {
          setDelta(s.delta)
        }
        if (s.hasSurveySubmitted !== undefined) {
          setHasSurveySubmitted(Boolean(s.hasSurveySubmitted))
        }
        if (s.conspectusRead !== undefined) {
          setConspectusRead(Boolean(s.conspectusRead))
        }
        if (s.isPostTestUnlocked !== undefined) {
          setIsPostTestUnlocked(Boolean(s.isPostTestUnlocked))
        }
        if (s.practiceCount !== undefined) {
          setPracticeCount(s.practiceCount)
        }
        if (s.totalPoints) {
          setUserXP(s.totalPoints)
        }
        if (s.group) {
          setUserGroup(s.group)
        }
        if (s.currentStreak !== undefined) {
          setUserStreak(s.currentStreak)
        }
        if (s.bestStreak !== undefined) {
          setBestStreak(s.bestStreak)
        }
        if (s.totalActiveDays !== undefined) {
          setTotalActiveDays(s.totalActiveDays)
        }
        if (s.todayQuestionsCount !== undefined) {
          setTodayQuestionsCount(s.todayQuestionsCount)
        }
        if (s.streakCompletedToday !== undefined) {
          setStreakCompletedToday(Boolean(s.streakCompletedToday))
        }
        if (s.streakReset && (s.group || "experimental") === "experimental") {
          showToast("Стрік скинуто до 0 через пропущений день. Зробіть 5 завдань сьогодні, щоб розпочати новий стрік!")
        }
        if (s.hasPostTest) {
          setCurrentStageState("completed")
        } else if (!s.hasPreTest && s.role !== "admin") {
          setCurrentStageState("pre_test")
        } else if (s.hasPreTest) {
          setCurrentStageState("study")
        }

        checkNewBadges({
          group: s.group || "experimental",
          hasPreTest: Boolean(s.hasPreTest),
          preTestScore: s.preTestScore,
          hasPostTest: Boolean(s.hasPostTest),
          postTestScore: s.postTestScore,
          practiceCount: s.practiceCount || 0,
          currentStreak: s.currentStreak || 0,
          bestStreak: s.bestStreak || 0,
        })
      }
    } catch {
    }
  }, [showToast, userId, userCode, checkNewBadges])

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

      let u: AuthUserData | null = null
      const savedUserJson = getCookie(USER_COOKIE_KEY)
      if (savedUserJson) {
        try {
          u = JSON.parse(savedUserJson) as AuthUserData
        } catch {}
      }

      if (!u && typeof window !== "undefined") {
        try {
          const localUserJson = localStorage.getItem(USER_COOKIE_KEY) || localStorage.getItem("gamelearning_user_local")
          if (localUserJson) {
            u = JSON.parse(localUserJson) as AuthUserData
          }
        } catch {}
      }

      if (u) {
        setIsAuthenticated(true)
        setUserId(u.id || "")
        setUserName(u.name || "Учень")
        setUserCode(u.code || "")
        setUserGrade(u.grade || "11-А")
        setUserGroup(u.group || "experimental")
        setRole(u.role || "student")
        if (u.hasPreTest !== undefined) {
          setHasPreTest(u.hasPreTest)
        }
        if (u.preTestScore !== undefined) {
          setPreTestScore(u.preTestScore)
        }
        refreshStatus(u.id, u.code)
      }
    } catch {
    } finally {
      setIsLoadingAuth(false)
    }
  }, [])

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
        grade: u.grade || "11-А",
        group: u.group || "experimental",
        role: u.role || "student",
      }
      setIsAuthenticated(true)
      setUserId(authUser.id)
      setUserName(authUser.name)
      setUserCode(authUser.code)
      setUserGrade(authUser.grade)
      setUserGroup(authUser.group)
      setRole(authUser.role)

      setCookie(USER_COOKIE_KEY, JSON.stringify(authUser), 30)
      try {
        localStorage.setItem(USER_COOKIE_KEY, JSON.stringify(authUser))
        localStorage.setItem("gamelearning_user_local", JSON.stringify(authUser))
      } catch {}

      refreshStatus(authUser.id, authUser.code)
    }
  }, [sessionData, isPending, refreshStatus])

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
      setUserId(userData.id)
      setUserName(userData.name)
      setUserCode(userData.code)
      setUserGrade(userData.grade)
      setUserGroup(userData.group)
      setRole(userData.role)

      const initialHasPreTest = Boolean(userData.hasPreTest)
      setHasPreTest(initialHasPreTest)
      if (userData.preTestScore !== undefined) {
        setPreTestScore(userData.preTestScore)
      }

      setCookie(USER_COOKIE_KEY, JSON.stringify({ ...userData, hasPreTest: initialHasPreTest }), 30)
      try {
        localStorage.setItem(USER_COOKIE_KEY, JSON.stringify({ ...userData, hasPreTest: initialHasPreTest }))
        localStorage.setItem("gamelearning_user_local", JSON.stringify({ ...userData, hasPreTest: initialHasPreTest }))
      } catch {}

      if (userData.role === "admin") {
        showToast("Успішний вхід у панель викладача")
        router.push("/admin")
      } else {
        showToast(
          `Вітаємо, ${userData.name}! Група: ${
            userData.group === "experimental" ? "Експериментальна" : "Контрольна"
          }`
        )
        if (!initialHasPreTest) {
          setCurrentStageState("pre_test")
          router.push("/courses")
        } else {
          setCurrentStageState("study")
          router.push("/courses")
        }
      }

      refreshStatus()
    },
    [router, showToast, refreshStatus]
  )

  const confirmConspectusRead = React.useCallback(async () => {
    try {
      const activeId = userId || (typeof window !== "undefined" ? (JSON.parse(localStorage.getItem(USER_COOKIE_KEY) || "{}").id || "") : "")
      const activeCode = userCode || (typeof window !== "undefined" ? (JSON.parse(localStorage.getItem(USER_COOKIE_KEY) || "{}").code || "") : "")

      const res = await fetch("/api/student/conspectus-read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: activeId, studentCode: activeCode }),
      })
      const json = await res.json()
      if (json.ok) {
        setConspectusRead(true)
        if (json.practiceCount !== undefined) {
          setPracticeCount(json.practiceCount)
        }
        if (json.isPostTestUnlocked) {
          setIsPostTestUnlocked(true)
          showToast("🎉 Чудово! Вихідний тест розблоковано! Ви можете перейти до його складання.")
        } else {
          showToast("✓ Опрацювання конспекту підтверджено!")
        }
        await refreshStatus(activeId, activeCode)
        return json
      } else {
        showToast(json.error || "Не вдалося зберегти статус")
        return { ok: false, message: json.error }
      }
    } catch {
      showToast("Помилка зв'язку із сервером")
      return { ok: false, message: "Network error" }
    }
  }, [refreshStatus, showToast, userId, userCode])

  const logout = React.useCallback(async () => {
    try {
      await authClient.signOut()
    } catch {
    }
    removeCookie(USER_COOKIE_KEY)
    try {
      localStorage.removeItem(USER_COOKIE_KEY)
      localStorage.removeItem("gamelearning_user_local")
    } catch {}
    setIsAuthenticated(false)
    setUserId("")
    setUserName("Гість")
    setUserCode("")
    setRole("student")
    setHasPreTest(false)
    setPreTestScore(null)
    setHasPostTest(false)
    setPostTestScore(null)
    setDelta(null)
    setConspectusRead(false)
    setIsPostTestUnlocked(false)
    setPracticeCount(0)
    showToast("Ви вийшли з акаунта")
    router.push("/login")
  }, [router, showToast])

  const setCurrentStage = React.useCallback((stage: StudyStage) => {
    setCurrentStageState(stage)
  }, [])

  const handlePreTestComplete = React.useCallback(
    (scorePercentage: number) => {
      setPreTestScore(scorePercentage)
      setHasPreTest(true)
      setCurrentStageState("study")

      let raw = getCookie(USER_COOKIE_KEY)
      if (!raw && typeof window !== "undefined") {
        raw = localStorage.getItem(USER_COOKIE_KEY) || localStorage.getItem("gamelearning_user_local")
      }
      if (raw) {
        try {
          const parsed = JSON.parse(raw)
          const updated = { ...parsed, hasPreTest: true, preTestScore: scorePercentage }
          setCookie(USER_COOKIE_KEY, JSON.stringify(updated), 30)
          localStorage.setItem(USER_COOKIE_KEY, JSON.stringify(updated))
          localStorage.setItem("gamelearning_user_local", JSON.stringify(updated))
        } catch {}
      }

      showToast("Вхідний тест завершено та записано в БД! Доступ відкрито.")
      router.push("/study")
    },
    [router, showToast]
  )

  const handleStudyComplete = React.useCallback(() => {
    showToast("Теоретичний та практичний блок пройдено.")
  }, [showToast])

  const handlePostTestComplete = React.useCallback(
    (scorePercentage: number) => {
      setPostTestScore(scorePercentage)
      setHasPostTest(true)
      setCurrentStageState("completed")
      showToast("🎉 Вихідний тест успішно завершено! Результати збережено в базі даних.")
      refreshStatus()
      router.push("/courses")
    },
    [router, showToast, refreshStatus]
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
        userId,
        userName,
        userCode,
        userGrade,
        userGroup,
        role,
        currentStage,
        hasPreTest,
        preTestScore,
        hasPostTest,
        postTestScore,
        delta,
        hasSurveySubmitted,
        conspectusRead,
        isPostTestUnlocked,
        practiceCount,
        practiceRequired,
        userXP,
        userStreak,
        bestStreak,
        totalActiveDays,
        todayQuestionsCount,
        streakGoal,
        streakCompletedToday,
        isDarkMode,
        toastMessage,
        unlockedBadgeModal,
        closeBadgeModal,
        login,
        logout,
        toggleTheme,
        setCurrentStage,
        handlePreTestComplete,
        handleStudyComplete,
        handlePostTestComplete,
        confirmConspectusRead,
        earnXP,
        updateStreakState,
        showToast,
        refreshStatus,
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
