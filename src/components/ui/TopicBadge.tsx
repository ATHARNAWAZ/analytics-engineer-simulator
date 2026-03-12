import type { Topic } from '../../types/question'

interface Props {
  topic: Topic
  size?: 'sm' | 'md'
}

const colors: Record<Topic, string> = {
  sql: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  dbt: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  modeling: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  python: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
}

const labels: Record<Topic, string> = {
  sql: 'SQL',
  dbt: 'dbt',
  modeling: 'Data Modeling',
  python: 'Python',
}

export function TopicBadge({ topic, size = 'sm' }: Props) {
  const padding = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
  return (
    <span
      className={`${padding} ${colors[topic]} border rounded-full font-medium`}
    >
      {labels[topic]}
    </span>
  )
}
