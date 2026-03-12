import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { useProgressStore } from '../store/progressStore'
import { getQuestion } from '../data'

export function Results() {
  const { questionId } = useParams<{ questionId: string }>()
  const { questionHistory } = useProgressStore()

  const question = questionId ? getQuestion(questionId) : null
  const attempt = [...questionHistory].reverse().find((a) => a.questionId === questionId)

  if (!question || !attempt) {
    return (
      <div className="p-6 text-center">
        <p className="text-slate-400">No results found.</p>
        <Link to="/topics" className="text-[#5b6af0] mt-2 inline-block">
          Back to Topics
        </Link>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold text-white mb-2">Results</h2>
      <p className="text-slate-400 mb-6">{question.title}</p>

      <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-6 text-center mb-6">
        <div className="text-5xl font-bold text-[#5b6af0] mb-2">{attempt.score}</div>
        <div className="text-slate-400">/ 100</div>
        <div className={`mt-3 text-lg font-medium ${attempt.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
          {attempt.isCorrect ? 'Correct!' : 'Keep Practicing'}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-[#1a1d27] border border-[#2d3148] rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-white">{attempt.hintsUsed}</div>
          <div className="text-xs text-slate-500">Hints Used</div>
        </div>
        <div className="bg-[#1a1d27] border border-[#2d3148] rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-white">
            {Math.floor(attempt.timeSpent / 60)}:{(attempt.timeSpent % 60).toString().padStart(2, '0')}
          </div>
          <div className="text-xs text-slate-500">Time Spent</div>
        </div>
        <div className="bg-[#1a1d27] border border-[#2d3148] rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-yellow-400">+{Math.round(attempt.score / 2)}</div>
          <div className="text-xs text-slate-500">XP Earned</div>
        </div>
      </div>

      <div className="flex gap-3">
        <Link
          to={`/challenge/${question.topic}/${question.id}`}
          className="flex items-center gap-2 flex-1 justify-center bg-[#5b6af0] hover:bg-[#4a5ad0] text-white py-2.5 rounded-lg font-medium transition-colors"
        >
          <RotateCcw size={15} /> Try Again
        </Link>
        <Link
          to="/topics"
          className="flex items-center gap-2 flex-1 justify-center bg-[#1a1d27] border border-[#2d3148] text-slate-300 hover:text-white py-2.5 rounded-lg font-medium transition-colors"
        >
          <ArrowLeft size={15} /> All Topics
        </Link>
      </div>
    </div>
  )
}
