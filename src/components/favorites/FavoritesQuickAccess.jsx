import { useWeatherContext } from '../../context/WeatherContext.jsx'
import { useWeather } from '../../hooks/useWeather.js'

export default function FavoritesQuickAccess() {
  const { favorites } = useWeatherContext()
  const { loadWeather, city: activeCity } = useWeather()

  if (!favorites.length) return null

  return (
    <section aria-label="Ciudades favoritas" className="animate-fade-in">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs text-white/30 font-medium tracking-widest uppercase">Favoritos</span>
      </div>
      <div className="scroll-x flex gap-2 pb-1">
        {favorites.map(city => {
          const isActive = activeCity?.id === city.id
          return (
            <button
              key={city.id}
              onClick={() => loadWeather(city)}
              className={`shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200
                ${isActive
                  ? 'bg-sky-500/20 border border-sky-400/30 text-sky-200'
                  : 'glass-sm text-white/50 hover:text-white hover:bg-white/8'
                }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span aria-hidden="true">📍</span>
              <span className="truncate max-w-[120px]">{city.name}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
