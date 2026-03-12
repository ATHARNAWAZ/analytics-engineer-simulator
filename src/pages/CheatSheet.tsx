import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { cheatsheets } from '../data'
import { CheatSheetCard } from '../components/cheatsheet/CheatSheetCard'
import type { Topic } from '../types/question'

const topics = ['all', 'sql', 'dbt', 'modeling', 'python'] as const

const topicLabels: Record<string, string> = {
  all: 'All Topics',
  sql: 'SQL',
  dbt: 'dbt',
  modeling: 'Data Modeling',
  python: 'Python',
}

export function CheatSheet() {
  const { topicId } = useParams<{ topicId?: string }>()
  const [activeTab, setActiveTab] = useState<string>(topicId || 'all')
  const [search, setSearch] = useState('')

  const filtered = cheatsheets.filter((s) => {
    const matchesTopic = activeTab === 'all' || s.topic === activeTab
    const matchesSearch =
      !search ||
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.content.toLowerCase().includes(search.toLowerCase())
    return matchesTopic && matchesSearch
  })

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Cheat Sheet</h2>
        <p className="text-slate-400 text-sm">Quick reference for key analytics engineering concepts</p>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          placeholder="Search concepts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#1a1d27] border border-[#2d3148] rounded-lg pl-9 pr-4 py-2.5 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-[#5b6af0]"
        />
      </div>

      {/* Topic Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {topics.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeTab === t
                ? 'bg-[#5b6af0] text-white'
                : 'bg-[#1a1d27] border border-[#2d3148] text-slate-400 hover:text-slate-200'
            }`}
          >
            {topicLabels[t]}
          </button>
        ))}
      </div>

      {/* Topic quick links */}
      {activeTab === 'all' && !search && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {(['sql', 'dbt', 'modeling', 'python'] as Topic[]).map((t) => (
            <Link
              key={t}
              to={`/cheatsheet/${t}`}
              onClick={() => setActiveTab(t)}
              className="bg-[#1a1d27] border border-[#2d3148] hover:border-[#5b6af0]/50 rounded-lg p-3 text-center transition-colors"
            >
              <p className="text-sm font-medium text-slate-200">{topicLabels[t]}</p>
              <p className="text-xs text-slate-500 mt-0.5">
                {cheatsheets.filter((s) => s.topic === t).length} sections
              </p>
            </Link>
          ))}
        </div>
      )}

      {/* Cheat Sheet Cards */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <p className="text-slate-500 text-center py-8">No results found for "{search}"</p>
        ) : (
          filtered.map((section, i) => (
            <CheatSheetCard key={section.id} section={section} defaultOpen={i === 0} />
          ))
        )}
      </div>
    </div>
  )
}
