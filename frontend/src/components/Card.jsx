function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`rounded-3xl border border-slate-800 bg-slate-900 p-6 text-slate-200 shadow-lg ${
        hover ? 'transition duration-300 hover:scale-[1.02] hover:border-slate-700' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default Card
