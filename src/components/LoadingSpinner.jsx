import React from 'react'

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-5 animate-fade-in">
      {/* Film-reel style spinner */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-blush" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-gold animate-spin" />
        <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-sepia/40 animate-spin"
          style={{ animationDuration: '0.8s', animationDirection: 'reverse' }} />
      </div>
      <div className="text-center">
        <p className="font-display italic text-ink/60 text-lg">Developing photos…</p>
        <p className="font-body text-xs text-sepia/50 mt-1 uppercase tracking-widest">Please wait</p>
      </div>
    </div>
  )
}
