import { Lightbulb, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSessionStore } from '../../store/sessionStore'

interface Props {
  hints: string[]
}

export function HintPanel({ hints }: Props) {
  const { hintsRevealed, revealHint } = useSessionStore()

  return (
    <div className="border border-[#2d3148] rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-[#1a1d27]">
        <div className="flex items-center gap-2">
          <Lightbulb size={16} className="text-yellow-400" />
          <span className="text-sm font-medium text-slate-300">Hints</span>
          <span className="text-xs text-slate-500">
            ({hintsRevealed}/{hints.length} revealed)
          </span>
        </div>
        {hintsRevealed < hints.length && (
          <button
            onClick={revealHint}
            className="flex items-center gap-1 text-xs text-[#5b6af0] hover:text-[#7a88f4] transition-colors"
          >
            <ChevronDown size={14} />
            Reveal next hint (-5 XP)
          </button>
        )}
      </div>

      <AnimatePresence>
        {hintsRevealed > 0 && (
          <div className="divide-y divide-[#2d3148]">
            {hints.slice(0, hintsRevealed).map((hint, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.2 }}
                className="px-4 py-3 bg-yellow-500/5"
              >
                <div className="flex gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-yellow-500/20 text-yellow-400 text-xs flex items-center justify-center font-bold">
                    {i + 1}
                  </span>
                  <p className="text-sm text-slate-300">{hint}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {hintsRevealed === 0 && (
        <p className="px-4 py-3 text-xs text-slate-500 text-center">
          Stuck? Reveal a hint (costs 5 XP each)
        </p>
      )}
    </div>
  )
}
