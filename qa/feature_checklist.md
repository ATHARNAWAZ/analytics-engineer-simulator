# Feature Checklist

## Core Features
- [x] Dashboard with XP, streak, topic progress, skill radar
- [x] Topic selection with question lists and difficulty badges
- [x] Challenge page with timer, hints, and answer submission
- [x] Code editor (Monaco) for SQL/Python/YAML questions
- [x] Multiple choice questions with immediate visual feedback
- [x] Text/scenario questions with textarea
- [x] AI feedback via Claude API (claude-sonnet-4-20250514)
- [x] Fallback feedback when API key not set
- [x] Progress tracking with Zustand + localStorage persistence
- [x] Hint system (3 hints per question, -5 XP each)
- [x] Achievements system (10 achievements)
- [x] Mock interview mode (5/10/15 questions)
- [x] Cheat sheet with expandable sections
- [x] Streak tracking
- [x] XP earning system

## Question Bank
- [x] 15 SQL questions (window functions, CTEs, joins, optimization)
- [x] 15 dbt questions (materialisations, testing, macros, CI/CD)
- [x] 12 Data Modeling questions (star schema, SCD, Kimball)
- [x] 10 Python questions (pandas, data quality, file formats)
- [x] TOTAL: 52 questions

## Question Types
- [x] code (SQL, Python, YAML)
- [x] multiple_choice
- [x] text
- [x] scenario

## Technical Stack
- [x] React 18 + TypeScript
- [x] Tailwind CSS v4 (@tailwindcss/vite plugin)
- [x] Monaco Editor (@monaco-editor/react)
- [x] React Router v6 (createBrowserRouter)
- [x] Zustand with persist middleware
- [x] Recharts (RadarChart for skill overview)
- [x] Framer Motion (animations)
- [x] Lucide React (icons)
- [x] @anthropic-ai/sdk (dangerouslyAllowBrowser: true)

## Design System
- [x] Dark theme (#0f1117 background)
- [x] Custom color palette
- [x] Inter font (UI) + JetBrains Mono (code)
- [x] Topic badge colors (SQL blue, dbt orange, Modeling purple, Python yellow)
- [x] Difficulty badge colors (Easy green, Medium yellow, Hard red)

## Build
- [x] npm run build: SUCCESS (0 TypeScript errors)
- [x] All routes compile without errors
- [x] All 52 questions imported and exported correctly
