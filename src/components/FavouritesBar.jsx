import React from 'react'

export default function FavouritesBar({ count }) {
  if (count === 0) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 animate-slide-up">
      <div className="flex items-center gap-2.5 bg-ink text-cream pl-4 pr-5 py-2.5 rounded-full shadow-xl font-body text-sm">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
          className="w-4 h-4 text-red-400">
          <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
        <span>
          <span className="font-semibold">{count}</span>
          {' '}
          {count === 1 ? 'favourite' : 'favourites'} saved
        </span>
      </div>
    </div>
  )
}
