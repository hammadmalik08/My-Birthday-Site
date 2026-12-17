import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'

export type ConfettiHandle = {
  burst: (x?: number, y?: number) => void
}

type Piece = {
  id: number
  x: number
  y: number
  tx: number
  ty: number
  rot: number
  rotEnd: number
  color: string
  size: number
  shape: 'rect' | 'circle'
  delay: number
  duration: number
}

const COLORS = ['#e6395b', '#f48fb1', '#f7b7cb', '#e8c99b', '#fff3ee', '#c42d4d', '#f3e2c2']

const Confetti = forwardRef<ConfettiHandle, { reduced?: boolean }>(function Confetti({ reduced }, ref) {
  const [pieces, setPieces] = useState<Piece[]>([])
  const idRef = useRef(0)
  const timerRef = useRef<number[]>([])

  const clearTimers = () => {
    timerRef.current.forEach((t) => window.clearTimeout(t))
    timerRef.current = []
  }

  useEffect(() => () => clearTimers(), [])

  const burst = useCallback((x = 50, y = 45) => {
    if (reduced) return
    const count = 42
    const next: Piece[] = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2
      const distance = 60 + Math.random() * 180
      return {
        id: ++idRef.current,
        x,
        y,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance + 120 + Math.random() * 80,
        rot: Math.random() * 360,
        rotEnd: Math.random() * 720 - 360,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 6 + Math.random() * 8,
        shape: Math.random() > 0.45 ? 'rect' : 'circle',
        delay: Math.random() * 0.12,
        duration: 1.4 + Math.random() * 0.9,
      }
    })
    setPieces((p) => [...p, ...next])
    const t = window.setTimeout(() => {
      setPieces((p) => p.filter((pp) => !next.includes(pp)))
    }, 2600)
    timerRef.current.push(t)
  }, [reduced])

  useImperativeHandle(ref, () => ({ burst }), [burst])

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`confetti-piece confetti-piece--${p.shape}`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.shape === 'rect' ? p.size : p.size * 0.8,
            height: p.shape === 'rect' ? p.size * 0.55 : p.size * 0.8,
            backgroundColor: p.color,
            // CSS custom props drive the keyframe
            ['--tx' as string]: `${p.tx}px`,
            ['--ty' as string]: `${p.ty}px`,
            ['--rot' as string]: `${p.rot}deg`,
            ['--rotEnd' as string]: `${p.rotEnd}deg`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  )
})

export default Confetti
