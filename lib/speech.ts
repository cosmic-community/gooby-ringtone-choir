// Pure helpers: safe to import on the server (no browser APIs at module load).

interface VoiceProfile {
  rate: number
  pitchShift: number
  volume: number
  preferVoice?: RegExp
}

export interface SpeakOptions {
  pitch: number
  voiceStyle: string
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  )
}

/** Normalizes pitch from 0–2, 0–10, or 0–100 scales into the Web Speech range (0.1–2). */
export function normalizePitch(raw: number): number {
  if (!Number.isFinite(raw) || raw <= 0) return 1
  let pitch = raw
  if (pitch > 2 && pitch <= 10) pitch = pitch / 5
  else if (pitch > 10) pitch = pitch / 50
  return clamp(pitch, 0.1, 2)
}

export function getVoiceProfile(style: string): VoiceProfile {
  const s = style.toLowerCase()
  const profile: VoiceProfile = { rate: 1, pitchShift: 0, volume: 1 }
  if (/deep|low|bass|grumpy|giant/.test(s)) {
    profile.rate = 0.85
    profile.pitchShift = -0.3
    profile.preferVoice = /male|daniel|fred|david|guy/i
  }
  if (/squeak|high|tiny|baby|chipmunk|cute/.test(s)) {
    profile.rate = 1.15
    profile.pitchShift = 0.4
    profile.preferVoice = /female|samantha|zira|karen|girl/i
  }
  if (/robot|monotone|computer/.test(s)) {
    profile.rate = 0.9
    profile.pitchShift = -0.2
    profile.preferVoice = /google|fred|zarvox|robot/i
  }
  if (/whisper|soft|quiet|sleepy/.test(s)) {
    profile.volume = 0.5
    profile.rate = 0.85
  }
  if (/fast|hyper|excited|loud|shout/.test(s)) profile.rate = Math.max(profile.rate, 1.3)
  if (/slow|lazy|drowsy/.test(s)) profile.rate = Math.min(profile.rate, 0.75)
  return profile
}

export function warmUpVoices(): void {
  if (!isSpeechSupported()) return
  window.speechSynthesis.getVoices()
}

function pickVoice(prefer?: RegExp): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices()
  if (voices.length === 0) return null
  const english = voices.filter((v) => v.lang.toLowerCase().startsWith('en'))
  const pool = english.length > 0 ? english : voices
  if (prefer) {
    const match = pool.find((v) => prefer.test(v.name))
    if (match) return match
  }
  return pool[0] ?? null
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return
  window.speechSynthesis.cancel()
}

/** Speaks text and resolves when finished, interrupted, or after a safety timeout. */
export function speak(text: string, opts: SpeakOptions): Promise<void> {
  return new Promise<void>((resolve) => {
    if (!isSpeechSupported() || !text.trim()) {
      resolve()
      return
    }
    let done = false
    const finish = (): void => {
      if (done) return
      done = true
      resolve()
    }
    const profile = getVoiceProfile(opts.voiceStyle)
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.pitch = clamp(opts.pitch + profile.pitchShift, 0, 2)
    utterance.rate = profile.rate
    utterance.volume = profile.volume
    const voice = pickVoice(profile.preferVoice)
    if (voice) utterance.voice = voice
    utterance.onend = finish
    utterance.onerror = finish
    window.speechSynthesis.speak(utterance)
    // Safety net: some browsers occasionally skip the end event
    setTimeout(finish, Math.max(5000, (text.length * 180) / profile.rate))
  })
}