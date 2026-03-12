import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { CheatSheetSection } from '../../types/cheatsheet'
import { CodeSnippet } from './CodeSnippet'
import { TopicBadge } from '../ui/TopicBadge'

interface Props {
  section: CheatSheetSection
  defaultOpen?: boolean
}

// Simple markdown-like renderer for content
function renderContent(text: string): React.ReactNode {
  const lines = text.split('\n')
  return lines.map((line, i) => {
    if (line.startsWith('**') && line.endsWith('**')) {
      return (
        <p key={i} className="font-semibold text-slate-200 mt-3 mb-1">
          {line.slice(2, -2)}
        </p>
      )
    }
    if (line.startsWith('- ')) {
      return (
        <li key={i} className="text-slate-300 text-sm ml-4 list-disc">
          {renderInline(line.slice(2))}
        </li>
      )
    }
    if (line.startsWith('| ')) {
      return (
        <div key={i} className="text-slate-400 text-xs font-mono leading-relaxed">
          {line}
        </div>
      )
    }
    if (line.trim() === '') return <div key={i} className="h-2" />
    return (
      <p key={i} className="text-slate-300 text-sm leading-relaxed">
        {renderInline(line)}
      </p>
    )
  })
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/)
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="bg-slate-700/60 text-blue-300 px-1 py-0.5 rounded text-xs font-mono">
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="text-slate-200 font-semibold">{part.slice(2, -2)}</strong>
    }
    return part
  })
}

export function CheatSheetCard({ section, defaultOpen = false }: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="bg-[#1a1d27] border border-[#2d3148] rounded-xl overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 hover:bg-[#222539] transition-colors"
      >
        <div className="flex items-center gap-3">
          <TopicBadge topic={section.topic} size="sm" />
          <h3 className="font-semibold text-slate-200 text-sm">{section.title}</h3>
        </div>
        {isOpen ? (
          <ChevronUp size={16} className="text-slate-400 flex-shrink-0" />
        ) : (
          <ChevronDown size={16} className="text-slate-400 flex-shrink-0" />
        )}
      </button>

      {isOpen && (
        <div className="px-4 pb-4 border-t border-[#2d3148]">
          <div className="pt-4 space-y-1">{renderContent(section.content)}</div>
          {section.code && (
            <CodeSnippet code={section.code} language={section.language || 'sql'} />
          )}
        </div>
      )}
    </div>
  )
}
