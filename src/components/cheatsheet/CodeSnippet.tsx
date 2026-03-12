import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import Editor from '@monaco-editor/react'

interface Props {
  code: string
  language?: string
}

export function CodeSnippet({ code, language = 'sql' }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const lineCount = code.split('\n').length
  const height = Math.min(Math.max(lineCount * 20 + 24, 80), 400)

  return (
    <div className="relative rounded-lg overflow-hidden border border-[#2d3148] mt-3">
      <div className="flex items-center justify-between px-3 py-2 bg-[#0f1117] border-b border-[#2d3148]">
        <span className="text-xs text-slate-500 font-mono">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
        >
          {copied ? (
            <>
              <Check size={12} className="text-green-400" />
              <span className="text-green-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              Copy
            </>
          )}
        </button>
      </div>
      <Editor
        height={`${height}px`}
        language={language}
        value={code}
        theme="vs-dark"
        options={{
          readOnly: true,
          minimap: { enabled: false },
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 12,
          lineHeight: 20,
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          padding: { top: 8, bottom: 8 },
          renderLineHighlight: 'none',
          scrollbar: { verticalScrollbarSize: 4 },
          automaticLayout: true,
        }}
      />
    </div>
  )
}
