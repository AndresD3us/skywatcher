import { useRef, useEffect } from 'react'
import { getWeatherInfo, formatTemp } from '../../utils/weatherUtils.js'

export default function HourlyForecast({ hourly }) {
  const scrollRef = useRef(null)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    let isDown = false
    let startX = 0
    let scrollLeft = 0

    const onMouseDown = (e) => {
      isDown = true
      el.style.cursor = 'grabbing'
      startX = e.pageX - el.offsetLeft
      scrollLeft = el.scrollLeft
    }
    const onMouseLeave = () => {
      isDown = false
      el.style.cursor = 'grab'
    }
    const onMouseUp = () => {
      isDown = false
      el.style.cursor = 'grab'
    }
    const onMouseMove = (e) => {
      if (!isDown) return
      e.preventDefault()
      const x = e.pageX - el.offsetLeft
      const walk = (x - startX) * 1.5
      el.scrollLeft = scrollLeft - walk
    }

    el.style.cursor = 'grab'
    el.addEventListener('mousedown', onMouseDown)
    el.addEventListener('mouseleave', onMouseLeave)
    el.addEventListener('mouseup', onMouseUp)
    el.addEventListener('mousemove', onMouseMove)

    return () => {
      el.removeEventListener('mousedown', onMouseDown)
      el.removeEventListener('mouseleave', onMouseLeave)
      el.removeEventListener('mouseup', onMouseUp)
      el.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  if (!hourly?.length) return null

  return (
    <article className="glass rounded-3xl p-5 sm:p-6 animate-fade-up delay-200 overflow-hidden">
      <h2 className="stat-label mb-4">Próximas 24 horas</h2>

      <div ref={scrollRef} className="scroll-x flex gap-2 select-none" role="list" style={{ padding: '4px 4px 8px 4px' }}>
        {hourly.map((h, i) => {
          const info = getWeatherInfo(h.weatherCode)
          const isNow = i === 0
          const date = new Date(h.time)
          const hourLabel = isNow ? 'Ahora' : date.toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          })

          return (
            <div
              key={h.time}
              role="listitem"
              className={`shrink-0 flex flex-col items-center gap-2 px-3 py-3.5 rounded-2xl min-w-[72px] text-center transition-all duration-200
                ${isNow
                  ? 'card-now'
                  : 'glass-sm hover:bg-white/5'
                }`}
              style={{ animationDelay: `${i * 30}ms` }}
              aria-label={`${hourLabel}: ${formatTemp(h.temperature)}, ${info.label}, lluvia ${h.precipProbability ?? 0}%`}
            >
              <p className={`text-xs font-medium ${isNow ? 'text-sky-300' : 'text-white/40'}`}>
                {hourLabel}
              </p>

              <span className="text-xl" aria-hidden="true">{info.emoji}</span>

              <p className="font-semibold text-white text-sm">{formatTemp(h.temperature)}</p>

              {h.precipProbability != null && (
                <div className="flex items-center gap-0.5">
                  <span className="text-sky-400 text-xs" aria-hidden="true">💧</span>
                  <p className={`text-xs font-mono ${h.precipProbability > 40 ? 'text-sky-300' : 'text-white/30'}`}>
                    {h.precipProbability}%
                  </p>
                </div>
              )}

              <p className="text-white/20 text-xs font-mono">{Math.round(h.windSpeed)}<span className="text-white/10"> km</span></p>
            </div>
          )
        })}
      </div>
    </article>
  )
}