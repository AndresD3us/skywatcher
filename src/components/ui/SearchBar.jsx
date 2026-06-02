import { useRef, useEffect } from 'react'
import { useSearch } from '../../hooks/useSearch.js'
import { useWeather } from '../../hooks/useWeather.js'

export default function SearchBar({ onSelect }) {
  const { query, setQuery, results, isSearching, isOpen, closeDropdown, clearSearch } = useSearch()
  const { loadWeather } = useWeather()
  const containerRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        closeDropdown()
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [closeDropdown])

  function handleSelect(city) {
    loadWeather(city)
    clearSearch()
    onSelect?.()
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') {
      clearSearch()
      inputRef.current?.blur()
    }
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto">
      <div className={`glass flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 ${
        isOpen ? 'rounded-b-none border-b-transparent ring-1 ring-white/10' : ''
      }`}>
        <svg
          className="shrink-0 text-white/40 w-5 h-5"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          ref={inputRef}
          type="text"
          className="search-input flex-1"
          placeholder="Buscar ciudad, país..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck={false}
          aria-label="Buscar ciudad"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          role="combobox"
        />

        {isSearching && (
          <svg className="shrink-0 w-4 h-4 text-sky-400 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
        )}
        {!isSearching && query && (
          <button
            onClick={clearSearch}
            className="shrink-0 text-white/30 hover:text-white/60 transition-colors p-0.5 rounded-full"
            aria-label="Limpiar búsqueda"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div
          className="absolute left-0 right-0 z-50 border border-t-0 border-white/8 rounded-b-2xl overflow-hidden animate-fade-down"
          style={{ background: 'rgba(7,24,40,0.95)', backdropFilter: 'blur(24px)' }}
          role="listbox"
          aria-label="Resultados de búsqueda"
        >
          {results.map((city, i) => (
            <button
              key={city.id}
              role="option"
              onClick={() => handleSelect(city)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <span className="text-sky-400 shrink-0" aria-hidden="true">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0116 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </span>

              <div className="min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {city.name}
                  {city.admin1 && (
                    <span className="text-white/40 font-normal">, {city.admin1}</span>
                  )}
                </p>
                <p className="text-xs text-white/30 truncate">{city.country}</p>
              </div>

              {city.population && (
                <span className="ml-auto shrink-0 text-xs text-white/20 font-mono">
                  {city.population > 1_000_000
                    ? `${(city.population / 1_000_000).toFixed(1)}M`
                    : city.population > 1000
                    ? `${Math.round(city.population / 1000)}K`
                    : city.population}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
