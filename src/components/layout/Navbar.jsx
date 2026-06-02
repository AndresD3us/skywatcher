import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'text-white bg-white/10 border border-white/10'
        : 'text-white/50 hover:text-white hover:bg-white/5'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/5">
      <div className="glass-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

          <NavLink to="/" className="flex items-center gap-2.5 shrink-0">
            <span className="text-2xl select-none" aria-hidden="true">🌤</span>
            <span className="font-display text-xl text-white tracking-tight">
              Sky<span className="text-sky-300">watcher</span>
            </span>
          </NavLink>

          <nav className="flex items-center gap-1" aria-label="Navegación principal">
            <NavLink to="/" end className={linkClass}>
              Inicio
            </NavLink>
            <NavLink to="/favorites" className={linkClass}>
              <span className="hidden sm:inline">Favoritos</span>
              <span className="sm:hidden">⭐</span>
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  )
}
