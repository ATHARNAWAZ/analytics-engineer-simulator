export interface TopicStats {
  attempted: number
  correct: number
  totalQuestions: number
  avgScore: number
  hintsUsed: number
  timeSpent: number
}

export interface QuestionAttempt {
  questionId: string
  topic: string
  score: number
  hintsUsed: number
  timeSpent: number
  attemptedAt: string
  isCorrect: boolean
}

export interface Achievement {
  id: string
  name: string
  description: string
  unlockedAt?: string
  icon: string
}

export interface ProgressState {
  totalXP: number
  streak: number
  lastActiveDate: string
  topicProgress: {
    sql: TopicStats
    dbt: TopicStats
    modeling: TopicStats
    python: TopicStats
  }
  questionHistory: QuestionAttempt[]
  achievements: Achievement[]
}
