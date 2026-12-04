interface GoobyAvatarProps {
  avatarUrl: string | null
  name: string
  color: string
  textColor: string
}

export default function GoobyAvatar({ avatarUrl, name, color, textColor }: GoobyAvatarProps) {
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={`${name} avatar`}
        width={140}
        height={140}
        className="h-36 w-36 rounded-full border-4 border-ink object-cover shadow-cartoon-sm"
        style={{ backgroundColor: color }}
        loading="lazy"
      />
    )
  }

  const initial = name.trim().charAt(0).toUpperCase() || 'G'

  return (
    <div
      className="relative flex h-36 w-36 items-center justify-center rounded-full border-4 border-ink shadow-cartoon-sm"
      style={{ backgroundColor: color }}
      role="img"
      aria-label={`${name} (no avatar yet)`}
    >
      <span className="text-7xl" aria-hidden="true">🐶</span>
      <span
        className="absolute -bottom-1 -right-1 flex h-11 w-11 items-center justify-center rounded-full border-4 border-ink bg-white font-display text-xl font-bold"
        style={{ color: textColor === '#ffffff' ? color : '#1e1b4b' }}
      >
        {initial}
      </span>
    </div>
  )
}