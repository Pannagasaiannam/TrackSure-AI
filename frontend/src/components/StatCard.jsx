import Card from './Card'

function StatCard({ label, value, accent = 'text-indigo-600', meta }) {
  return (
    <Card hover className="h-full">
      <p className="text-sm font-medium text-slate-400">{label}</p>
      <p className={`mt-2 text-4xl font-bold ${accent}`}>{value}</p>
      {meta ? <p className="mt-3 text-xs text-slate-500">{meta}</p> : null}
    </Card>
  )
}

export default StatCard
