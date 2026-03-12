import { useEffect, useRef } from 'react'
import { Timer as TimerIcon } from 'lucide-react'
import { useSessionStore } from '../../store/sessionStore'

interface Props {
  timeLimit: number
  isRunning: boolean
}

export function Timer({ timeLimit, isRunning }: Props) {
  const { timeElapsed, setTimeElapsed } = useSessionStore()
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (isRunning && timeElapsed < timeLimit) {
      intervalRef.current = setInterval(() => {
        setTimeElapsed(timeElapsed + 1)
      }, 1000)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning, timeElapsed, timeLimit, setTimeElapsed])

  const remaining = timeLimit - timeElapsed
  const minutes = Math.floor(Math.abs(remaining) / 60)
  const seconds = Math.abs(remaining) % 60
  const isOvertime = remaining < 0
  const isWarning = remaining < 60 && remaining >= 0
  const pct = Math.min(100, (timeElapsed / timeLimit) * 100)

  const color = isOvertime
    ? 'text-red-400'
    : isWarning
    ? 'text-yellow-400'
    : 'text-slate-300'

  const barColor = isOvertime
    ? '#ef4444'
    : isWarning
    ? '#f59e0b'
    : '#5b6af0'

  return (
    <div className="flex items-center gap-2">
      <TimerIcon size={14} className={color} />
      <span className={`text-sm font-mono font-medium ${color}`}>
        {isOvertime ? '+' : ''}{minutes}:{seconds.toString().padStart(2, '0')}
      </span>
      <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${pct}%`, backgroundColor: barColor }}
        />
      </div>
    </div>
  )
}
