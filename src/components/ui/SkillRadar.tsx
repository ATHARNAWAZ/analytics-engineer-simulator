import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import type { TopicStats } from '../../types/progress'

interface Props {
  topicProgress: Record<string, TopicStats>
}

export function SkillRadar({ topicProgress }: Props) {
  const data = [
    {
      topic: 'SQL',
      score: topicProgress.sql.attempted > 0 ? topicProgress.sql.avgScore : 0,
    },
    {
      topic: 'dbt',
      score: topicProgress.dbt.attempted > 0 ? topicProgress.dbt.avgScore : 0,
    },
    {
      topic: 'Modeling',
      score: topicProgress.modeling.attempted > 0 ? topicProgress.modeling.avgScore : 0,
    },
    {
      topic: 'Python',
      score: topicProgress.python.attempted > 0 ? topicProgress.python.avgScore : 0,
    },
  ]

  return (
    <ResponsiveContainer width="100%" height={220}>
      <RadarChart data={data}>
        <PolarGrid stroke="#2d3148" />
        <PolarAngleAxis
          dataKey="topic"
          tick={{ fill: '#94a3b8', fontSize: 12 }}
        />
        <Radar
          name="Score"
          dataKey="score"
          stroke="#5b6af0"
          fill="#5b6af0"
          fillOpacity={0.3}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1a1d27',
            border: '1px solid #2d3148',
            borderRadius: '8px',
            color: '#e2e8f0',
          }}
          formatter={(value) => [`${value ?? 0}%`, 'Avg Score']}
        />
      </RadarChart>
    </ResponsiveContainer>
  )
}
