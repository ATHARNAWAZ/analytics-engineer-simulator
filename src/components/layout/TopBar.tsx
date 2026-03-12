import { useLocation } from 'react-router-dom'

const titles: Record<string, string> = {
  '/': 'Dashboard',
  '/topics': 'Choose a Topic',
  '/progress': 'My Progress',
  '/cheatsheet': 'Cheat Sheet',
  '/mock-interview': 'Mock Interview',
}

export function TopBar() {
  const location = useLocation()
  const pathname = location.pathname

  // Match dynamic routes
  let title = titles[pathname] || ''
  if (pathname.startsWith('/challenge/')) title = 'Challenge'
  if (pathname.startsWith('/results/')) title = 'Results'
  if (pathname.startsWith('/cheatsheet/')) title = 'Cheat Sheet'

  return (
    <header className="h-14 bg-[#1a1d27] border-b border-[#2d3148] flex items-center px-6">
      <h1 className="font-semibold text-slate-200">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        <span className="text-xs text-slate-500">claude-sonnet-4-20250514</span>
      </div>
    </header>
  )
}
