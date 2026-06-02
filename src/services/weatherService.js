import axios from 'axios'

const geocodingApi = axios.create({
  baseURL: 'https://geocoding-api.open-meteo.com/v1',
  timeout: 8000,
})

const weatherApi = axios.create({
  baseURL: 'https://api.open-meteo.com/v1',
  timeout: 10000,
})

export async function searchCities(query) {
  if (!query || query.trim().length < 2) return []

  const response = await geocodingApi.get('/search', {
    params: {
      name: query.trim(),
      count: 8,
      language: 'es',
      format: 'json',
    },
  })

  return response.data.results || []
}

export async function fetchWeatherData(latitude, longitude, timezone = 'auto') {
  const response = await weatherApi.get('/forecast', {
    params: {
      latitude,
      longitude,
      timezone,
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'is_day',
        'precipitation',
        'weather_code',
        'cloud_cover',
        'pressure_msl',
        'surface_pressure',
        'wind_speed_10m',
        'wind_direction_10m',
        'wind_gusts_10m',
        'visibility',
      ].join(','),
      hourly: [
        'temperature_2m',
        'precipitation_probability',
        'weather_code',
        'wind_speed_10m',
        'relative_humidity_2m',
        'apparent_temperature',
        'visibility',
      ].join(','),
      daily: [
        'weather_code',
        'temperature_2m_max',
        'temperature_2m_min',
        'apparent_temperature_max',
        'apparent_temperature_min',
        'sunrise',
        'sunset',
        'precipitation_sum',
        'precipitation_probability_max',
        'wind_speed_10m_max',
        'wind_gusts_10m_max',
      ].join(','),
      forecast_days: 7,
      wind_speed_unit: 'kmh',
    },
  })

  return response.data
}

export function transformWeatherData(raw, city) {
  const { current, current_units, hourly, daily } = raw

  const now = new Date()

  const startIdx = hourly.time.findIndex(t => {
    const d = new Date(t)
    return d >= now
  })

  const next24 = hourly.time
    .slice(startIdx, startIdx + 24)
    .map((time, i) => ({
      time,
      hour: new Date(time).getHours(),
      temperature: hourly.temperature_2m[startIdx + i],
      precipProbability: hourly.precipitation_probability[startIdx + i],
      weatherCode: hourly.weather_code[startIdx + i],
      windSpeed: hourly.wind_speed_10m[startIdx + i],
      humidity: hourly.relative_humidity_2m[startIdx + i],
      feelsLike: hourly.apparent_temperature[startIdx + i],
      visibility: hourly.visibility[startIdx + i],
    }))

  const forecast = daily.time.map((date, i) => ({
    date,
    weatherCode: daily.weather_code[i],
    tempMax: daily.temperature_2m_max[i],
    tempMin: daily.temperature_2m_min[i],
    feelsMax: daily.apparent_temperature_max[i],
    feelsMin: daily.apparent_temperature_min[i],
    sunrise: daily.sunrise[i],
    sunset: daily.sunset[i],
    precipSum: daily.precipitation_sum[i],
    precipProbMax: daily.precipitation_probability_max[i],
    windSpeedMax: daily.wind_speed_10m_max[i],
    windGustsMax: daily.wind_gusts_10m_max[i],
  }))

  return {
    city,
    fetchedAt: new Date().toISOString(),
    timezone: raw.timezone,
    current: {
      temperature: current.temperature_2m,
      feelsLike: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      weatherCode: current.weather_code,
      isDay: current.is_day,
      precipitation: current.precipitation,
      cloudCover: current.cloud_cover,
      pressure: current.pressure_msl,
      windSpeed: current.wind_speed_10m,
      windDirection: current.wind_direction_10m,
      windGusts: current.wind_gusts_10m,
      visibility: current.visibility,
      units: current_units,
    },
    hourly: next24,
    daily: forecast,
  }
}
