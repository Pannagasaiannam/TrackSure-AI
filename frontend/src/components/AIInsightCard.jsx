import { Sparkles } from 'lucide-react'
import Card from './Card'

function AIInsightCard({ title = 'AI Insight', items = [] }) {
  return (
    <Card className="h-full">
      <div className="mb-3 flex items-center gap-2">
        <span className="rounded-lg bg-blue-500/10 p-2 text-blue-300">
          <Sparkles size={16} />
        </span>
        <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">{title}</h3>
      </div>
      <ul className="space-y-2 text-sm text-slate-300">
        {items.length ? items.map((item) => <li key={item}>- {item}</li>) : <li>No insights available.</li>}
      </ul>
    </Card>
  )
}

export default AIInsightCard
