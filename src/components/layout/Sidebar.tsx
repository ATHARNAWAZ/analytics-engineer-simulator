import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  TrendingUp,
  FileText,
  Mic,
  Database,
  Zap,
} from 'lucide-react'
import { useProgressStore } from '../../store/progressStore'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/topics', icon: BookOpen, label: 'Practice' },
  { to: '/progress', icon: TrendingUp, label: 'Progress' },
  { to: '/cheatsheet', icon: FileText, label: 'Cheat Sheet' },
  { to: '/mock-interview', icon: Mic, label: 'Mock Interview' },
]

export function Sidebar() {
  const { totalXP, streak } = useProgressStore()

  return (
    <aside className="w-56 min-h-screen bg-[#1a1d27] border-r border-[#2d3148] flex flex-col">
      {/* Logo */}
      <div className="p-5 border-b border-[#2d3148]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#5b6af0] flex items-center justify-center">
            <Database size={16} className="text-white" />
          </div>
          <div>
            <p className="text-xs font-bold text-white leading-tight">AE Interview</p>
            <p className="text-xs text-slate-500">Simulator</p>
          </div>
        </div>
      </div>

      {/* XP & Streak */}
      <div className="px-4 py-3 border-b border-[#2d3148] flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-yellow-400">
          <Zap size={14} />
          <span className="text-sm font-bold">{Math.round(totalXP)} XP</span>
        </div>
        <div className="flex items-center gap-1 text-orange-400 text-xs">
          <span>🔥</span>
          <span className="font-medium">{streak} day streak</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-[#5b6af0]/15 text-[#5b6af0] font-medium'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#222539]'
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[#2d3148]">
        <p className="text-xs text-slate-600 text-center">52 questions total</p>
        <p className="text-xs text-slate-600 text-center">SQL • dbt • Modeling • Python</p>
      </div>
    </aside>
  )
}
