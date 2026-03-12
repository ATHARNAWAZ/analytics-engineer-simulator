import { motion } from 'framer-motion'
import { Trophy, Flame, Zap, BarChart3, Clock, Target } from 'lucide-react'
import { useProgressStore } from '../store/progressStore'
import { SkillRadar } from '../components/ui/SkillRadar'
import { ProgressBar } from '../components/ui/ProgressBar'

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

export function Progress() {
  const { totalXP, streak, topicProgress, questionHistory, achievements, resetProgress } =
    useProgressStore()

  const totalAttempted = Object.values(topicProgress).reduce((s, t) => s + t.attempted, 0)
  const totalCorrect = Object.values(topicProgress).reduce((s, t) => s + t.correct, 0)
  const totalTime = Object.values(topicProgress).reduce((s, t) => s + t.timeSpent, 0)
  const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0

  const recentHistory = [...questionHistory].reverse().slice(0, 10)

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total XP', value: Math.round(totalXP), icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
          { label: 'Day Streak', value: streak, icon: Flame, color: 'text-orange-400', bg: 'bg-orange-500/10' },
          { label: 'Questions Done', value: totalAttempted, icon: Target, color: 'text-[#5b6af0]', bg: 'bg-[#5b6af0]/10' },
          { label: 'Accuracy', value: `${accuracy}%`, icon: BarChart3, color: 'text-green-400', bg: 'bg-green-500/10' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-4">
            <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center mb-3`}>
              <Icon size={18} className={color} />
            </div>
            <div className="text-2xl font-bold text-white">{value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Radar */}
        <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-5">
          <h3 className="font-semibold text-slate-200 mb-4">Skill Overview</h3>
          <SkillRadar topicProgress={topicProgress} />
        </div>

        {/* Topic Breakdown */}
        <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-5">
          <h3 className="font-semibold text-slate-200 mb-4">Topic Breakdown</h3>
          <div className="space-y-5">
            {Object.entries(topicProgress).map(([topic, stats]) => (
              <div key={topic}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-slate-300 font-medium">{topicLabels[topic]}</span>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span>{stats.correct}/{stats.attempted} correct</span>
                    {stats.attempted > 0 && (
                      <span className="text-slate-400">{stats.avgScore}% avg</span>
                    )}
                  </div>
                </div>
                <ProgressBar
                  value={stats.attempted}
                  max={stats.totalQuestions}
                  color={topicColors[topic]}
                  height="h-2"
                />
                {stats.timeSpent > 0 && (
                  <div className="flex items-center gap-1 mt-1 text-xs text-slate-600">
                    <Clock size={10} />
                    {Math.floor(stats.timeSpent / 60)}m spent
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-5">
        <h3 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
          <Trophy size={16} className="text-yellow-400" />
          Achievements ({achievements.length})
        </h3>
        {achievements.length === 0 ? (
          <p className="text-slate-500 text-sm">Complete questions to unlock achievements!</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#0f1117] border border-yellow-500/20 rounded-lg p-3"
              >
                <div className="text-2xl mb-1">🏆</div>
                <p className="text-sm font-medium text-slate-200">{achievement.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{achievement.description}</p>
                {achievement.unlockedAt && (
                  <p className="text-xs text-yellow-600 mt-1">
                    {new Date(achievement.unlockedAt).toLocaleDateString()}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Question History */}
      {recentHistory.length > 0 && (
        <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl p-5">
          <h3 className="font-semibold text-slate-200 mb-4">Recent History</h3>
          <div className="space-y-2">
            {recentHistory.map((attempt, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 border-b border-[#2d3148] last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${attempt.isCorrect ? 'bg-green-400' : 'bg-red-400'}`}
                  />
                  <div>
                    <span className="text-sm text-slate-300 capitalize">{attempt.topic}</span>
                    <span className="text-xs text-slate-500 ml-2">{attempt.questionId}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-slate-400">Score: {attempt.score}</span>
                  <span className="text-yellow-500">+{Math.round(attempt.score / 2)} XP</span>
                  <span className="text-slate-600">
                    {new Date(attempt.attemptedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Total time */}
      {totalTime > 0 && (
        <div className="text-center text-sm text-slate-500">
          Total practice time: {Math.floor(totalTime / 3600)}h{' '}
          {Math.floor((totalTime % 3600) / 60)}m
        </div>
      )}

      {/* Reset Button */}
      <div className="text-center">
        <button
          onClick={() => {
            if (window.confirm('Reset all progress? This cannot be undone.')) {
              resetProgress()
            }
          }}
          className="text-xs text-slate-600 hover:text-red-400 transition-colors"
        >
          Reset all progress
        </button>
      </div>
    </div>
  )
}
