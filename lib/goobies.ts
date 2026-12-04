import { getMetafieldValue } from '@/lib/cosmic'
import { normalizePitch } from '@/lib/speech'
import type { Gooby, GoobyCardData, SiteContent, SiteSettings } from '@/types'

const PALETTE: string[] = ['#ff5fa2', '#ffd23f', '#3bceac', '#5b8cff', '#ff8a3d', '#a66cff', '#7bd389']

const DEFAULT_CHANT =
  'Gooby ringtone on my phone, gooby pillow, gooby bone, gooby never goes alone!'

function normalizeHex(value: string): string | null {
  const trimmed = value.trim().replace(/^#/, '')
  if (/^[0-9a-f]{3}$/i.test(trimmed)) {
    return `#${trimmed.split('').map((c) => c + c).join('')}`.toLowerCase()
  }
  if (/^[0-9a-f]{6}$/i.test(trimmed)) return `#${trimmed}`.toLowerCase()
  return null
}

export function getReadableTextColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.6 ? '#1e1b4b' : '#ffffff'
}

export function toGoobyCardData(gooby: Gooby, index: number): GoobyCardData {
  const meta = gooby.metadata ?? {}
  const fallbackColor = PALETTE[index % PALETTE.length] ?? '#ff5fa2'
  const color = normalizeHex(getMetafieldValue(meta.accent_color)) ?? fallbackColor
  const rawPitch = Number(getMetafieldValue(meta.voice_pitch))
  const avatar = meta.avatar?.imgix_url
    ? `${meta.avatar.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`
    : null

  return {
    id: gooby.id,
    slug: gooby.slug,
    name: getMetafieldValue(meta.name) || gooby.title || 'Gooby',
    chant: getMetafieldValue(meta.chant_text) || 'Gooby!',
    voiceStyle: getMetafieldValue(meta.voice_style),
    pitch: normalizePitch(rawPitch),
    color,
    textColor: getReadableTextColor(color),
    avatarUrl: avatar,
  }
}

export function toSiteContent(settings: SiteSettings | null): SiteContent {
  const meta = settings?.metadata ?? {}
  const rawHandle = getMetafieldValue(meta.top_handle) || '@kreekcraft'
  const handle = rawHandle.startsWith('@') ? rawHandle : `@${rawHandle}`
  const chorusRaw = meta.chorus_mode_active
  const chorusMode =
    chorusRaw === undefined || chorusRaw === null
      ? true
      : chorusRaw === true || getMetafieldValue(chorusRaw) === 'true'

  return {
    handle,
    handleUrl: getMetafieldValue(meta.handle_url) || 'https://www.youtube.com/@KreekCraft',
    title: getMetafieldValue(meta.page_title) || settings?.title || 'The Gooby Ringtone Choir',
    masterChant: getMetafieldValue(meta.master_chant) || DEFAULT_CHANT,
    chorusMode,
  }
}