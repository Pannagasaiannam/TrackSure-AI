function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex items-center gap-3 text-slate-300">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-700 border-t-blue-400" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  )
}

export default LoadingSpinner
