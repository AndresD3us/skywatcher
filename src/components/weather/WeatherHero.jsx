import { useClock } from '../../hooks/useClock.js'
import { useWeatherContext } from '../../context/WeatherContext.jsx'
import {
  getWeatherInfo,
  formatTemp,
  getWindDirection,
  formatVisibility,
  getTempAccent,
} from '../../utils/weatherUtils.js'
import FavoriteButton from '../favorites/FavoriteButton.jsx'

export default function WeatherHero({ weather }) {
  const { current, city, timezone } = weather
  const { time, date } = useClock(timezone)
  const info = getWeatherInfo(current.weatherCode)
  const tempColor = getTempAccent(current.temperature)

  return (
    <article className="glass rounded-3xl p-6 sm:p-8 animate-fade-up relative overflow-hidden">
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-20"
        style={{ background: current.isDay
          ? 'radial-gradient(circle, #fbbf24 0%, transparent 70%)'
          : 'radial-gradient(circle, #3b82d4 0%, transparent 70%)'
        }}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-white/40 text-sm" aria-hidden="true">📍</span>
            <h1 className="text-white font-semibold text-lg leading-tight">
              {city.name}
              {city.admin1 && <span className="text-white/40 font-normal">, {city.admin1}</span>}
            </h1>
          </div>
          <p className="text-white/30 text-xs">{city.country}</p>
        </div>

        <FavoriteButton city={city} />
      </div>

      {time && (
        <div className="mb-4">
          <p className="font-mono text-white/60 text-sm tracking-wider">{time}</p>
          <p className="text-white/30 text-xs capitalize">{date}</p>
        </div>
      )}

      <div className="flex items-end gap-4 mb-3">
        <p className={`temp-hero ${tempColor} leading-none`} aria-label={`${current.temperature} grados`}>
          {formatTemp(current.temperature)}
        </p>
        <div className="pb-3">
          <span className="text-5xl animate-float inline-block" role="img" aria-label={info.label}>
            {info.emoji}
          </span>
        </div>
      </div>

      <div className="mb-8">
        <p className="text-white font-medium text-lg">{info.label}</p>
        <p className="text-white/40 text-sm">
          Sensación {formatTemp(current.feelsLike)} · Humedad {current.humidity}%
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon="💨"
          label="Viento"
          value={`${Math.round(current.windSpeed)} km/h`}
          sub={getWindDirection(current.windDirection)}
        />
        <StatCard
          icon="🌡️"
          label="Presión"
          value={`${Math.round(current.pressure)} hPa`}
        />
        <StatCard
          icon="👁️"
          label="Visibilidad"
          value={formatVisibility(current.visibility)}
        />
        <StatCard
          icon="☁️"
          label="Nubosidad"
          value={`${current.cloudCover}%`}
        />
      </div>
    </article>
  )
}

function StatCard({ icon, label, value, sub }) {
  return (
    <div className="glass-sm rounded-2xl p-4 flex flex-col gap-1">
      <span className="text-xl" aria-hidden="true">{icon}</span>
      <p className="stat-label">{label}</p>
      <p className="text-white font-semibold text-base leading-tight">{value}</p>
      {sub && <p className="text-white/30 text-xs">{sub}</p>}
    </div>
  )
}
