import { useEffect, useRef, useState } from 'react'

export default function MusicControl() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const a = new Audio(`${import.meta.env.BASE_URL}assets/audio/birthday-song.mp3`)
    a.preload = 'none'
    a.loop = true
    a.volume = 0.55
    audioRef.current = a

    const onCanPlay = () => setReady(true)
    const onEnded = () => setPlaying(false)
    const onPause = () => setPlaying(false)
    const onPlay = () => setPlaying(true)
    a.addEventListener('canplay', onCanPlay)
    a.addEventListener('ended', onEnded)
    a.addEventListener('pause', onPause)
    a.addEventListener('play', onPlay)
    return () => {
      a.pause()
      a.removeEventListener('canplay', onCanPlay)
      a.removeEventListener('ended', onEnded)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('play', onPlay)
      audioRef.current = null
    }
  }, [])

  const toggle = async () => {
    const a = audioRef.current
    if (!a) return
    if (playing) {
      a.pause()
      setPlaying(false)
    } else {
      try {
        await a.play()
        setPlaying(true)
      } catch {
        // Autoplay restrictions or missing file; fail quietly.
        setPlaying(false)
      }
    }
  }

  return (
    <button
      type="button"
      className={`music-control ${playing ? 'is-playing' : ''}`}
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? 'Pause music' : 'Play birthday music'}
      title={playing ? 'Pause music' : 'Play music'}
    >
      <span className="music-control__icon" aria-hidden="true">
        {playing ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M8 6v12M16 6v12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V5l10-2v13" />
            <circle cx="7" cy="18" r="2" />
            <circle cx="17" cy="16" r="2" />
          </svg>
        )}
      </span>
      <span className="music-control__label">{playing ? 'Pause music' : 'Play music'}</span>
      <span className="music-control__eq" aria-hidden="true">
        <span /><span /><span /><span />
      </span>
      {!ready && <span className="sr-only">Music loads when you press play.</span>}
    </button>
  )
}
