import React, { useCallback, useMemo, useReducer, useEffect, useState } from 'react'
import { useFetchPhotos } from '../hooks/useFetchPhotos'
import {
  favouritesReducer,
  ACTIONS,
  STORAGE_KEY,
} from '../context/favouritesReducer'
import PhotoCard from './PhotoCard'
import SearchBar from './SearchBar'
import LoadingSpinner from './LoadingSpinner'
import ErrorMessage from './ErrorMessage'
import FavouritesBar from './FavouritesBar'

export default function Gallery() {
  const { photos, loading, error } = useFetchPhotos(30)

  // ── Favourites state via useReducer ──────────────────────────────────────
  const [favourites, dispatch] = useReducer(favouritesReducer, new Set())

  // Hydrate favourites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        dispatch({ type: ACTIONS.LOAD_FROM_STORAGE, payload: parsed })
      }
    } catch {
      // Silently ignore corrupted storage
    }
  }, [])

  // Persist favourites to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...favourites]))
    } catch {
      // Silently ignore storage quota errors
    }
  }, [favourites])

  // ── Search state ─────────────────────────────────────────────────────────
  const [query, setQuery] = useState('')

  /**
   * useCallback: handleSearchChange has a stable reference across renders.
   * SearchBar only re-renders when `query` (its controlled value) changes,
   * not on every Gallery re-render — important when favourites toggle.
   */
  const handleSearchChange = useCallback((e) => {
    setQuery(e.target.value)
  }, [])

  /**
   * useMemo: filteredPhotos is recomputed only when `photos` or `query` changes.
   * Since photos is a large array (30 items) and filtering runs on every keystroke,
   * memoising avoids redundant work when unrelated state (e.g. favourites) updates.
   */
  const filteredPhotos = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return photos
    return photos.filter((p) =>
      p.author.toLowerCase().includes(trimmed)
    )
  }, [photos, query])

  // ── Toggle favourite ──────────────────────────────────────────────────────
  const handleToggleFavourite = useCallback((id) => {
    dispatch({ type: ACTIONS.TOGGLE_FAVOURITE, payload: id })
  }, [])

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <main className="min-h-screen grain-overlay">
      {/* ── Header ── */}
      <header className="text-center pt-16 pb-10 px-6 relative">
        {/* Decorative lines */}
        <div className="flex items-center gap-4 justify-center mb-6">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-sepia/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-gold" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-sepia/40" />
        </div>

        <h1 className="font-display text-5xl md:text-6xl font-bold text-ink leading-none tracking-tight">
          Lumière
        </h1>
        <p className="font-display italic text-sepia text-lg mt-2">
          A curated photo gallery
        </p>

        <div className="flex items-center gap-4 justify-center mt-6">
          <div className="h-px w-24 bg-gradient-to-r from-transparent to-sepia/30" />
          <div className="h-px w-24 bg-gradient-to-l from-transparent to-sepia/30" />
        </div>
      </header>

      {/* ── Search bar ── */}
      {!loading && !error && (
        <div className="px-6 pb-10 animate-fade-in">
          <SearchBar
            value={query}
            onChange={handleSearchChange}
            resultCount={filteredPhotos.length}
            totalCount={photos.length}
          />
        </div>
      )}

      {/* ── Content area ── */}
      <div className="px-6 pb-32 max-w-7xl mx-auto">
        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && filteredPhotos.length === 0 && (
          <div className="text-center py-24 animate-fade-in">
            <p className="font-display italic text-2xl text-ink/40">No photos found</p>
            <p className="font-body text-sm text-sepia/50 mt-2">
              Try a different photographer name
            </p>
          </div>
        )}

        {!loading && !error && filteredPhotos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPhotos.map((photo, i) => (
              <div
                key={photo.id}
                style={{ animationDelay: `${Math.min(i * 60, 600)}ms` }}
              >
                <PhotoCard
                  photo={photo}
                  isFavourite={favourites.has(photo.id)}
                  onToggleFavourite={handleToggleFavourite}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Favourites floating bar ── */}
      <FavouritesBar count={favourites.size} />
    </main>
  )
}
