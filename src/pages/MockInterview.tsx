import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, ChevronRight, Loader2, RefreshCw, Trophy } from 'lucide-react'
import { allQuestions } from '../data'
import { getAIFeedback, getMockInterviewFeedback } from '../services/claudeService'
import { useProgressStore } from '../store/progressStore'
import { QuestionCard } from '../components/challenge/QuestionCard'
import { CodeEditor } from '../components/challenge/CodeEditor'
import { MultipleChoice } from '../components/challenge/MultipleChoice'
import { TextAnswer } from '../components/challenge/TextAnswer'
import { DifficultyBadge } from '../components/ui/DifficultyBadge'
import { TopicBadge } from '../components/ui/TopicBadge'
import type { Question } from '../types/question'

type InterviewState = 'setup' | 'active' | 'reviewing' | 'complete'

const INTERVIEW_SIZES = [5, 10, 15]

function selectMixedQuestions(count: number): Question[] {
  const shuffled = [...allQuestions].sort(() => Math.random() - 0.5)
  // Try to get a mix of topics
  const topics = ['sql', 'dbt', 'modeling', 'python']
  const perTopic = Math.floor(count / 4)
  const selected: Question[] = []

  for (const topic of topics) {
    const topicQs = shuffled.filter((q) => q.topic === topic).slice(0, perTopic)
    selected.push(...topicQs)
  }

  // Fill remaining
  const remaining = shuffled.filter((q) => !selected.includes(q)).slice(0, count - selected.length)
  selected.push(...remaining)

  return selected.slice(0, count).sort(() => Math.random() - 0.5)
}

