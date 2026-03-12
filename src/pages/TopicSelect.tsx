import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Shuffle } from 'lucide-react'
import { useProgressStore } from '../store/progressStore'
import { questionsByTopic, allQuestions } from '../data'
import { DifficultyBadge } from '../components/ui/DifficultyBadge'
import { ProgressBar } from '../components/ui/ProgressBar'
import type { Topic } from '../types/question'

const topicConfig = {
  sql: {
    label: 'SQL',
    description: 'Window functions, CTEs, joins, optimization',
    color: '#3b82f6',
    border: 'border-blue-500/30',
    bg: 'bg-blue-500/10',
    hover: 'hover:border-blue-500/60',
  },
  dbt: {
    label: 'dbt',
    description: 'Materialisations, testing, macros, snapshots',
    color: '#f97316',
    border: 'border-orange-500/30',
    bg: 'bg-orange-500/10',
    hover: 'hover:border-orange-500/60',
  },
  modeling: {
    label: 'Data Modeling',
    description: 'Star schema, SCD, Kimball, Data Vault',
    color: '#a855f7',
    border: 'border-purple-500/30',
    bg: 'bg-purple-500/10',
    hover: 'hover:border-purple-500/60',
  },
  python: {
    label: 'Python',
    description: 'pandas, data quality, file formats',
    color: '#eab308',
    border: 'border-yellow-500/30',
    bg: 'bg-yellow-500/10',
    hover: 'hover:border-yellow-500/60',
  },
}

export function TopicSelect() {
  const { topicProgress } = useProgressStore()

  const getRandomQuestion = () => {
    const q = allQuestions[Math.floor(Math.random() * allQuestions.length)]
    return `/challenge/${q.topic}/${q.id}`
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Choose a Topic</h2>
          <p className="text-slate-400 text-sm mt-0.5">52 questions across 4 key areas</p>
        </div>
        <Link
          to={getRandomQuestion()}
          className="flex items-center gap-2 bg-[#1a1d27] border border-[#2d3148] hover:border-[#5b6af0]/50 text-slate-300 hover:text-white px-4 py-2 rounded-lg text-sm transition-colors"
        >
          <Shuffle size={15} /> Random Question
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {(Object.keys(topicConfig) as Topic[]).map((topic, i) => {
          const config = topicConfig[topic]
          const stats = topicProgress[topic]
          const questions = questionsByTopic[topic]
          const diffCounts = {
            easy: questions.filter((q) => q.difficulty === 'easy').length,
            medium: questions.filter((q) => q.difficulty === 'medium').length,
            hard: questions.filter((q) => q.difficulty === 'hard').length,
          }

          return (
            <motion.div
              key={topic}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`bg-[#1a1d27] border ${config.border} ${config.hover} rounded-xl p-5 transition-colors`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-white">{config.label}</h3>
                  <p className="text-slate-400 text-sm mt-0.5">{config.description}</p>
                </div>
                <div className={`${config.bg} rounded-lg px-2 py-1`}>
                  <span className="text-xs font-bold" style={{ color: config.color }}>
                    {questions.length}Q
                  </span>
                </div>
              </div>

              {/* Difficulty breakdown */}
              <div className="flex gap-2 mb-4">
                <DifficultyBadge difficulty="easy" />
                <span className="text-xs text-slate-500">{diffCounts.easy}</span>
                <DifficultyBadge difficulty="medium" />
                <span className="text-xs text-slate-500">{diffCounts.medium}</span>
                <DifficultyBadge difficulty="hard" />
                <span className="text-xs text-slate-500">{diffCounts.hard}</span>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                  <span>{stats.attempted}/{stats.totalQuestions} attempted</span>
                  {stats.attempted > 0 && <span>Avg: {stats.avgScore}%</span>}
                </div>
                <ProgressBar
                  value={stats.attempted}
                  max={stats.totalQuestions}
                  color={config.color}
                  height="h-1.5"
                />
              </div>

              {/* Question list */}
              <div className="space-y-1.5 mb-4 max-h-48 overflow-y-auto">
                {questions.map((q) => (
                  <Link
                    key={q.id}
                    to={`/challenge/${topic}/${q.id}`}
                    className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-[#222539] transition-colors group"
                  >
                    <span className="text-xs text-slate-400 group-hover:text-slate-200 truncate flex-1">
                      {q.title}
                    </span>
                    <div className="flex items-center gap-1.5 ml-2">
                      <DifficultyBadge difficulty={q.difficulty} size="sm" />
                      <ArrowRight size={10} className="text-slate-600 group-hover:text-slate-400" />
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                to={`/challenge/${topic}/${questions[0].id}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg font-medium text-sm transition-colors"
                style={{ backgroundColor: `${config.color}20`, color: config.color }}
              >
                Start {config.label} <ArrowRight size={14} />
              </Link>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
