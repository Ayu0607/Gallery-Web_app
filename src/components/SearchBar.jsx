import React from 'react'

export default function SearchBar({ value, onChange, resultCount, totalCount }) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative group">
        {/* Search icon */}
        <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5 text-sepia/60"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 15.803a7.5 7.5 0 0 0 10.607 0Z"
            />
          </svg>
        </div>

        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder="Search by photographer…"
          aria-label="Search photos by photographer name"
          className="w-full pl-12 pr-12 py-3.5 bg-white border border-blush rounded-2xl
            font-body text-ink placeholder:text-ink/30 text-sm
            shadow-sm transition-all duration-200
            focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20
            hover:border-sepia/40"
        />

        {/* Clear button */}
        {value && (
          <button
            onClick={() => onChange({ target: { value: '' } })}
            aria-label="Clear search"
            className="absolute inset-y-0 right-4 flex items-center text-ink/30 hover:text-sepia transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        )}
      </div>

      {/* Result count */}
      {value && (
        <p className="mt-2 text-xs text-sepia/70 font-body text-center animate-fade-in">
          {resultCount === 0
            ? 'No photographers found'
            : `${resultCount} of ${totalCount} photos`}
        </p>
      )}
    </div>
  )
}
