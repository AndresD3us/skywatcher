import { formatTemp, formatTime, getWindDirection } from '../../utils/weatherUtils.js'

export default function WeatherDetails({ weather }) {
  const { current, daily } = weather
  const today = daily[0]

  return (
    <article className="glass rounded-3xl p-5 sm:p-6 animate-fade-up delay-100 h-full">
      <h2 className="stat-label mb-4">Detalles de hoy</h2>

      <div className="grid grid-cols-2 gap-3">

        <DetailRow
          icon="💧"
          label="Humedad"
          value={`${current.humidity}%`}
          bar={current.humidity}
          barColor="bg-sky-400"
        />

        <DetailRow
          icon="💨"
          label="Ráfagas de viento"
          value={`${Math.round(current.windGusts)} km/h`}
        />

        <DetailRow
          icon="🧭"
          label="Dirección"
          value={getWindDirection(current.windDirection)}
          sub={`${current.windDirection}°`}
        />

        <DetailRow
          icon="🌧️"
          label="Precipitación"
          value={`${current.precipitation} mm`}
        />

        {today && (
          <>
            <DetailRow
              icon="🌅"
              label="Amanecer"
              value={formatTime(today.sunrise)}
            />
            <DetailRow
              icon="🌇"
              label="Atardecer"
              value={formatTime(today.sunset)}
            />
            <DetailRow
              icon="📈"
              label="Máx. del día"
              value={formatTemp(today.tempMax)}
            />
            <DetailRow
              icon="📉"
              label="Mín. del día"
              value={formatTemp(today.tempMin)}
            />
          </>
        )}
      </div>
    </article>
  )
}

function DetailRow({ icon, label, value, sub, bar, barColor }) {
  return (
    <div className="glass-sm rounded-xl p-3.5 flex flex-col gap-1.5">
      <div className="flex items-start gap-1.5 flex-wrap">
        <span className="text-base shrink-0 leading-none" aria-hidden="true">{icon}</span>
        <p className="text-[10px] font-medium text-white/40 uppercase tracking-wide leading-tight">{label}</p>
      </div>
      <p className="font-semibold text-white text-base">{value}</p>
      {sub && <p className="text-white/30 text-xs">{sub}</p>}
      {bar !== undefined && (
        <div className="h-1 bg-white/10 rounded-full overflow-hidden mt-1">
          <div
            className={`h-full rounded-full ${barColor ?? 'bg-sky-400'} transition-all duration-700`}
            style={{ width: `${Math.min(100, bar)}%` }}
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  )
}
