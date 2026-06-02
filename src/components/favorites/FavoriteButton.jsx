import { useWeatherContext } from '../../context/WeatherContext.jsx'

export default function FavoriteButton({ city, size = 'md' }) {
  const { addFavorite, removeFavorite, isFavorite } = useWeatherContext()
  const active = isFavorite(city?.id)

  if (!city) return null

  function toggle() {
    if (active) {
      removeFavorite(city.id)
    } else {
      addFavorite(city)
    }
  }

  const sizeClass = size === 'sm' ? 'w-8 h-8 text-base' : 'w-10 h-10 text-xl'

  return (
    <button
      onClick={toggle}
      className={`${sizeClass} flex items-center justify-center rounded-xl transition-all duration-300 shrink-0
        ${active
          ? 'bg-amber-400/15 border border-amber-400/30 text-amber-400 shadow-glow-amber'
          : 'glass-sm text-white/30 hover:text-amber-400 hover:border-amber-400/20'
        }`}
      aria-label={active ? `Quitar ${city.name} de favoritos` : `Guardar ${city.name} en favoritos`}
      title={active ? 'Quitar de favoritos' : 'Guardar en favoritos'}
    >
      <span aria-hidden="true">{active ? '⭐' : '☆'}</span>
    </button>
  )
}
