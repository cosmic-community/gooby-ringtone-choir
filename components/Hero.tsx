import type { SiteContent } from '@/types'

interface HeroProps {
  site: SiteContent
  goobyCount: number
}

export default function Hero({ site, goobyCount }: HeroProps) {
  return (
    <header className="relative overflow-hidden px-4 pt-6">
      <div className="flex justify-center">
        <a
          href={site.handleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border-4 border-ink bg-white px-5 py-2 font-display text-xl font-bold shadow-cartoon-sm transition-transform hover:-translate-y-0.5"
        >
          {site.handle}
        </a>
      </div>

      <div className="mx-auto mt-10 max-w-4xl text-center">
        <div className="mb-4 flex justify-center gap-3 text-4xl sm:text-5xl" aria-hidden="true">
          <span className="animate-float">📱</span>
          <span className="animate-float [animation-delay:0.3s]">🐶</span>
          <span className="animate-float [animation-delay:0.6s]">🛏️</span>
          <span className="animate-float [animation-delay:0.9s]">🦴</span>
        </div>
        <h1 className="font-display text-5xl font-bold leading-tight text-ink sm:text-7xl">
          {site.title}
        </h1>

        <div className="relative mx-auto mt-8 max-w-2xl rounded-[2rem] border-4 border-ink bg-yellow-300 px-6 py-6 shadow-cartoon sm:px-10">
          <p className="font-display text-2xl font-bold leading-snug sm:text-3xl">
            “{site.masterChant}”
          </p>
          <span
            className="absolute -bottom-5 left-12 h-8 w-8 rotate-45 border-b-4 border-r-4 border-ink bg-yellow-300"
            aria-hidden="true"
          />
        </div>

        <p className="mt-10 font-bold text-ink/80">
          {goobyCount > 0
            ? `${goobyCount} Goob${goobyCount === 1 ? 'y' : 'ies'} ready to sing. Tap one, or wake the whole choir!`
            : 'The choir is still rehearsing…'}
        </p>
      </div>
    </header>
  )
}