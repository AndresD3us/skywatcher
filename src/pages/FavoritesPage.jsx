import { Link } from 'react-router-dom'
import { useWeatherContext } from '../context/WeatherContext.jsx'
import FavoriteCard from '../components/favorites/FavoriteCard.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'

export default function FavoritesPage() {
  const { favorites } = useWeatherContext()

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">

      <div className="mb-8 animate-fade-up">
        <h1 className="font-display text-3xl sm:text-4xl text-white mb-2">
          Mis Favoritos
        </h1>
        <p className="text-white/30 text-sm">
          {favorites.length > 0
            ? `${favorites.length} ciudad${favorites.length !== 1 ? 'es' : ''} guardada${favorites.length !== 1 ? 's' : ''}`
            : 'Sin ciudades guardadas aún'
          }
        </p>
      </div>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {favorites.map((city, i) => (
            <div
              key={city.id}
              className="animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <FavoriteCard city={city} />
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon="⭐"
          title="Sin favoritos todavía"
          description="Busca una ciudad en la página de inicio y presiona el botón ☆ para guardarla aquí."
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-sm text-sky-400 border border-sky-400/20 hover:bg-sky-400/10 transition-all duration-200 text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            Buscar ciudades
          </Link>
        </EmptyState>
      )}

      {favorites.length > 0 && (
        <p className="mt-6 text-center text-xs text-white/20">
          Pasa el cursor sobre una tarjeta y haz clic en ✕ para eliminarla · Los favoritos se guardan en tu navegador
        </p>
      )}
    </div>
  )
}
