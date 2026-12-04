'use client'

import type { GoobyCardData } from '@/types'
import GoobyAvatar from '@/components/GoobyAvatar'

interface GoobyCardProps {
  gooby: GoobyCardData
  isPlaying: boolean
  disabled: boolean
  onPlay: () => void
}

export default function GoobyCard({ gooby, isPlaying, disabled, onPlay }: GoobyCardProps) {
  return (
    <article
      className={`flex flex-col items-center rounded-[2rem] border-4 border-ink p-5 text-center shadow-cartoon transition-transform duration-200 ${
        isPlaying ? '-translate-y-2 scale-[1.02]' : 'hover:-translate-y-1'
      }`}
      style={{ backgroundColor: `${gooby.color}33` }}
    >
      <div className={isPlaying ? 'animate-wiggle' : ''}>
        <GoobyAvatar avatarUrl={gooby.avatarUrl} name={gooby.name} color={gooby.color} textColor={gooby.textColor} />
      </div>

      <h2 className="mt-4 font-display text-2xl font-bold">{gooby.name}</h2>
      {gooby.voiceStyle && (
        <span
          className="mt-1 rounded-full border-2 border-ink px-3 py-0.5 text-xs font-extrabold uppercase tracking-wide"
          style={{ backgroundColor: gooby.color, color: gooby.textColor }}
        >
          {gooby.voiceStyle}
        </span>
      )}

      <p className="mt-4 flex-1 rounded-2xl border-2 border-ink bg-white px-4 py-3 font-semibold leading-snug">
        “{gooby.chant}”
      </p>

      <button
        onClick={onPlay}
        disabled={disabled || !gooby.chant}
        aria-label={isPlaying ? `Stop ${gooby.name}` : `Play ${gooby.name}`}
        className="mt-5 w-full rounded-full border-4 border-ink px-5 py-3 font-display text-lg font-bold shadow-cartoon-sm transition-transform hover:-translate-y-0.5 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
        style={{ backgroundColor: gooby.color, color: gooby.textColor }}
      >
        {isPlaying ? '🔊 Singing… (tap to stop)' : '▶ Play'}
      </button>
    </article>
  )
}