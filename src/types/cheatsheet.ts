import type { Topic } from './question'

export interface CheatSheetSection {
  id: string
  topic: Topic
  title: string
  content: string
  code?: string
  language?: string
}
