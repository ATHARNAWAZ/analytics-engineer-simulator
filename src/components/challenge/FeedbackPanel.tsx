import { motion } from 'framer-motion'
import { CheckCircle, XCircle, TrendingUp, MessageSquare, Zap } from 'lucide-react'
import type { Feedback } from '../../services/claudeService'
import { CodeEditor } from './CodeEditor'
import type { Language } from '../../types/question'

interface Props {
  feedback: Feedback
  idealAnswer: string
  explanation: string
  language?: Language
}

export function FeedbackPanel({ feedback, idealAnswer, explanation, language }: Props) {
  const scoreColor =
    feedback.score >= 80
      ? 'text-green-400'
      : feedback.score >= 60
      ? 'text-yellow-400'
      : 'text-red-400'

  const scoreBg =
    feedback.score >= 80
      ? 'bg-green-500/10 border-green-500/30'
      : feedback.score >= 60
      ? 'bg-yellow-500/10 border-yellow-500/30'
      : 'bg-red-500/10 border-red-500/30'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Score Header */}
      <div className={`rounded-xl p-4 border ${scoreBg} flex items-center gap-4`}>
        {feedback.isCorrect ? (
          <CheckCircle size={32} className="text-green-400 flex-shrink-0" />
        ) : (
          <XCircle size={32} className="text-red-400 flex-shrink-0" />
        )}
        <div className="flex-1">
          <div className="flex items-baseline gap-2">
            <span className={`text-4xl font-bold ${scoreColor}`}>{feedback.score}</span>
            <span className="text-slate-400 text-sm">/100</span>
          </div>
          <p className="text-slate-300 text-sm mt-1">{feedback.summary}</p>
        </div>
        <div className="flex items-center gap-1 text-yellow-400">
          <Zap size={16} />
          <span className="font-bold">+{feedback.xpEarned} XP</span>
        </div>
      </div>

      {/* Strengths & Improvements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {feedback.strengths.length > 0 && (
          <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
            <h4 className="text-green-400 font-medium text-sm mb-2 flex items-center gap-1.5">
              <CheckCircle size={14} /> Strengths
            </h4>
            <ul className="space-y-1">
              {feedback.strengths.map((s, i) => (
                <li key={i} className="text-slate-300 text-xs flex gap-2">
                  <span className="text-green-500 mt-0.5">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
        {feedback.improvements.length > 0 && (
          <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-4">
            <h4 className="text-blue-400 font-medium text-sm mb-2 flex items-center gap-1.5">
              <TrendingUp size={14} /> To Improve
            </h4>
            <ul className="space-y-1">
              {feedback.improvements.map((s, i) => (
                <li key={i} className="text-slate-300 text-xs flex gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Ideal Answer */}
      <div className="bg-[#0f1117] border border-[#2d3148] rounded-lg p-4">
        <h4 className="text-slate-200 font-medium text-sm mb-3">Ideal Answer</h4>
        {language ? (
          <CodeEditor
            value={idealAnswer}
            onChange={() => {}}
            language={language}
            readOnly
            height="200px"
          />
        ) : (
          <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
            {idealAnswer}
          </p>
        )}
        <p className="text-slate-400 text-xs mt-3 leading-relaxed">{explanation}</p>
      </div>

      {/* Follow-up Question */}
      {feedback.followUpQuestion && (
        <div className="bg-[#5b6af0]/5 border border-[#5b6af0]/20 rounded-lg p-4">
          <h4 className="text-[#5b6af0] font-medium text-sm mb-1 flex items-center gap-1.5">
            <MessageSquare size={14} /> Follow-up Question
          </h4>
          <p className="text-slate-300 text-sm italic">{feedback.followUpQuestion}</p>
        </div>
      )}
    </motion.div>
  )
}
