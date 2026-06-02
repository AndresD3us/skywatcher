import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="relative mb-6">
        <div className="absolute inset-0 blur-3xl bg-sky-500/10 rounded-full scale-150" aria-hidden="true" />
        <span className="relative text-7xl select-none animate-float" aria-hidden="true">🌪️</span>
      </div>

      <h1 className="font-display text-5xl text-white mb-3">404</h1>
      <p className="text-white/40 mb-8 max-w-xs">Esta página se perdió en una tormenta. Vuelve al inicio.</p>

      <Link
        to="/"
        className="px-6 py-3 rounded-xl glass-sm text-sky-400 border border-sky-400/20 hover:bg-sky-400/10 transition-all duration-200 font-medium"
      >
        Volver al inicio
      </Link>
    </div>
  )
}
