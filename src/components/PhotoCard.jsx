import React, { useState } from 'react'

export default function PhotoCard({ photo, isFavourite, onToggleFavourite }) {
  const [popped, setPopped] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const imageUrl = `https://picsum.photos/id/${photo.id}/600/400`

  const handleHeartClick = (e) => {
    e.stopPropagation()
    setPopped(true)
    onToggleFavourite(photo.id)
    setTimeout(() => setPopped(false), 300)
  }

  return (
    <article
      className="card-hover bg-white rounded-2xl overflow-hidden shadow-md group relative animate-slide-up"
      style={{ animationFillMode: 'both' }}
    >
      {/* Image container */}
      <div className="relative overflow-hidden aspect-[3/2] bg-blush">
        {/* Skeleton shimmer while loading */}
        {!imgLoaded && (
          <div className="absolute inset-0 shimmer-bg" />
        )}

        <img
          src={imageUrl}
          alt={`Photo by ${photo.author}`}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
        />

        {/* Subtle dark gradient at bottom for text legibility */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Card footer */}
      <div className="px-4 py-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-widest text-sepia font-body font-medium mb-0.5">
            Photographer
          </p>
          <p className="font-display text-sm font-semibold text-ink truncate">
            {photo.author}
          </p>
        </div>

        {/* Heart toggle button */}
        <button
          onClick={handleHeartClick}
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-1 ${
            isFavourite
              ? 'bg-red-50 text-red-500 shadow-sm'
              : 'bg-cream text-ink/30 hover:bg-red-50 hover:text-red-400'
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavourite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={isFavourite ? '0' : '1.8'}
            className={`w-5 h-5 transition-transform ${popped ? 'animate-heart-pop' : ''}`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
        </button>
      </div>
    </article>
  )
}
