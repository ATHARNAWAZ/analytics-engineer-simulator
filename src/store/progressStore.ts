import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ProgressState, TopicStats, QuestionAttempt, Achievement } from '../types/progress'

const defaultTopicStats = (): TopicStats => ({
  attempted: 0,
  correct: 0,
  totalQuestions: 0,
  avgScore: 0,
  hintsUsed: 0,
  timeSpent: 0,
})

const TOTAL_QUESTIONS: Record<string, number> = {
  sql: 15,
  dbt: 15,
  modeling: 12,
  python: 10,
}

const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-blood', name: 'First Blood', description: 'Complete your first question', icon: 'Zap' },
  { id: 'sql-master', name: 'SQL Master', description: 'Score 80%+ on 5 SQL questions', icon: 'Database' },
  { id: 'dbt-guru', name: 'dbt Guru', description: 'Complete all dbt questions', icon: 'GitBranch' },
  { id: 'perfectionist', name: 'Perfectionist', description: 'Score 100 on any question', icon: 'Star' },
  { id: 'streak-3', name: 'On a Roll', description: '3-day practice streak', icon: 'Flame' },
  { id: 'streak-7', name: 'Week Warrior', description: '7-day practice streak', icon: 'Trophy' },
  { id: 'hint-free', name: 'No Hints Needed', description: 'Answer 5 questions without using hints', icon: 'Brain' },
  { id: 'speed-demon', name: 'Speed Demon', description: 'Answer a hard question in under 2 minutes', icon: 'Timer' },
  { id: 'completionist', name: 'Completionist', description: 'Attempt all 52 questions', icon: 'CheckCircle' },
  { id: '500-xp', name: 'XP Hunter', description: 'Earn 500 total XP', icon: 'Award' },
]

interface ProgressStore extends ProgressState {
  recordAttempt: (attempt: QuestionAttempt) => void
  updateStreak: () => void
  checkAchievements: () => void
  resetProgress: () => void
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      totalXP: 0,
      streak: 0,
      lastActiveDate: '',
      topicProgress: {
        sql: { ...defaultTopicStats(), totalQuestions: TOTAL_QUESTIONS.sql },
        dbt: { ...defaultTopicStats(), totalQuestions: TOTAL_QUESTIONS.dbt },
        modeling: { ...defaultTopicStats(), totalQuestions: TOTAL_QUESTIONS.modeling },
        python: { ...defaultTopicStats(), totalQuestions: TOTAL_QUESTIONS.python },
      },
      questionHistory: [],
      achievements: [],

      recordAttempt: (attempt: QuestionAttempt) => {
        set((state) => {
          const topic = attempt.topic as keyof typeof state.topicProgress
          const topicStats = state.topicProgress[topic]
          const prevAttempts = topicStats.attempted
          const newAttempted = prevAttempts + 1
          const newCorrect = attempt.isCorrect ? topicStats.correct + 1 : topicStats.correct
          const newAvgScore =
            (topicStats.avgScore * prevAttempts + attempt.score) / newAttempted

          return {
            totalXP: state.totalXP + attempt.score / 2,
            questionHistory: [...state.questionHistory, attempt],
            topicProgress: {
              ...state.topicProgress,
              [topic]: {
                ...topicStats,
                attempted: newAttempted,
                correct: newCorrect,
                avgScore: Math.round(newAvgScore),
                hintsUsed: topicStats.hintsUsed + attempt.hintsUsed,
                timeSpent: topicStats.timeSpent + attempt.timeSpent,
              },
            },
          }
        })
        get().updateStreak()
        get().checkAchievements()
      },

      updateStreak: () => {
        const today = new Date().toISOString().split('T')[0]
        set((state) => {
          const last = state.lastActiveDate
          if (last === today) return {}
          const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
          const newStreak = last === yesterday ? state.streak + 1 : 1
          return { streak: newStreak, lastActiveDate: today }
        })
      },

      checkAchievements: () => {
        set((state) => {
          const newAchievements = [...state.achievements]
          const unlocked = new Set(newAchievements.map((a) => a.id))
          const now = new Date().toISOString()

          const unlock = (id: string) => {
            if (!unlocked.has(id)) {
              const achievement = ACHIEVEMENTS.find((a) => a.id === id)
              if (achievement) {
                newAchievements.push({ ...achievement, unlockedAt: now })
                unlocked.add(id)
              }
            }
          }

          // First Blood
          if (state.questionHistory.length >= 1) unlock('first-blood')

          // Perfect score
          if (state.questionHistory.some((q) => q.score >= 100)) unlock('perfectionist')

          // 500 XP
          if (state.totalXP >= 500) unlock('500-xp')

          // Streak achievements
          if (state.streak >= 3) unlock('streak-3')
          if (state.streak >= 7) unlock('streak-7')

          // SQL Master: 80%+ on 5 SQL questions
          const sqlGood = state.questionHistory.filter(
            (q) => q.topic === 'sql' && q.score >= 80
          )
          if (sqlGood.length >= 5) unlock('sql-master')

          // dbt guru: all dbt questions attempted
          if (state.topicProgress.dbt.attempted >= TOTAL_QUESTIONS.dbt) unlock('dbt-guru')

          // Hint-free: 5 questions without hints
          const noHintQuestions = state.questionHistory.filter((q) => q.hintsUsed === 0)
          if (noHintQuestions.length >= 5) unlock('hint-free')

          // Completionist
          const totalAttempted = Object.values(state.topicProgress).reduce(
            (sum, t) => sum + t.attempted,
            0
          )
          if (totalAttempted >= 52) unlock('completionist')

          return { achievements: newAchievements }
        })
      },

      resetProgress: () => {
        set({
          totalXP: 0,
          streak: 0,
          lastActiveDate: '',
          topicProgress: {
            sql: { ...defaultTopicStats(), totalQuestions: TOTAL_QUESTIONS.sql },
            dbt: { ...defaultTopicStats(), totalQuestions: TOTAL_QUESTIONS.dbt },
            modeling: { ...defaultTopicStats(), totalQuestions: TOTAL_QUESTIONS.modeling },
            python: { ...defaultTopicStats(), totalQuestions: TOTAL_QUESTIONS.python },
          },
          questionHistory: [],
          achievements: [],
        })
      },
    }),
    {
      name: 'ae-simulator-progress',
    }
  )
)
