import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Dashboard } from './pages/Dashboard'
import { TopicSelect } from './pages/TopicSelect'
import { Challenge } from './pages/Challenge'
import { Results } from './pages/Results'
import { Progress } from './pages/Progress'
import { CheatSheet } from './pages/CheatSheet'
import { MockInterview } from './pages/MockInterview'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'topics', element: <TopicSelect /> },
      { path: 'challenge/:topicId/:questionId', element: <Challenge /> },
      { path: 'results/:questionId', element: <Results /> },
      { path: 'progress', element: <Progress /> },
      { path: 'cheatsheet', element: <CheatSheet /> },
      { path: 'cheatsheet/:topicId', element: <CheatSheet /> },
      { path: 'mock-interview', element: <MockInterview /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
