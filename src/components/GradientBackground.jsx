import { useMemo } from 'react'
import { motion } from 'framer-motion'

const BLOB_COLORS = [
  'rgba(var(--color-primary-rgb), 0.5)',
  'rgba(var(--color-secondary-rgb), 0.5)',
  'rgba(var(--color-tertiary-rgb), 0.45)',
  'rgba(var(--color-accent-rgb), 0.35)',
]

function Particles({ count = 24 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * 8,
        color: BLOB_COLORS[i % BLOB_COLORS.length],
      })),
    [count],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            filter: 'blur(0.5px)',
          }}
          animate={{
            y: [0, -60, 0],
            opacity: [0.2, 0.9, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export default function GradientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-base">
      <div
        className="gradient-blob absolute -top-40 -left-40 h-[60vh] w-[60vh] rounded-full blur-[110px]"
        style={{ background: 'rgba(var(--color-primary-rgb), 0.35)' }}
      />
      <div
        className="gradient-blob-slow absolute top-1/3 -right-40 h-[55vh] w-[55vh] rounded-full blur-[110px]"
        style={{ background: 'rgba(var(--color-secondary-rgb), 0.35)' }}
      />
      <div
        className="gradient-blob absolute -bottom-40 left-1/4 h-[60vh] w-[60vh] rounded-full blur-[120px]"
        style={{ background: 'rgba(var(--color-tertiary-rgb), 0.22)' }}
      />
      <div
        className="gradient-blob-slow absolute top-2/3 left-2/3 h-[40vh] w-[40vh] rounded-full blur-[100px]"
        style={{ background: 'rgba(var(--color-accent-rgb), 0.18)' }}
      />
      <Particles />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.07) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />
    </div>
  )
}