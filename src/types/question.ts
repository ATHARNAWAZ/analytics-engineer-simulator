export type Topic = 'sql' | 'dbt' | 'modeling' | 'python'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type QuestionType = 'code' | 'multiple_choice' | 'text' | 'scenario'
export type Language = 'sql' | 'python' | 'yaml'

export interface Question {
  id: string
  topic: Topic
  difficulty: Difficulty
  type: QuestionType
  title: string
  description: string
  context?: string
  starterCode?: string
  language?: Language
  options?: string[]
  correctAnswer?: string
  hints: string[]
  tags: string[]
  companyContext?: string
  explanation: string
  idealAnswer: string
  timeLimit: number
}
