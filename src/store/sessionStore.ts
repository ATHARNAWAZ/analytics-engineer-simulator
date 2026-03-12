import { create } from 'zustand'
import type { Question } from '../types/question'
import type { Feedback } from '../services/claudeService'

interface SessionState {
  currentQuestion: Question | null
  userAnswer: string
  selectedOption: string | null
  hintsRevealed: number
  timeElapsed: number
  isSubmitted: boolean
  feedback: Feedback | null
  isLoadingFeedback: boolean
  mockInterviewQuestions: Question[]
  mockInterviewIndex: number
  mockInterviewActive: boolean

  setCurrentQuestion: (question: Question) => void
  setUserAnswer: (answer: string) => void
  setSelectedOption: (option: string) => void
  revealHint: () => void
  setTimeElapsed: (time: number) => void
  submitAnswer: () => void
  setFeedback: (feedback: Feedback) => void
  setLoadingFeedback: (loading: boolean) => void
  resetSession: () => void
  startMockInterview: (questions: Question[]) => void
  nextMockQuestion: () => void
  endMockInterview: () => void
}

export const useSessionStore = create<SessionState>()((set) => ({
  currentQuestion: null,
  userAnswer: '',
  selectedOption: null,
  hintsRevealed: 0,
  timeElapsed: 0,
  isSubmitted: false,
  feedback: null,
  isLoadingFeedback: false,
  mockInterviewQuestions: [],
  mockInterviewIndex: 0,
  mockInterviewActive: false,

  setCurrentQuestion: (question) =>
    set({
      currentQuestion: question,
      userAnswer: question.starterCode || '',
      selectedOption: null,
      hintsRevealed: 0,
      timeElapsed: 0,
      isSubmitted: false,
      feedback: null,
      isLoadingFeedback: false,
    }),

  setUserAnswer: (answer) => set({ userAnswer: answer }),
  setSelectedOption: (option) => set({ selectedOption: option }),

  revealHint: () =>
    set((state) => ({
      hintsRevealed: Math.min(
        state.hintsRevealed + 1,
        state.currentQuestion?.hints.length ?? 0
      ),
    })),

  setTimeElapsed: (time) => set({ timeElapsed: time }),
  submitAnswer: () => set({ isSubmitted: true }),
  setFeedback: (feedback) => set({ feedback }),
  setLoadingFeedback: (loading) => set({ isLoadingFeedback: loading }),

  resetSession: () =>
    set({
      currentQuestion: null,
      userAnswer: '',
      selectedOption: null,
      hintsRevealed: 0,
      timeElapsed: 0,
      isSubmitted: false,
      feedback: null,
      isLoadingFeedback: false,
    }),

  startMockInterview: (questions) =>
    set({
      mockInterviewQuestions: questions,
      mockInterviewIndex: 0,
      mockInterviewActive: true,
    }),

  nextMockQuestion: () =>
    set((state) => ({
      mockInterviewIndex: state.mockInterviewIndex + 1,
    })),

  endMockInterview: () =>
    set({
      mockInterviewActive: false,
      mockInterviewQuestions: [],
      mockInterviewIndex: 0,
    }),
}))
