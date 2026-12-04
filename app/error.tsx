'use client'

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="text-7xl">😵</div>
      <h1 className="font-display text-3xl font-bold">A Gooby tripped over its bone!</h1>
      <button
        onClick={() => reset()}
        className="rounded-full border-4 border-ink bg-yellow-300 px-6 py-3 font-display text-lg font-bold shadow-cartoon"
      >
        Try again
      </button>
    </div>
  )
}