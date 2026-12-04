import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="text-7xl">🦴</div>
      <h1 className="font-display text-3xl font-bold">This Gooby wandered off.</h1>
      <Link
        href="/"
        className="rounded-full border-4 border-ink bg-pink-400 px-6 py-3 font-display text-lg font-bold text-white shadow-cartoon"
      >
        Back to the choir
      </Link>
    </div>
  )
}