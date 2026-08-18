import { useRef, type ReactNode } from 'react'

interface Card360Props {
  children: ReactNode
  className?: string
  intensity?: number
}

export function Card360({
  children,
  className = '',
  intensity = 12,
}: Card360Props) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (clientX: number, clientY: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (clientX - rect.left) / rect.width
    const y = (clientY - rect.top) / rect.height
    const rotY = (x - 0.5) * intensity
    const rotX = (0.5 - y) * intensity
    el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`
  }

  const reset = () => {
    const el = ref.current
    if (!el) return
    el.style.transform =
      'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  }

  return (
    <div
      ref={ref}
      className={`card-360 ${className}`}
      onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
      onMouseLeave={reset}
      onTouchMove={(e) => {
        const t = e.touches[0]
        if (t) handleMove(t.clientX, t.clientY)
      }}
      onTouchEnd={reset}
    >
      <div className="card-360__shine" aria-hidden />
      {children}
    </div>
  )
}
