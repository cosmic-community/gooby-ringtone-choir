import { getCosmic } from '@/lib/cosmic-preview'
import { hasStatus } from '@/lib/cosmic'
import { toGoobyCardData, toSiteContent } from '@/lib/goobies'
import type { CosmicListResponse, Gooby, SiteSettings } from '@/types'
import Hero from '@/components/Hero'
import Soundboard from '@/components/Soundboard'

async function loadSettings(): Promise<SiteSettings | null> {
  try {
    const { cosmic, previewToken } = await getCosmic()
    const query = cosmic.objects
      .find({ type: 'site-settings' })
      .props(['id', 'slug', 'title', 'type', 'metadata'])
      .depth(0)
      .limit(1)
    const res = (previewToken ? await query.status('any') : await query) as CosmicListResponse<SiteSettings>
    return res.objects?.[0] ?? null
  } catch (error) {
    if (!(hasStatus(error) && error.status === 404)) {
      console.error('Failed to load site settings', error)
    }
    return null
  }
}

async function loadGoobies(): Promise<Gooby[]> {
  try {
    const { cosmic, previewToken } = await getCosmic()
    const query = cosmic.objects
      .find({ type: 'goobies' })
      .props(['id', 'slug', 'title', 'type', 'created_at', 'metadata'])
      .depth(0)
      .limit(100)
    const res = (previewToken ? await query.status('any') : await query) as CosmicListResponse<Gooby>
    const list = res.objects ?? []
    return [...list].sort((a, b) => {
      const timeA = a.created_at ? Date.parse(a.created_at) : 0
      const timeB = b.created_at ? Date.parse(b.created_at) : 0
      return timeA - timeB
    })
  } catch (error) {
    if (!(hasStatus(error) && error.status === 404)) {
      console.error('Failed to load goobies', error)
    }
    return []
  }
}

export default async function HomePage() {
  const [settings, goobies] = await Promise.all([loadSettings(), loadGoobies()])
  const site = toSiteContent(settings)
  const cards = goobies.map((g, i) => toGoobyCardData(g, i))

  return (
    <main className="min-h-screen pb-28">
      <Hero site={site} goobyCount={cards.length} />
      <Soundboard goobies={cards} masterChant={site.masterChant} chorusMode={site.chorusMode} />
      <footer className="mx-auto mt-16 max-w-3xl px-4 text-center">
        <a
          href={site.handleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border-4 border-ink bg-red-500 px-6 py-3 font-display text-lg font-bold text-white shadow-cartoon transition-transform hover:-translate-y-1"
        >
          ▶ Visit {site.handle} on YouTube
        </a>
        <p className="mt-6 text-sm font-semibold text-ink/70">
          A fan-made Gooby soundboard. Gooby never goes alone. 🦴
        </p>
      </footer>
    </main>
  )
}