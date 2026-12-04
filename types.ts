export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  type: string
  status?: string
  created_at?: string
  modified_at?: string
  published_at?: string | null
  metadata: Record<string, unknown>
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings'
  metadata: {
    top_handle?: string
    handle_url?: string
    page_title?: string
    master_chant?: string
    chorus_mode_active?: boolean
  }
}

export interface Gooby extends CosmicObject {
  type: 'goobies'
  metadata: {
    name?: string
    chant_text?: string
    voice_style?: string
    voice_pitch?: number | string
    avatar?: CosmicImage | null
    accent_color?: string
  }
}

export interface CosmicListResponse<T> {
  objects?: T[]
  total?: number
}

// Serializable shapes passed to client components
export interface GoobyCardData {
  id: string
  slug: string
  name: string
  chant: string
  voiceStyle: string
  pitch: number
  color: string
  textColor: string
  avatarUrl: string | null
}

export interface SiteContent {
  handle: string
  handleUrl: string
  title: string
  masterChant: string
  chorusMode: boolean
}