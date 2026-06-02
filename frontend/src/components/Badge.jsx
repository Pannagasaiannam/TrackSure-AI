const toneMap = {
  success: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/40',
  info: 'bg-blue-500/10 text-blue-300 border-blue-500/40',
  warning: 'bg-amber-500/10 text-amber-300 border-amber-500/40',
  danger: 'bg-rose-500/10 text-rose-300 border-rose-500/40',
  neutral: 'bg-slate-500/10 text-slate-300 border-slate-500/40',
}

function Badge({ children, tone = 'neutral' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${toneMap[tone]}`}
    >
      {children}
    </span>
  )
}

export default Badge
