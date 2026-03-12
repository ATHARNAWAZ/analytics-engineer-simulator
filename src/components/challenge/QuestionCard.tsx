import { Building2 } from 'lucide-react'
import { DifficultyBadge } from '../ui/DifficultyBadge'
import { TopicBadge } from '../ui/TopicBadge'
import type { Question } from '../../types/question'

interface Props {
  question: Question
}

export function QuestionCard({ question }: Props) {
  return (
    <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-5">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <TopicBadge topic={question.topic} />
        <DifficultyBadge difficulty={question.difficulty} />
        {question.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-xs bg-slate-700/50 text-slate-400 rounded-full border border-slate-600/30"
          >
            #{tag}
          </span>
        ))}
      </div>

      <h2 className="text-lg font-bold text-white mb-2">{question.title}</h2>
      <p className="text-slate-300 text-sm leading-relaxed">{question.description}</p>

      {question.context && (
        <div className="mt-3 p-3 bg-[#0f1117] rounded-lg border border-[#2d3148]">
          <p className="text-slate-400 text-xs leading-relaxed">{question.context}</p>
        </div>
      )}

      {question.companyContext && (
        <div className="mt-3 flex items-center gap-2 text-slate-500 text-xs">
          <Building2 size={12} />
          <span>{question.companyContext}</span>
        </div>
      )}
    </div>
  )
}
