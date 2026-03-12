import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, X, Star } from 'lucide-react'
import type { Achievement } from '../../types/progress'

interface Props {
  achievement: Achievement | null
  onClose: () => void
}

export function CelebrationModal({ achievement, onClose }: Props) {
  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="bg-[#1a1d27] border border-[#5b6af0]/50 rounded-2xl p-8 max-w-sm mx-4 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow-500/20 flex items-center justify-center"
            >
              <Trophy className="text-yellow-400" size={32} />
            </motion.div>

            <h2 className="text-xl font-bold text-white mb-1">Achievement Unlocked!</h2>
            <p className="text-[#5b6af0] font-semibold text-lg mb-2">{achievement.name}</p>
            <p className="text-slate-400 text-sm">{achievement.description}</p>

            <div className="flex justify-center gap-1 mt-4">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <Star className="text-yellow-400" size={16} fill="currentColor" />
                </motion.div>
              ))}
            </div>

            <button
              onClick={onClose}
              className="mt-6 w-full bg-[#5b6af0] hover:bg-[#4a5ad0] text-white rounded-lg py-2 font-medium transition-colors"
            >
              Awesome!
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
