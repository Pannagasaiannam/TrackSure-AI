import { Link, useLocation } from 'react-router-dom'
import { AlertTriangle, Lightbulb, ShieldCheck } from 'lucide-react'
import AIInsightCard from '../components/AIInsightCard'
import Badge from '../components/Badge'
import Card from '../components/Card'
import ProgressRing from '../components/ProgressRing'

const riskTone = {
  'Very High Success': 'success',
  'High Success': 'info',
  'Medium Risk': 'warning',
  'High Risk': 'danger',
}

function ResultPage() {
  const location = useLocation()
  const navResult = location.state?.result
  const stored = localStorage.getItem('tracksure-last-result')
  const result = navResult || (stored ? JSON.parse(stored) : null)

  if (!result) {
    return (
      <section className="fade-in py-24">
        <Card className="text-center">
          <h2 className="text-2xl font-semibold text-slate-100">No prediction result yet</h2>
          <p className="mt-2 text-slate-400">
            Run a prediction to view your cashback success insights.
          </p>
          <Link to="/predict" className="btn-primary mt-6">
            Go to Prediction
          </Link>
        </Card>
      </section>
    )
  }

  const riskBreakdown = [
    { label: 'Attribution Reliability', value: result.probability },
    { label: 'Session Integrity', value: Math.max(result.probability - 8, 5) },
    { label: 'Tracking Signal Strength', value: Math.max(result.probability - 14, 5) },
  ]

  return (
    <section className="fade-in space-y-12 py-24">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Card className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Cashback Success Probability
          </p>
          <div className="mt-5 flex justify-center">
            <ProgressRing value={result.probability} />
          </div>
          <div className="mt-5 space-y-3">
            <Badge tone={riskTone[result.risk_level]}>{result.risk_level}</Badge>
            <p className="text-sm text-slate-400">{result.risk_level}</p>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-bold text-slate-100">Confidence Meter</h3>
          <p className="mt-1 text-sm text-slate-400">
            AI estimates your session likelihood based on risk signals.
          </p>

          <div className="mt-6 space-y-4">
            {riskBreakdown.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-300">{item.label}</span>
                  <span className="font-semibold text-slate-100">{item.value}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-800">
                  <div
                    className="h-2.5 rounded-full bg-blue-500 transition-all duration-700"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="h-full">
          <div className="flex items-center gap-2">
            <AlertTriangle className="text-amber-300" size={16} />
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">Detected Issues</h3>
          </div>
          <div className="mt-3 space-y-3">
            {result.detected_issues?.length ? (
              result.detected_issues.map((issue) => (
                <div
                  key={issue}
                  className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200"
                >
                  {issue}
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                No critical tracking risk detected.
              </div>
            )}
          </div>
        </Card>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="text-blue-300" size={16} />
            <p className="text-sm font-bold uppercase tracking-wide text-slate-400">
              AI Recommendations
            </p>
          </div>
          <AIInsightCard title="AI Recommendations" items={result.recommendations || []} />
        </div>
      </div>

      <Card>
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 text-emerald-300" size={18} />
          <div>
            <h3 className="text-lg font-bold text-slate-100">Next Best Action</h3>
            <p className="mt-1 text-sm text-slate-400">
          Continue with a direct redirect journey and minimize checkout interruptions for best
          results.
            </p>
          </div>
        </div>
        <Link
          to="/predict"
          className="btn-primary mt-4"
        >
          Run Another Simulation
        </Link>
      </Card>
    </section>
  )
}

export default ResultPage
