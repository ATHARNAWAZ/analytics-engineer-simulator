interface Props {
  value: string
  onChange: (value: string) => void
  readOnly?: boolean
  placeholder?: string
}

export function TextAnswer({ value, onChange, readOnly = false, placeholder }: Props) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      readOnly={readOnly}
      placeholder={
        placeholder ||
        'Type your answer here. Be as detailed as you would in a real interview...'
      }
      rows={10}
      className="w-full bg-[#0f1117] border border-[#2d3148] rounded-lg p-4 text-slate-200 text-sm leading-relaxed resize-y focus:outline-none focus:border-[#5b6af0] placeholder-slate-600 font-sans"
    />
  )
}
