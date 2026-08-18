import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export default function SectionTitle({ eyebrow, title, align = 'center' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease }}
      className={align === 'center' ? 'text-center' : 'text-left'}
    >
      <p className="mb-2 font-mono text-sm tracking-widest text-tertiary">
        {'// '}{eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
    </motion.div>
  )
}