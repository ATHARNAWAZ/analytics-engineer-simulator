import Editor from '@monaco-editor/react'
import type { Language } from '../../types/question'

interface Props {
  value: string
  onChange: (value: string) => void
  language?: Language
  readOnly?: boolean
  height?: string
}

const languageMap: Record<Language, string> = {
  sql: 'sql',
  python: 'python',
  yaml: 'yaml',
}

export function CodeEditor({
  value,
  onChange,
  language = 'sql',
  readOnly = false,
  height = '300px',
}: Props) {
  return (
    <div className="rounded-lg overflow-hidden border border-[#2d3148]">
      <div className="flex items-center gap-2 px-3 py-2 bg-[#0f1117] border-b border-[#2d3148]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/60" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <div className="w-3 h-3 rounded-full bg-green-500/60" />
        </div>
        <span className="text-xs text-slate-500 font-mono ml-2">{language}</span>
      </div>
      <Editor
        height={height}
        language={languageMap[language]}
        value={value}
        onChange={(v) => onChange(v || '')}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 13,
          lineHeight: 20,
          readOnly,
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          padding: { top: 12, bottom: 12 },
          renderLineHighlight: 'line',
          automaticLayout: true,
          tabSize: 2,
          scrollbar: {
            verticalScrollbarSize: 6,
            horizontalScrollbarSize: 6,
          },
        }}
      />
    </div>
  )
}
