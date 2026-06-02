function ProgressRing({ value = 0, size = 190, stroke = 14 }) {
  const safeValue = Math.max(0, Math.min(100, value))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (safeValue / 100) * circumference

  const ringColor =
    safeValue >= 90
      ? '#10b981'
      : safeValue >= 70
        ? '#3b82f6'
        : safeValue >= 50
          ? '#f59e0b'
          : '#ef4444'

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#1e293b"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={ringColor}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-5xl font-bold text-slate-100">{safeValue}%</p>
        <p className="text-sm text-slate-400">Confidence</p>
      </div>
    </div>
  )
}

export default ProgressRing
