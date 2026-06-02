import { useWeather } from '../hooks/useWeather.js'
import SearchBar from '../components/ui/SearchBar.jsx'
import WeatherHero from '../components/weather/WeatherHero.jsx'
import WeatherDetails from '../components/weather/WeatherDetails.jsx'
import HourlyForecast from '../components/weather/HourlyForecast.jsx'
import DailyForecast from '../components/weather/DailyForecast.jsx'
import WeatherHeroSkeleton from '../components/ui/WeatherHeroSkeleton.jsx'
import ForecastSkeleton from '../components/ui/ForecastSkeleton.jsx'
import HourlySkeleton from '../components/ui/HourlySkeleton.jsx'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import FavoritesQuickAccess from '../components/favorites/FavoritesQuickAccess.jsx'

export default function HomePage() {
  const { weather, isLoading, error, clearError, refresh } = useWeather()

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">

      <section aria-label="Buscar ciudad">
        <SearchBar />
      </section>

      <FavoritesQuickAccess />

      {error && (
        <ErrorMessage
          message={error}
          onRetry={refresh}
          onDismiss={clearError}
        />
      )}

      {isLoading && (
        <>
          <WeatherHeroSkeleton />
          <HourlySkeleton />
          <ForecastSkeleton />
        </>
      )}

      {!isLoading && weather && (
        <>
          <WeatherHero weather={weather} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 flex flex-col gap-6">
              <HourlyForecast hourly={weather.hourly} />
              <DailyForecast daily={weather.daily} />
            </div>
            <div className="lg:col-span-1">
              <WeatherDetails weather={weather} />
            </div>
          </div>
        </>
      )}

      {!isLoading && !weather && !error && (
        <EmptyState
          icon="🌍"
          title="¿Dónde estás hoy?"
          description="Busca cualquier ciudad del mundo para ver el clima en tiempo real, el pronóstico de 7 días y más."
        >
          <p className="text-xs text-white/20 font-mono">Powered by Open-Meteo — datos gratuitos y precisos</p>
        </EmptyState>
      )}
    </div>
  )
}
