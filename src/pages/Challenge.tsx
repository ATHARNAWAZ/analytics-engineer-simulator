import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Send, Loader2 } from 'lucide-react'
import { getQuestion, questionsByTopic } from '../data'
import { useSessionStore } from '../store/sessionStore'
import { useProgressStore } from '../store/progressStore'
import { getAIFeedback } from '../services/claudeService'
import { QuestionCard } from '../components/challenge/QuestionCard'
import { CodeEditor } from '../components/challenge/CodeEditor'
import { MultipleChoice } from '../components/challenge/MultipleChoice'
import { TextAnswer } from '../components/challenge/TextAnswer'
import { HintPanel } from '../components/challenge/HintPanel'
import { FeedbackPanel } from '../components/challenge/FeedbackPanel'
import { Timer } from '../components/ui/Timer'
import type { Topic } from '../types/question'

export function Challenge() {
  const { topicId, questionId } = useParams<{ topicId: string; questionId: string }>()
  const navigate = useNavigate()
  const [showCelebration, setShowCelebration] = useState(false)

  const {
    currentQuestion,
    userAnswer,
    selectedOption,
    hintsRevealed,
    timeElapsed,
    isSubmitted,
    feedback,
    isLoadingFeedback,
    setCurrentQuestion,
    setUserAnswer,
    setSelectedOption,
    submitAnswer,
    setFeedback,
    setLoadingFeedback,
    resetSession,
  } = useSessionStore()

  const { recordAttempt } = useProgressStore()

  // Load question
  useEffect(() => {
    if (!questionId) return
    const q = getQuestion(questionId)
    if (q) {
      resetSession()
      setCurrentQuestion(q)
    } else {
      navigate('/topics')
    }
  }, [questionId])

  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-[#5b6af0]" size={32} />
      </div>
    )
  }

  const topic = topicId as Topic
  const questions = questionsByTopic[topic] || []
  const currentIndex = questions.findIndex((q) => q.id === questionId)
  const prevQuestion = currentIndex > 0 ? questions[currentIndex - 1] : null
  const nextQuestion = currentIndex < questions.length - 1 ? questions[currentIndex + 1] : null

  const getAnswerValue = () => {
    if (currentQuestion.type === 'multiple_choice') return selectedOption || ''
    return userAnswer
  }

  const handleSubmit = async () => {
    const answer = getAnswerValue()
    if (!answer.trim()) return

    submitAnswer()
    setLoadingFeedback(true)

    try {
      const result = await getAIFeedback(
        currentQuestion,
        answer,
        hintsRevealed,
        timeElapsed
      )
      setFeedback(result)
      recordAttempt({
        questionId: currentQuestion.id,
        topic: currentQuestion.topic,
        score: result.score,
        hintsUsed: hintsRevealed,
        timeSpent: timeElapsed,
        attemptedAt: new Date().toISOString(),
        isCorrect: result.isCorrect,
      })
      if (result.isCorrect) setShowCelebration(true)
    } catch (err) {
      console.error(err)
    } finally {
      setLoadingFeedback(false)
    }
  }

  const renderAnswerInput = () => {
    switch (currentQuestion.type) {
      case 'code':
        return (
          <CodeEditor
            value={userAnswer}
            onChange={setUserAnswer}
            language={currentQuestion.language}
            readOnly={isSubmitted}
            height="280px"
          />
        )
      case 'multiple_choice':
        return (
          <MultipleChoice
            options={currentQuestion.options || []}
            selected={selectedOption}
            onSelect={setSelectedOption}
            correctAnswer={isSubmitted ? currentQuestion.correctAnswer : undefined}
            isSubmitted={isSubmitted}
          />
        )
      case 'text':
      case 'scenario':
        return (
          <TextAnswer
            value={userAnswer}
            onChange={setUserAnswer}
            readOnly={isSubmitted}
          />
        )
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Navigation */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <Link
            to="/topics"
            className="flex items-center gap-1 text-slate-400 hover:text-slate-200 text-sm transition-colors"
          >
            <ChevronLeft size={16} /> Topics
          </Link>
          <span className="text-slate-600">|</span>
          <span className="text-sm text-slate-400">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>
        <Timer timeLimit={currentQuestion.timeLimit} isRunning={!isSubmitted} />
      </div>

      {/* Question */}
      <QuestionCard question={currentQuestion} />

      <div className="mt-5 space-y-4">
        {/* Answer Input */}
        <div>
          <h3 className="text-sm font-medium text-slate-300 mb-2">Your Answer</h3>
          {renderAnswerInput()}
        </div>

        {/* Hints */}
        {!isSubmitted && (
          <HintPanel hints={currentQuestion.hints} />
        )}

        {/* Submit Button */}
        {!isSubmitted && (
          <button
            onClick={handleSubmit}
            disabled={!getAnswerValue().trim()}
            className="w-full flex items-center justify-center gap-2 bg-[#5b6af0] hover:bg-[#4a5ad0] disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-xl font-medium transition-colors"
          >
            <Send size={16} /> Submit Answer
          </button>
        )}

        {/* Loading */}
        {isLoadingFeedback && (
          <div className="flex items-center justify-center gap-3 py-8">
            <Loader2 className="animate-spin text-[#5b6af0]" size={24} />
            <span className="text-slate-400">Getting AI feedback...</span>
          </div>
        )}

        {/* Feedback */}
        {feedback && !isLoadingFeedback && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <FeedbackPanel
              feedback={feedback}
              idealAnswer={currentQuestion.idealAnswer}
              explanation={currentQuestion.explanation}
              language={currentQuestion.language}
            />
          </motion.div>
        )}

        {/* Navigation between questions */}
        {isSubmitted && (
          <div className="flex items-center justify-between pt-2">
            {prevQuestion ? (
              <Link
                to={`/challenge/${topic}/${prevQuestion.id}`}
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"
              >
                <ChevronLeft size={16} /> Previous
              </Link>
            ) : <div />}
            {nextQuestion ? (
              <Link
                to={`/challenge/${topic}/${nextQuestion.id}`}
                className="flex items-center gap-2 bg-[#5b6af0] hover:bg-[#4a5ad0] text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Next Question <ChevronRight size={16} />
              </Link>
            ) : (
              <Link
                to="/topics"
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                All Done! <ChevronRight size={16} />
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Celebration */}
      {showCelebration && (
        <div className="fixed bottom-6 right-6 bg-[#1a1d27] border border-green-500/50 rounded-xl p-4 shadow-2xl">
          <p className="text-green-400 font-bold">Correct!</p>
          <p className="text-slate-300 text-sm">+{feedback?.xpEarned} XP earned</p>
          <button
            onClick={() => setShowCelebration(false)}
            className="mt-2 text-xs text-slate-500 hover:text-slate-300"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  )
}
