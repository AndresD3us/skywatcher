import { useState, useEffect, useRef, useCallback } from 'react'
import { searchCities } from '../services/weatherService.js'
import { normalizeCity } from '../utils/weatherUtils.js'

export function useSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const [searchError, setSearchError] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const debounceRef = useRef(null)
  const abortRef = useRef(null)

  const search = useCallback(async (q) => {
    if (!q || q.trim().length < 2) {
      setResults([])
      setIsOpen(false)
      return
    }

    setIsSearching(true)
    setSearchError(null)

    if (abortRef.current) abortRef.current.abort()
    abortRef.current = new AbortController()

    try {
      const raw = await searchCities(q)
      const normalized = raw.map(normalizeCity)
      setResults(normalized)
      setIsOpen(normalized.length > 0)
    } catch (err) {
      if (err.name === 'CanceledError' || err.name === 'AbortError') return
      setSearchError('Error al buscar ciudades.')
      setResults([])
    } finally {
      setIsSearching(false)
    }
  }, [])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    if (!query.trim()) {
      setResults([])
      setIsOpen(false)
      setIsSearching(false)
      return
    }

    setIsSearching(true)
    debounceRef.current = setTimeout(() => {
      search(query)
    }, 350)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query, search])

  const clearSearch = useCallback(() => {
    setQuery('')
    setResults([])
    setIsOpen(false)
    setSearchError(null)
  }, [])

  const closeDropdown = useCallback(() => {
    setIsOpen(false)
  }, [])

  return {
    query,
    setQuery,
    results,
    isSearching,
    searchError,
    isOpen,
    closeDropdown,
    clearSearch,
  }
}
