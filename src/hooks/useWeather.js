import { useCallback } from 'react'
import { useWeatherContext } from '../context/WeatherContext.jsx'
import { fetchWeatherData, transformWeatherData } from '../services/weatherService.js'

export function useWeather() {
  const {
    currentWeather,
    setCurrentWeather,
    selectedCity,
    setSelectedCity,
    isLoading,
    setIsLoading,
    error,
    setError,
    clearError,
  } = useWeatherContext()

  const loadWeather = useCallback(async (city) => {
    if (!city) return

    setIsLoading(true)
    setError(null)
    setSelectedCity(city)

    try {
      const raw = await fetchWeatherData(city.latitude, city.longitude, city.timezone)
      const data = transformWeatherData(raw, city)
      setCurrentWeather(data)
    } catch (err) {
      console.error('Weather fetch error:', err)
      if (err.code === 'ECONNABORTED' || err.message?.includes('timeout')) {
        setError('La solicitud tardó demasiado. Verifica tu conexión e intenta de nuevo.')
      } else if (err.response?.status >= 500) {
        setError('El servicio meteorológico no está disponible en este momento.')
      } else {
        setError('No se pudieron obtener los datos del clima. Intenta de nuevo.')
      }
    } finally {
      setIsLoading(false)
    }
  }, [setCurrentWeather, setError, setIsLoading, setSelectedCity])

  const refresh = useCallback(() => {
    if (selectedCity) loadWeather(selectedCity)
  }, [selectedCity, loadWeather])

  return {
    weather: currentWeather,
    city: selectedCity,
    isLoading,
    error,
    clearError,
    loadWeather,
    refresh,
  }
}
