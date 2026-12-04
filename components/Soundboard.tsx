'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { GoobyCardData } from '@/types'
import GoobyCard from '@/components/GoobyCard'
import { isSpeechSupported, speak, stopSpeaking, warmUpVoices } from '@/lib/speech'

interface SoundboardProps {
  goobies: GoobyCardData[]
  masterChant: string
  chorusMode: boolean
}

const CHANT_ID = '__master_chant__'

export default function Soundboard({ goobies, masterChant, chorusMode }: SoundboardProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [choirOn, setChoirOn] = useState<boolean>(false)
  const [supported, setSupported] = useState<boolean>(true)
  const runRef = useRef<number>(0)

  useEffect(() => {
    const ok = isSpeechSupported()
    setSupported(ok)
    if (ok) warmUpVoices()
    return () => stopSpeaking()
  }, [])

  const stopAll = useCallback((): void => {
    runRef.current += 1
    stopSpeaking()
    setActiveId(null)
    setChoirOn(false)
  }, [])

  const playOne = useCallback(async (gooby: GoobyCardData): Promise<void> => {
    runRef.current += 1
    const run = runRef.current
    stopSpeaking()
    setChoirOn(false)
    setActiveId(gooby.id)
    await speak(gooby.chant, { pitch: gooby.pitch, voiceStyle: gooby.voiceStyle })
    if (runRef.current === run) setActiveId(null)
  }, [])

  const playChant = useCallback(async (): Promise<void> => {
    runRef.current += 1
    const run = runRef.current
    stopSpeaking()
    setChoirOn(false)
    setActiveId(CHANT_ID)
    await speak(masterChant, { pitch: 1.2, voiceStyle: 'excited' })
    if (runRef.current === run) setActiveId(null)
  }, [masterChant])

  const playChoir = useCallback(async (): Promise<void> => {
    runRef.current += 1
    const run = runRef.current
    stopSpeaking()
    setChoirOn(true)
    for (const gooby of goobies) {
      if (runRef.current !== run) return
      setActiveId(gooby.id)
      await speak(gooby.chant, { pitch: gooby.pitch, voiceStyle: gooby.voiceStyle })
    }
    if (runRef.current !== run) return
    if (chorusMode && masterChant) {
      setActiveId(CHANT_ID)
      await speak(masterChant, { pitch: 1.2, voiceStyle: 'excited' })
    }
    if (runRef.current === run) {
      setActiveId(null)
      setChoirOn(false)
    }
  }, [goobies, chorusMode, masterChant])

  const busy = activeId !== null

  return (
    <section className="mx-auto mt-12 max-w-6xl px-4" aria-label="Gooby soundboard">
      <div className="sticky top-3 z-20 mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-3 rounded-[2rem] border-4 border-ink bg-white/95 p-3 shadow-cartoon backdrop-blur">
        {choirOn ? (
          <button
            onClick={stopAll}
            className="rounded-full border-4 border-ink bg-red-500 px-5 py-3 font-display text-lg font-bold text-white shadow-cartoon-sm active:translate-y-0.5"
          >
            ⏹ Stop the choir
          </button>
        ) : (
          <button
            onClick={() => void playChoir()}
            disabled={!supported || goobies.length === 0}
            className="rounded-full border-4 border-ink bg-pink-500 px-5 py-3 font-display text-lg font-bold text-white shadow-cartoon-sm transition-transform hover:-translate-y-0.5 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            🎶 Play the whole choir
          </button>
        )}
        <button
          onClick={() => (activeId === CHANT_ID ? stopAll() : void playChant())}
          disabled={!supported || !masterChant}
          className={`rounded-full border-4 border-ink px-5 py-3 font-display text-lg font-bold shadow-cartoon-sm transition-transform hover:-translate-y-0.5 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 ${
            activeId === CHANT_ID ? 'animate-wiggle bg-yellow-300' : 'bg-sky-300'
          }`}
        >
          📣 {activeId === CHANT_ID ? 'Chanting…' : 'Master chant'}
        </button>
        {busy && !choirOn && activeId !== CHANT_ID && (
          <button
            onClick={stopAll}
            className="rounded-full border-4 border-ink bg-gray-100 px-4 py-3 font-display font-bold shadow-cartoon-sm"
          >
            ⏹ Stop
          </button>
        )}
      </div>

      {!supported && (
        <p className="mx-auto mt-6 max-w-xl rounded-2xl border-4 border-ink bg-orange-200 p-4 text-center font-bold">
          Your browser can’t speak yet 😢 Try Chrome, Edge, or Safari to hear the Goobies sing.
        </p>
      )}

      {goobies.length === 0 ? (
        <div className="mx-auto mt-12 max-w-md rounded-[2rem] border-4 border-dashed border-ink bg-white p-10 text-center">
          <div className="text-6xl">🐾</div>
          <p className="mt-4 font-display text-2xl font-bold">No Goobies yet!</p>
          <p className="mt-2 font-semibold text-ink/70">Publish some Goobies in Cosmic and they’ll join the choir.</p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {goobies.map((gooby) => (
            <GoobyCard
              key={gooby.id}
              gooby={gooby}
              isPlaying={activeId === gooby.id}
              disabled={!supported}
              onPlay={() => (activeId === gooby.id ? stopAll() : void playOne(gooby))}
            />
          ))}
        </div>
      )}
    </section>
  )
}