import type { Difficulty } from '../../types/question'

interface Props {
  difficulty: Difficulty
  size?: 'sm' | 'md'
}

const colors: Record<Difficulty, string> = {
  easy: 'bg-green-500/20 text-green-400 border-green-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  hard: 'bg-red-500/20 text-red-400 border-red-500/30',
}

export function DifficultyBadge({ difficulty, size = 'sm' }: Props) {
  const padding = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
  return (
    <span
      className={`${padding} ${colors[difficulty]} border rounded-full font-medium capitalize`}
    >
      {difficulty}
    </span>
  )
}
