import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import DashboardPage from './pages/DashboardPage'
import HistoryPage from './pages/HistoryPage'
import LandingPage from './pages/LandingPage'
import PredictionPage from './pages/PredictionPage'
import ResultPage from './pages/ResultPage'

function App() {
  const particles = [
    { left: '8%', top: '14%', delay: '0s' },
    { left: '18%', top: '72%', delay: '1.1s' },
    { left: '28%', top: '34%', delay: '2.2s' },
    { left: '38%', top: '82%', delay: '0.7s' },
    { left: '48%', top: '22%', delay: '1.8s' },
    { left: '58%', top: '66%', delay: '2.4s' },
    { left: '68%', top: '30%', delay: '1.2s' },
    { left: '78%', top: '80%', delay: '0.4s' },
    { left: '88%', top: '24%', delay: '1.6s' },
    { left: '14%', top: '48%', delay: '2.8s' },
    { left: '34%', top: '58%', delay: '0.9s' },
    { left: '54%', top: '44%', delay: '2.1s' },
  ]

  return (
    <div className="app-shell text-slate-100">
      <div className="particle-layer">
        {particles.map((particle) => (
          <span
            key={`${particle.left}-${particle.top}`}
            className="particle"
            style={{ left: particle.left, top: particle.top, animationDelay: particle.delay }}
          />
        ))}
      </div>
      <Navbar />
      <main className="content-shell">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/predict" element={<PredictionPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
