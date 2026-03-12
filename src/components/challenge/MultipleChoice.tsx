import { CheckCircle, XCircle } from 'lucide-react'

interface Props {
  options: string[]
  selected: string | null
  onSelect: (option: string) => void
  correctAnswer?: string
  isSubmitted: boolean
}

export function MultipleChoice({
  options,
  selected,
  onSelect,
  correctAnswer,
  isSubmitted,
}: Props) {
  return (
    <div className="space-y-3">
      {options.map((option, i) => {
        const isSelected = selected === option
        const isCorrect = option === correctAnswer

        let borderColor = 'border-[#2d3148]'
        let bgColor = 'bg-[#1a1d27] hover:bg-[#222539]'
        let textColor = 'text-slate-300'
        let icon = null

        if (isSubmitted) {
          if (isCorrect) {
            borderColor = 'border-green-500/50'
            bgColor = 'bg-green-500/10'
            textColor = 'text-green-300'
            icon = <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
          } else if (isSelected && !isCorrect) {
            borderColor = 'border-red-500/50'
            bgColor = 'bg-red-500/10'
            textColor = 'text-red-300'
            icon = <XCircle size={16} className="text-red-400 flex-shrink-0" />
          }
        } else if (isSelected) {
          borderColor = 'border-[#5b6af0]'
          bgColor = 'bg-[#5b6af0]/10'
          textColor = 'text-white'
        }

        return (
          <button
            key={i}
            onClick={() => !isSubmitted && onSelect(option)}
            disabled={isSubmitted}
            className={`w-full text-left p-4 rounded-lg border ${borderColor} ${bgColor} ${textColor} transition-all duration-150 flex items-start gap-3`}
          >
            <span className="flex-shrink-0 w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold mt-0.5">
              {String.fromCharCode(65 + i)}
            </span>
            <span className="flex-1 text-sm leading-relaxed">{option}</span>
            {icon}
          </button>
        )
      })}
    </div>
  )
}
