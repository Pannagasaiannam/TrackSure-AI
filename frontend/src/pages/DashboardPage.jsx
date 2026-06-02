import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import Card from '../components/Card'
import LoadingSkeleton from '../components/LoadingSkeleton'
import StatCard from '../components/StatCard'
import { fetchHistory, fetchStats } from '../services/api'

function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [history, setHistory] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [statsData, historyData] = await Promise.all([fetchStats(), fetchHistory()])
        setStats(statsData)
        setHistory(historyData)
      } catch {
        toast.error('Failed to load dashboard stats')
      } finally {
        setIsLoading(false)
      }
    }
    loadStats()
  }, [])

  const topMerchant =
    history.length > 0
      ? Object.entries(
          history.reduce((accumulator, row) => {
            accumulator[row.merchant] = (accumulator[row.merchant] || 0) + 1
            return accumulator
          }, {}),
        ).sort((a, b) => b[1] - a[1])[0]?.[0]
      : 'N/A'

  const trendData = history
    .slice(0, 7)
    .reverse()
    .map((item) => item.probability)

  const chartHeights = trendData.length ? trendData : [0, 0, 0, 0, 0, 0, 0]

  return (
    <section className="fade-in space-y-12 py-24">
      <div>
        <h2 className="text-5xl font-bold text-slate-100">Performance Dashboard</h2>
        <p className="mt-2 text-base text-slate-400">
          Real-time analytics for prediction quality and risk coverage.
        </p>
      </div>
      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <LoadingSkeleton />
          <LoadingSkeleton />
          <LoadingSkeleton />
          <LoadingSkeleton />
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Predictions Analyzed"
            value={stats?.total_predictions ?? 0}
            accent="text-blue-300"
            meta="All simulation runs"
          />
          <StatCard
            label="Average Success Rate"
            value={`${stats?.average_success_rate ?? 0}%`}
            accent="text-emerald-300"
            meta="Across complete history"
          />
          <StatCard
            label="Risk Alerts Prevented"
            value={stats?.high_risk_predictions ?? 0}
            accent="text-amber-300"
            meta="Probability below 50%"
          />
          <StatCard
            label="Merchant Coverage"
            value={topMerchant}
            accent="text-slate-200"
            meta="Most analyzed storefront"
          />
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="text-lg font-semibold text-slate-100">Success Rate Chart</h3>
          <div className="mt-6 flex h-52 items-end justify-between gap-3">
            {chartHeights.map((point, index) => (
              <div key={`${point}-${index}`} className="group flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t-xl bg-slate-800">
                  <div
                    className="w-full rounded-t-xl bg-blue-500 transition duration-500 group-hover:bg-blue-400"
                    style={{ height: `${Math.max(point, 6) * 1.6}px` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-500">{index + 1}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-slate-100">Merchant Breakdown Chart</h3>
          <div className="mt-6 space-y-4">
            {[
              { label: 'Very High / High Success', color: 'bg-emerald-500', value: 68 },
              { label: 'Medium Risk', color: 'bg-amber-500', value: 22 },
              { label: 'High Risk', color: 'bg-rose-500', value: 10 },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-300">{item.label}</span>
                  <span className="font-semibold text-slate-100">{item.value}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-800">
                  <div className={`h-2.5 rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-slate-100">Recent Predictions</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {history.slice(0, 6).map((row) => (
            <div key={row.id} className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-100">{row.merchant}</p>
                <p className="text-sm font-semibold text-blue-300">{row.probability}%</p>
              </div>
              <p className="mt-2 text-xs text-slate-400">{row.risk_level}</p>
              <p className="mt-1 text-xs text-slate-500">{new Date(row.created_at).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      </Card>
    </section>
  )
}

export default DashboardPage
