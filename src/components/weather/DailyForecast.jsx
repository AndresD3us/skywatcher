import { getWeatherInfo, formatTemp, formatShortDate } from '../../utils/weatherUtils.js'

export default function DailyForecast({ daily }) {
  if (!daily?.length) return null

  const globalMax = Math.max(...daily.map(d => d.tempMax))
  const globalMin = Math.min(...daily.map(d => d.tempMin))
  const range = globalMax - globalMin || 1

  return (
    <article className="glass rounded-3xl p-5 sm:p-6 animate-fade-up delay-300">
      <h2 className="stat-label mb-4">Pronóstico de 7 días</h2>

      <div className="flex flex-col gap-2 sm:hidden">
        {daily.map((day, i) => {
          const info = getWeatherInfo(day.weatherCode)
          const isToday = i === 0
          return (
            <DayRow key={day.date} day={day} info={info} isToday={isToday}
              globalMin={globalMin} range={range} index={i} />
          )
        })}
      </div>

      <div className="hidden sm:grid grid-cols-7 gap-2">
        {daily.map((day, i) => {
          const info = getWeatherInfo(day.weatherCode)
          const isToday = i === 0
          return (
            <DayCard key={day.date} day={day} info={info} isToday={isToday} index={i} />
          )
        })}
      </div>
    </article>
  )
}

function DayRow({ day, info, isToday, globalMin, range, index }) {
  const minPct = ((day.tempMin - globalMin) / range) * 100
  const maxPct = ((day.tempMax - globalMin) / range) * 100

  return (
    <div
      className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200
        ${isToday ? 'card-now' : 'glass-sm hover:bg-white/5'}`}
      style={{ animationDelay: `${index * 50}ms` }}
      aria-label={`${isToday ? 'Hoy' : formatShortDate(day.date)}: ${info.label}, máx ${formatTemp(day.tempMax)}, mín ${formatTemp(day.tempMin)}`}
    >
      <p className={`text-sm font-medium w-14 shrink-0 capitalize ${isToday ? 'text-sky-300' : 'text-white/60'}`}>
        {isToday ? 'Hoy' : formatShortDate(day.date)}
      </p>

      <span className="text-xl shrink-0 w-8 text-center" aria-hidden="true">{info.emoji}</span>

      <p className="text-white/30 text-xs flex-1 truncate hidden md:block">{info.label}</p>

      {day.precipProbMax != null && (
        <div className="flex items-center gap-0.5 shrink-0">
          <span className="text-sky-400 text-xs" aria-hidden="true">💧</span>
          <p className="text-xs font-mono text-sky-400/70">{day.precipProbMax}%</p>
        </div>
      )}

      <div className="flex items-center gap-2 w-28 shrink-0">
        <p className="text-white/40 text-xs font-mono w-7 text-right">{formatTemp(day.tempMin)}</p>
        <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-400"
            style={{ marginLeft: `${minPct}%`, width: `${maxPct - minPct}%` }}
            aria-hidden="true"
          />
        </div>
        <p className="text-white/80 text-xs font-mono w-7">{formatTemp(day.tempMax)}</p>
      </div>
    </div>
  )
}

function DayCard({ day, info, isToday, index }) {
  return (
    <div
      className={`flex flex-col items-center gap-2 px-2 py-4 rounded-2xl text-center transition-all duration-200
        ${isToday ? 'card-now' : 'glass-sm hover:bg-white/5'}`}
      style={{ animationDelay: `${index * 60}ms` }}
      aria-label={`${isToday ? 'Hoy' : formatShortDate(day.date)}: ${info.label}`}
    >
      <p className={`text-xs font-medium capitalize ${isToday ? 'text-sky-300' : 'text-white/40'}`}>
        {isToday ? 'Hoy' : formatShortDate(day.date)}
      </p>
      <span className="text-2xl my-1" aria-hidden="true">{info.emoji}</span>
      <p className="font-semibold text-white text-sm">{formatTemp(day.tempMax)}</p>
      <p className="text-white/30 text-xs">{formatTemp(day.tempMin)}</p>

      {day.precipProbMax != null && day.precipProbMax > 0 && (
        <div className="flex items-center gap-0.5 mt-1">
          <span className="text-sky-400 text-xs" aria-hidden="true">💧</span>
          <p className="text-xs font-mono text-sky-400/70">{day.precipProbMax}%</p>
        </div>
      )}
    </div>
  )
}
