import { createContext, useContext, useState, useCallback, useEffect } from 'react'

const WeatherContext = createContext(null)

export function WeatherProvider({ children }) {
  const [currentWeather, setCurrentWeather] = useState(null)
  const [selectedCity, setSelectedCity] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem('skywatcher_favorites')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('skywatcher_favorites', JSON.stringify(favorites))
  }, [favorites])

  const addFavorite = useCallback((city) => {
    setFavorites(prev => {
      if (prev.some(f => f.id === city.id)) return prev
      return [...prev, city]
    })
  }, [])

  const removeFavorite = useCallback((cityId) => {
    setFavorites(prev => prev.filter(f => f.id !== cityId))
  }, [])

  const isFavorite = useCallback((cityId) => {
    return favorites.some(f => f.id === cityId)
  }, [favorites])

  const clearError = useCallback(() => setError(null), [])

  return (
    <WeatherContext.Provider value={{
      currentWeather,
      setCurrentWeather,
      selectedCity,
      setSelectedCity,
      isLoading,
      setIsLoading,
      error,
      setError,
      clearError,
      favorites,
      addFavorite,
      removeFavorite,
      isFavorite,
    }}>
      {children}
    </WeatherContext.Provider>
  )
}

export function useWeatherContext() {
  const ctx = useContext(WeatherContext)
  if (!ctx) throw new Error('useWeatherContext must be used within WeatherProvider')
  return ctx
}
