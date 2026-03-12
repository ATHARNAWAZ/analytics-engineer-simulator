import { sqlQuestions } from './sql-questions'
import { dbtQuestions } from './dbt-questions'
import { modelingQuestions } from './modeling-questions'
import { pythonQuestions } from './python-questions'
import type { Question, Topic } from '../types/question'

export const allQuestions: Question[] = [
  ...sqlQuestions,
  ...dbtQuestions,
  ...modelingQuestions,
  ...pythonQuestions,
]

export const questionsByTopic: Record<Topic, Question[]> = {
  sql: sqlQuestions,
  dbt: dbtQuestions,
  modeling: modelingQuestions,
  python: pythonQuestions,
}

export function getQuestion(id: string): Question | undefined {
  return allQuestions.find((q) => q.id === id)
}

export function getQuestionsByTopic(topic: Topic): Question[] {
  return questionsByTopic[topic]
}

export { sqlQuestions, dbtQuestions, modelingQuestions, pythonQuestions }
export { cheatsheets } from './cheatsheets'
