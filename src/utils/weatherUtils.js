export const WMO_CODES = {
  0:  { label: 'Despejado',          emoji: '☀️',  icon: 'sun',         gradient: 'dawn' },
  1:  { label: 'Mayormente despejado', emoji: '🌤️', icon: 'sun-cloud',   gradient: 'dawn' },
  2:  { label: 'Parcialmente nublado', emoji: '⛅',  icon: 'cloud-sun',   gradient: 'dawn' },
  3:  { label: 'Nublado',             emoji: '☁️',  icon: 'cloud',       gradient: 'storm' },
  45: { label: 'Niebla',              emoji: '🌫️', icon: 'fog',         gradient: 'storm' },
  48: { label: 'Niebla helada',       emoji: '🌫️', icon: 'fog',         gradient: 'storm' },
  51: { label: 'Llovizna leve',       emoji: '🌦️', icon: 'drizzle',     gradient: 'rain' },
  53: { label: 'Llovizna moderada',   emoji: '🌧️', icon: 'drizzle',     gradient: 'rain' },
  55: { label: 'Llovizna intensa',    emoji: '🌧️', icon: 'drizzle',     gradient: 'rain' },
  61: { label: 'Lluvia leve',         emoji: '🌧️', icon: 'rain',        gradient: 'rain' },
  63: { label: 'Lluvia moderada',     emoji: '🌧️', icon: 'rain',        gradient: 'rain' },
  65: { label: 'Lluvia intensa',      emoji: '🌧️', icon: 'rain',        gradient: 'rain' },
  71: { label: 'Nevada leve',         emoji: '🌨️', icon: 'snow',        gradient: 'snow' },
  73: { label: 'Nevada moderada',     emoji: '❄️',  icon: 'snow',        gradient: 'snow' },
  75: { label: 'Nevada intensa',      emoji: '❄️',  icon: 'snow',        gradient: 'snow' },
  77: { label: 'Granizo',             emoji: '🌨️', icon: 'hail',        gradient: 'snow' },
  80: { label: 'Chubascos leves',     emoji: '🌦️', icon: 'showers',     gradient: 'rain' },
  81: { label: 'Chubascos moderados', emoji: '🌧️', icon: 'showers',     gradient: 'rain' },
  82: { label: 'Chubascos intensos',  emoji: '⛈️',  icon: 'showers',     gradient: 'storm' },
  85: { label: 'Nevadas',             emoji: '🌨️', icon: 'snow',        gradient: 'snow' },
  86: { label: 'Nevadas intensas',    emoji: '❄️',  icon: 'snow',        gradient: 'snow' },
  95: { label: 'Tormenta',            emoji: '⛈️',  icon: 'thunderstorm', gradient: 'storm' },
  96: { label: 'Tormenta con granizo', emoji: '⛈️', icon: 'thunderstorm', gradient: 'storm' },
  99: { label: 'Tormenta fuerte',     emoji: '🌩️', icon: 'thunderstorm', gradient: 'storm' },
}

export function getWeatherInfo(code) {
  return WMO_CODES[code] ?? { label: 'Desconocido', emoji: '🌡️', icon: 'unknown', gradient: 'dawn' }
}

export function getWindDirection(degrees) {
  if (degrees == null) return '—'
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
                'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO']
  return dirs[Math.round(degrees / 22.5) % 16]
}

export function formatTemp(val, decimals = 0) {
  if (val == null || isNaN(val)) return '—'
  return `${Math.round(val)}°`
}

export function formatTime(isoString) {
  if (!isoString) return '—'
  return new Date(isoString).toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

export function formatShortDate(isoString) {
  if (!isoString) return '—'
  return new Date(isoString).toLocaleDateString('es-ES', {
    weekday: 'short',
    day: 'numeric',
  })
}

export function formatLongDate(isoString) {
  if (!isoString) return ''
  return new Date(isoString).toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

export function formatVisibility(meters) {
  if (meters == null) return '—'
  if (meters >= 10000) return '+10 km'
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`
  return `${meters} m`
}

export function getUVLabel(uv) {
  if (uv == null) return '—'
  if (uv <= 2) return 'Bajo'
  if (uv <= 5) return 'Moderado'
  if (uv <= 7) return 'Alto'
  if (uv <= 10) return 'Muy alto'
  return 'Extremo'
}

export function getAtmosphereClass(weatherCode, isDay) {
  const info = getWeatherInfo(weatherCode)
  if (!isDay) return 'bg-atmosphere-night'
  if (info.gradient === 'storm') return 'bg-atmosphere-storm'
  if (info.gradient === 'dawn') return 'bg-atmosphere-dawn'
  return 'bg-atmosphere-night'
}

export function getTempAccent(temp) {
  if (temp == null) return 'text-white'
  if (temp >= 35) return 'text-orange-400'
  if (temp >= 28) return 'text-amber-400'
  if (temp >= 20) return 'text-yellow-300'
  if (temp >= 10) return 'text-sky-300'
  if (temp >= 0)  return 'text-blue-400'
  return 'text-indigo-400'
}

export function getLocalTime(timezone) {
  return new Date().toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: timezone,
  })
}

export function getLocalDate(timezone) {
  return new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: timezone,
  })
}

export function buildCityId(city) {
  return `${city.latitude?.toFixed(3)}_${city.longitude?.toFixed(3)}`
}

export function normalizeCity(result) {
  return {
    id: buildCityId(result),
    name: result.name,
    country: result.country,
    countryCode: result.country_code,
    admin1: result.admin1,
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone ?? 'auto',
    population: result.population,
  }
}
