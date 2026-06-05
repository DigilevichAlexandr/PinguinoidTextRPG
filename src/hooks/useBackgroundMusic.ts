import { useCallback, useEffect, useRef, useState } from 'react'
import { MUSIC_ENABLED_KEY } from '../constants/music'
import bgMusicUrl from '../music/Пингвиноид.mp3'

function loadMusicEnabled(): boolean {
  try {
    const saved = localStorage.getItem(MUSIC_ENABLED_KEY)
    if (saved === null) return true
    return saved === 'true'
  } catch {
    return true
  }
}

export function useBackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [enabled, setEnabled] = useState(loadMusicEnabled)
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    const audio = new Audio(bgMusicUrl)
    audio.loop = true
    audio.volume = 0.35
    audioRef.current = audio

    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || !enabled) return

    try {
      await audio.play()
      setBlocked(false)
    } catch {
      setBlocked(true)
    }
  }, [enabled])

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  useEffect(() => {
    if (enabled) {
      void play()
    } else {
      pause()
    }
  }, [enabled, play, pause])

  useEffect(() => {
    if (!blocked || !enabled) return

    const resume = () => {
      void play()
    }

    document.addEventListener('click', resume, { once: true })
    document.addEventListener('keydown', resume, { once: true })

    return () => {
      document.removeEventListener('click', resume)
      document.removeEventListener('keydown', resume)
    }
  }, [blocked, enabled, play])

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev
      try {
        localStorage.setItem(MUSIC_ENABLED_KEY, String(next))
      } catch {
        // LocalStorage недоступен
      }
      return next
    })
  }, [])

  return { enabled, toggle }
}
