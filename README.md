# Analytics Engineering Interview Simulator

A full-stack React application that simulates real Analytics Engineer technical interviews. Practice 52 curated questions across SQL, dbt, Data Modeling, and Python — with AI-powered feedback, progress tracking, cheat sheets, and a timed mock interview mode.

Built specifically for the **DACH market** (Zalando, N26, Delivery Hero, DeepL, Klarna, and more).

---

## Features

- **52 interview questions** across 4 topics with 3 difficulty levels
- **AI-powered feedback** via Claude API — scores your answer, highlights strengths, suggests improvements, and asks a follow-up question a real interviewer would ask
- **Monaco Editor** (same as VS Code) for SQL, Python, and YAML code questions
- **Progressive hints** — 3 hints per question, each one costs points
- **Mock Interview Mode** — timed, full-screen, no hints, hiring decision at the end
- **Progress tracking** — XP system, streaks, per-topic stats, skill radar chart
- **Cheat Sheet** — searchable quick reference for SQL, dbt, Data Modeling, and Python
- **Achievements** — unlock badges for milestones (First Blood, SQL Wizard, Speed Demon, etc.)
- **Celebrations** — confetti, XP animations, streak milestones via Framer Motion
- **Persistent progress** — everything saved to localStorage, survives browser restarts

---

## Question Bank

| Topic | Count | Concepts Covered |
|---|---|---|
| SQL | 15 | Window functions, CTEs, self-joins, SCD queries, anti-joins, date spines, pivots, optimization |
| dbt | 15 | Materialisations, incremental models, snapshots, macros, schema.yml, Semantic Layer, CI/CD |
| Data Modeling | 12 | Star schema, SCD types, Kimball vs Inmon, fact table types, bridge tables, Data Vault |
| Python | 10 | pandas groupby, merges, window functions, vectorization, data profiling, Parquet |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + TypeScript |
| Styling | Tailwind CSS v4 |
| Code Editor | Monaco Editor (`@monaco-editor/react`) |
| Routing | React Router v6 |
| State | Zustand + localStorage persistence |
| Charts | Recharts (skill radar, progress bars) |
| Animations | Framer Motion |
| Icons | Lucide React |
| AI Feedback | Claude API (`claude-sonnet-4-20250514`) |
| Build | Vite |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+
- An Anthropic API key (free tier works) — get one at [console.anthropic.com](https://console.anthropic.com)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/analytics-engineer-simulator.git
cd analytics-engineer-simulator

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
```

Open `.env` and add your Anthropic API key:

```
VITE_ANTHROPIC_API_KEY=your_api_key_here
```

```bash
# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

> **No API key?** The app still works — you'll see the ideal answer and explanation after each submission, but without personalized AI scoring.

---

## Available Scripts

```bash
npm run dev      # Start development server (localhost:5173)
npm run build    # Build for production
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

---

## Project Structure

```
src/
├── types/              # TypeScript interfaces (Question, Progress, CheatSheet)
├── data/               # All 52 questions + cheat sheet content
│   ├── sql-questions.ts
│   ├── dbt-questions.ts
│   ├── modeling-questions.ts
│   ├── python-questions.ts
│   └── cheatsheets.ts
├── store/              # Zustand stores (progress + session)
├── services/           # Claude API integration
├── components/
│   ├── layout/         # Sidebar, TopBar, Layout wrapper
│   ├── ui/             # Badges, progress bars, timer, radar chart
│   ├── challenge/      # Question card, Monaco editor, MCQ, hints, feedback
│   └── cheatsheet/     # Reference cards and code snippets
└── pages/              # Dashboard, TopicSelect, Challenge, Progress, CheatSheet, MockInterview
```

---

## How It Works

1. **Pick a topic** — SQL, dbt, Data Modeling, or Python
2. **Answer the question** — write code in Monaco Editor, pick an MCQ option, or type a free-text answer
3. **Use hints if needed** — each hint costs 1 point from your score
4. **Submit** — Claude evaluates your answer and returns a score (0–100), strengths, improvements, and a follow-up question
5. **Track progress** — XP and stats update after every attempt
6. **Mock Interview** — practice under real time pressure with a hiring decision at the end

---

## Mock Interview Mode

Choose duration (15 / 30 / 45 min), focus area, and difficulty. The app selects questions, hides hints, and counts down. At the end you get:

- Overall score
- Per-topic breakdown
- Hiring recommendation: **Strong Hire / Hire / Maybe / Not ready yet**
- Full AI debrief summarising your performance

---

## Contributing

Pull requests welcome. To add questions, edit the relevant file in `src/data/` following the existing `Question` interface structure.

---

## License

MIT
