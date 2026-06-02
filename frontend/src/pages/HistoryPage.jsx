import { useEffect, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import toast from 'react-hot-toast'
import Badge from '../components/Badge'
import Card from '../components/Card'
import LoadingSkeleton from '../components/LoadingSkeleton'
import { fetchHistory } from '../services/api'

const riskTone = {
  'Very High Success': 'success',
  'High Success': 'info',
  'Medium Risk': 'warning',
  'High Risk': 'danger',
}

function HistoryPage() {
  const [history, setHistory] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [riskFilter, setRiskFilter] = useState('All')

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const rows = await fetchHistory()
        setHistory(rows)
      } catch {
        toast.error('Could not load history')
      } finally {
        setIsLoading(false)
      }
    }
    loadHistory()
  }, [])

  const filtered = history.filter((item) => {
    const matchesSearch = item.merchant.toLowerCase().includes(search.toLowerCase())
    const matchesRisk = riskFilter === 'All' ? true : item.risk_level === riskFilter
    return matchesSearch && matchesRisk
  })

  return (
    <section className="fade-in space-y-12 py-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-5xl font-bold text-slate-100">Prediction History</h2>
          <p className="mt-2 text-base text-slate-400">
            Search and filter every cashback prediction run.
          </p>
        </div>
      </div>

      <Card className="space-y-4">
        <div className="grid gap-3 md:grid-cols-2">
          <label className="relative block">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by merchant..."
              className="w-full rounded-xl border border-slate-800 bg-slate-950 py-2.5 pl-10 pr-3 text-sm text-slate-200 outline-none focus:border-blue-500"
            />
          </label>
          <div className="relative">
            <select
              value={riskFilter}
              onChange={(event) => setRiskFilter(event.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
            >
              <option>All</option>
              <option>Very High Success</option>
              <option>High Success</option>
              <option>Medium Risk</option>
              <option>High Risk</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>
      </Card>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2">
          <LoadingSkeleton className="h-36 w-full" />
          <LoadingSkeleton className="h-36 w-full" />
          <LoadingSkeleton className="h-36 w-full" />
          <LoadingSkeleton className="h-36 w-full" />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.length ? (
            filtered.map((item) => (
              <Card key={item.id} hover className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Merchant</p>
                    <p className="text-lg font-bold text-slate-100">{item.merchant}</p>
                  </div>
                  <Badge tone={riskTone[item.risk_level]}>{item.risk_level}</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-400">Probability</span>
                  <span className="text-xl font-bold text-blue-300">{item.probability}%</span>
                </div>
                <p className="text-xs text-slate-500">
                  {new Date(item.created_at).toLocaleString()}
                </p>
              </Card>
            ))
          ) : (
            <Card className="md:col-span-2">
              <p className="text-sm text-slate-400">No records match your current filters.</p>
            </Card>
          )}
        </div>
      )}
    </section>
  )
}

export default HistoryPage
