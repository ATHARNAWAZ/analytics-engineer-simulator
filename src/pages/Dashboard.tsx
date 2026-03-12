import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, TrendingUp, Mic, Zap, Flame, Trophy } from 'lucide-react'
import { useProgressStore } from '../store/progressStore'
import { ProgressBar } from '../components/ui/ProgressBar'
import { SkillRadar } from '../components/ui/SkillRadar'

const topicColors: Record<string, string> = {
  sql: '#3b82f6',
  dbt: '#f97316',
  modeling: '#a855f7',
  python: '#eab308',
}

const topicLabels: Record<string, string> = {
  sql: 'SQL',
  dbt: 'dbt',
  modeling: 'Data Modeling',
  python: 'Python',
}

export function Dashboard() {
  const { totalXP, streak, topicProgress, questionHistory, achievements } = useProgressStore()

  const recentAttempts = [...questionHistory].reverse().slice(0, 5)
  const totalAttempted = Object.values(topicProgress).reduce((s, t) => s + t.attempted, 0)
  const totalCorrect = Object.values(topicProgress).reduce((s, t) => s + t.correct, 0)
  const overallAccuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#5b6af0]/20 to-[#1a1d27] border border-[#5b6af0]/30 rounded-2xl p-6"
      >
        <h2 className="text-2xl font-bold text-white mb-1">
          Ready to ace your AE interview?
        </h2>
        <p className="text-slate-400 mb-4">
          Practice SQL, dbt, Data Modeling, and Python with AI-powered feedback.
        </p>
        <Link
          to="/topics"
          className="inline-flex items-center gap-2 bg-[#5b6af0] hover:bg-[#4a5ad0] text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
        >
          Start Practicing <ArrowRight size={16} />
        </Link>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total XP', value: Math.round(totalXP), icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
          { label: 'Day Streak', value: streak, icon: Flame, color: 'text-orange-400', bg: 'bg-orange-500/10' },
          { label: 'Accuracy', value: `${overallAccuracy}%`, icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/10' },
          { label: 'Achievements', value: achievements.length, icon: Trophy, color: 'text-purple-400', bg: 'bg-purple-500/10' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-4"
          >
            <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center mb-3`}>
              <Icon size={18} className={color} />
            </div>
            <div className="text-2xl font-bold text-white">{value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Topic Progress */}
        <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-5">
          <h3 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
            <BookOpen size={16} className="text-[#5b6af0]" />
            Topic Progress
          </h3>
          <div className="space-y-4">
            {Object.entries(topicProgress).map(([topic, stats]) => {
              return (
                <div key={topic}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-300">{topicLabels[topic]}</span>
                    <span className="text-slate-500 text-xs">
                      {stats.attempted}/{stats.totalQuestions} attempted
                    </span>
                  </div>
                  <ProgressBar
                    value={stats.attempted}
                    max={stats.totalQuestions}
                    color={topicColors[topic]}
                    height="h-2"
                  />
                  {stats.attempted > 0 && (
                    <p className="text-xs text-slate-500 mt-1">
                      Avg score: {stats.avgScore}%
                    </p>
                  )}
                </div>
              )
            })}
          </div>
          <Link
            to="/topics"
            className="mt-4 flex items-center gap-1.5 text-sm text-[#5b6af0] hover:text-[#7a88f4] transition-colors"
          >
            Continue practicing <ArrowRight size={14} />
          </Link>
        </div>

        {/* Skill Radar */}
        <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-5">
          <h3 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
            <TrendingUp size={16} className="text-[#5b6af0]" />
            Skill Overview
          </h3>
          <SkillRadar topicProgress={topicProgress} />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/mock-interview"
          className="bg-[#1a1d27] border border-[#2d3148] hover:border-[#5b6af0]/50 rounded-xl p-5 transition-colors group"
        >
          <Mic size={20} className="text-[#5b6af0] mb-3" />
          <h3 className="font-semibold text-slate-200 group-hover:text-white">Mock Interview</h3>
          <p className="text-xs text-slate-500 mt-1">Timed 5-question session</p>
        </Link>
        <Link
          to="/cheatsheet"
          className="bg-[#1a1d27] border border-[#2d3148] hover:border-[#5b6af0]/50 rounded-xl p-5 transition-colors group"
        >
          <BookOpen size={20} className="text-green-400 mb-3" />
          <h3 className="font-semibold text-slate-200 group-hover:text-white">Cheat Sheet</h3>
          <p className="text-xs text-slate-500 mt-1">Quick reference for key concepts</p>
        </Link>
        <Link
          to="/progress"
          className="bg-[#1a1d27] border border-[#2d3148] hover:border-[#5b6af0]/50 rounded-xl p-5 transition-colors group"
        >
          <Trophy size={20} className="text-yellow-400 mb-3" />
          <h3 className="font-semibold text-slate-200 group-hover:text-white">Achievements</h3>
          <p className="text-xs text-slate-500 mt-1">{achievements.length} unlocked</p>
        </Link>
      </div>

      {/* Recent Activity */}
      {recentAttempts.length > 0 && (
        <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-5">
          <h3 className="font-semibold text-slate-200 mb-4">Recent Activity</h3>
          <div className="space-y-2">
            {recentAttempts.map((attempt, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-[#2d3148] last:border-0">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${attempt.isCorrect ? 'bg-green-400' : 'bg-red-400'}`}
                  />
                  <span className="text-sm text-slate-300 capitalize">{attempt.topic}</span>
                  <span className="text-xs text-slate-500">{attempt.questionId}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">Score: {attempt.score}</span>
                  <span className="text-xs text-yellow-400">+{Math.round(attempt.score / 2)} XP</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
