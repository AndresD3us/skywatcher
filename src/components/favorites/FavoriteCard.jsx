import { useState } from 'react'
import { useWeatherContext } from '../../context/WeatherContext.jsx'
import { useWeather } from '../../hooks/useWeather.js'
import { fetchWeatherData, transformWeatherData } from '../../services/weatherService.js'
import { getWeatherInfo, formatTemp } from '../../utils/weatherUtils.js'
import { useNavigate } from 'react-router-dom'

export default function FavoriteCard({ city }) {
  const { removeFavorite } = useWeatherContext()
  const { loadWeather } = useWeather()
  const navigate = useNavigate()
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)

  useState(() => {
    let cancelled = false
    async function fetchPreview() {
      setLoading(true)
      try {
        const raw = await fetchWeatherData(city.latitude, city.longitude, city.timezone)
        if (!cancelled) {
          const data = transformWeatherData(raw, city)
          setPreview(data.current)
        }
      } catch {}
      finally { if (!cancelled) setLoading(false) }
    }
    fetchPreview()
    return () => { cancelled = true }
  }, [city])

  function handleLoad() {
    loadWeather(city)
    navigate('/')
  }

  const info = preview ? getWeatherInfo(preview.weatherCode) : null

  return (
    <article className="glass-hover rounded-2xl p-4 flex items-center gap-4 group">
      <div className="w-12 h-12 flex items-center justify-center rounded-xl glass-sm shrink-0">
        {loading
          ? <span className="text-white/20 text-lg animate-pulse">…</span>
          : <span className="text-2xl" aria-hidden="true">{info?.emoji ?? '🌍'}</span>
        }
      </div>

      <div className="flex-1 min-w-0" onClick={handleLoad} role="button" tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && handleLoad()}
        style={{ cursor: 'pointer' }}>
        <p className="font-semibold text-white text-sm truncate">{city.name}</p>
        <p className="text-white/30 text-xs truncate">{city.admin1 && `${city.admin1}, `}{city.country}</p>
        {preview && (
          <div className="flex items-center gap-2 mt-1">
            <span className="font-display text-lg text-white leading-none">
              {formatTemp(preview.temperature)}
            </span>
            <span className="text-white/30 text-xs">{info?.label}</span>
          </div>
        )}
        {loading && <div className="skeleton h-4 w-16 mt-1 rounded" />}
      </div>

      <button
        onClick={() => removeFavorite(city.id)}
        className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-400/10"
        aria-label={`Eliminar ${city.name} de favoritos`}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path d="M18 6 6 18M6 6l12 12"/>
        </svg>
      </button>
    </article>
  )
}