export function MockInterview() {
  const [state, setState] = useState<InterviewState>('setup')
  const [questionCount, setQuestionCount] = useState(5)
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const [overallFeedback, setOverallFeedback] = useState('')
  const [isLoadingFeedback, setIsLoadingFeedback] = useState(false)
  const [scores, setScores] = useState<Record<string, number>>({})

  const { recordAttempt } = useProgressStore()

  const startInterview = () => {
    const qs = selectMixedQuestions(questionCount)
    setQuestions(qs)
    setCurrentIndex(0)
    setAnswers({})
    setSelectedOptions({})
    setScores({})
    setOverallFeedback('')
    setState('active')
  }

  const getCurrentAnswer = () => {
    const q = questions[currentIndex]
    if (!q) return ''
    if (q.type === 'multiple_choice') return selectedOptions[q.id] || ''
    return answers[q.id] || q.starterCode || ''
  }

  const handleNext = async () => {
    const q = questions[currentIndex]
    const answer = getCurrentAnswer()

    // Get quick feedback for this question
    try {
      const fb = await getAIFeedback(q, answer, 0, 60)
      setScores((prev) => ({ ...prev, [q.id]: fb.score }))
      recordAttempt({
        questionId: q.id,
        topic: q.topic,
        score: fb.score,
        hintsUsed: 0,
        timeSpent: 60,
        attemptedAt: new Date().toISOString(),
        isCorrect: fb.isCorrect,
      })
    } catch {
      setScores((prev) => ({ ...prev, [q.id]: 0 }))
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setState('reviewing')
      await fetchOverallFeedback()
    }
  }

  const fetchOverallFeedback = async () => {
    setIsLoadingFeedback(true)
    const allAnswers: Record<string, string> = {}
    for (const q of questions) {
      if (q.type === 'multiple_choice') {
        allAnswers[q.id] = selectedOptions[q.id] || ''
      } else {
        allAnswers[q.id] = answers[q.id] || q.starterCode || ''
      }
    }
    try {
      const feedback = await getMockInterviewFeedback(questions, allAnswers)
      setOverallFeedback(feedback)
    } catch {
      setOverallFeedback('Unable to generate AI feedback. Please check your API key.')
    } finally {
      setIsLoadingFeedback(false)
      setState('complete')
    }
  }

  const avgScore = Object.values(scores).length > 0
    ? Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length)
    : 0

  // Setup screen
  if (state === 'setup') {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#5b6af0]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Trophy size={32} className="text-[#5b6af0]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Mock Interview</h2>
          <p className="text-slate-400">
            Simulate a real AE interview with mixed questions across SQL, dbt, Data Modeling, and Python.
            Get an AI overall assessment at the end.
          </p>
        </div>

        <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-6 mb-6">
          <h3 className="font-semibold text-slate-200 mb-4">Number of Questions</h3>
          <div className="flex gap-3">
            {INTERVIEW_SIZES.map((size) => (
              <button
                key={size}
                onClick={() => setQuestionCount(size)}
                className={`flex-1 py-3 rounded-lg font-medium text-sm border transition-colors ${
                  questionCount === size
                    ? 'bg-[#5b6af0] border-[#5b6af0] text-white'
                    : 'bg-[#0f1117] border-[#2d3148] text-slate-400 hover:text-white'
                }`}
              >
                {size} Questions
                <span className="block text-xs opacity-60 mt-0.5">
                  ~{size * 5} mins
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-5 mb-6 text-sm text-slate-400 space-y-2">
          <p>Mixed questions from all 4 topics</p>
          <p>AI feedback on each answer</p>
          <p>Overall performance assessment at the end</p>
        </div>

        <button
          onClick={startInterview}
          className="w-full flex items-center justify-center gap-2 bg-[#5b6af0] hover:bg-[#4a5ad0] text-white py-3 rounded-xl font-medium transition-colors"
        >
          <Play size={16} /> Start Mock Interview
        </button>
      </div>
    )
  }

  // Active interview
  if (state === 'active') {
    const q = questions[currentIndex]
    if (!q) return null

    return (
      <div className="p-6 max-w-3xl mx-auto">
        {/* Progress */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-400">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <div className="flex gap-1">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i < currentIndex
                      ? 'bg-green-400 w-4'
                      : i === currentIndex
                      ? 'bg-[#5b6af0] w-4'
                      : 'bg-[#2d3148] w-4'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <QuestionCard question={q} />

        <div className="mt-5 space-y-4">
          {q.type === 'code' && (
            <CodeEditor
              value={answers[q.id] ?? (q.starterCode || '')}
              onChange={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
              language={q.language}
              height="250px"
            />
          )}
          {q.type === 'multiple_choice' && (
            <MultipleChoice
              options={q.options || []}
              selected={selectedOptions[q.id] || null}
              onSelect={(opt) => setSelectedOptions((prev) => ({ ...prev, [q.id]: opt }))}
              isSubmitted={false}
            />
          )}
          {(q.type === 'text' || q.type === 'scenario') && (
            <TextAnswer
              value={answers[q.id] || ''}
              onChange={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
              placeholder="Answer as you would in a real interview..."
            />
          )}

          <button
            onClick={handleNext}
            className="w-full flex items-center justify-center gap-2 bg-[#5b6af0] hover:bg-[#4a5ad0] text-white py-3 rounded-xl font-medium transition-colors"
          >
            {currentIndex < questions.length - 1 ? (
              <>Next Question <ChevronRight size={16} /></>
            ) : (
              <>Finish & Get Feedback <Trophy size={16} /></>
            )}
          </button>
        </div>
      </div>
    )
  }

  // Reviewing / Complete
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-yellow-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Trophy size={32} className="text-yellow-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">Interview Complete!</h2>
        <p className="text-slate-400 mt-1">
          Overall score: <span className="text-white font-bold">{avgScore}/100</span>
        </p>
      </div>

      {/* Per-question scores */}
      <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-5 mb-6">
        <h3 className="font-semibold text-slate-200 mb-4">Question Breakdown</h3>
        <div className="space-y-3">
          {questions.map((q, i) => {
            const score = scores[q.id] ?? null
            return (
              <div key={q.id} className="flex items-center gap-3">
                <span className="text-slate-500 text-sm w-6">{i + 1}.</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-300 truncate">{q.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <TopicBadge topic={q.topic} size="sm" />
                    <DifficultyBadge difficulty={q.difficulty} size="sm" />
                  </div>
                </div>
                {score !== null ? (
                  <span className={`text-sm font-bold ${score >= 70 ? 'text-green-400' : 'text-red-400'}`}>
                    {score}/100
                  </span>
                ) : (
                  <Loader2 size={14} className="animate-spin text-slate-500" />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Overall AI Feedback */}
      <AnimatePresence>
        {state === 'complete' && overallFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#1a1d27] border border-[#5b6af0]/30 rounded-xl p-5 mb-6"
          >
            <h3 className="font-semibold text-slate-200 mb-3">AI Performance Assessment</h3>
            <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
              {overallFeedback}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isLoadingFeedback && (
        <div className="flex items-center justify-center gap-3 py-8">
          <Loader2 className="animate-spin text-[#5b6af0]" size={24} />
          <span className="text-slate-400">Generating performance assessment...</span>
        </div>
      )}

      <button
        onClick={() => setState('setup')}
        className="w-full flex items-center justify-center gap-2 bg-[#1a1d27] border border-[#2d3148] hover:border-[#5b6af0]/50 text-slate-300 hover:text-white py-3 rounded-xl font-medium transition-colors"
      >
        <RefreshCw size={16} /> Start New Interview
      </button>
    </div>
  )
}
