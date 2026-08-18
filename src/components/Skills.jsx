import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'

const ease = [0.22, 1, 0.36, 1]

const SKILLS = [
  { name: 'Flutter / Dart', level: 92, color: 'var(--color-primary)' },
  { name: 'React & React Native', level: 88, color: 'var(--color-secondary)' },
  { name: 'JavaScript / TypeScript', level: 86, color: 'var(--color-tertiary)' },
  { name: 'UI / Motion Design', level: 85, color: 'var(--color-accent)' },
  { name: 'Node.js & APIs', level: 80, color: 'var(--color-primary)' },
]

function SkillBar({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease }}
    >
      <div className="mb-1.5 flex items-center justify-between">
        <span className="font-mono text-sm text-gray-300">{skill.name}</span>
        <span className="font-mono text-sm font-semibold" style={{ color: skill.color }}>
          {skill.level}%
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.2, delay: index * 0.12, ease }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${skill.color}, var(--color-secondary))`,
            boxShadow: `0 0 12px ${skill.color}66`,
          }}
        />
      </div>
    </motion.div>
  )
}

const TOOLS = ['Flutter', 'Firebase', 'Git', 'Figma', 'Vercel', 'Postman']

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionTitle eyebrow="toolbox" title="Skills & Tools" />

      <div className="mt-14 grid gap-12 md:grid-cols-2">
        <div className="space-y-6">
          {SKILLS.map((s, i) => (
            <SkillBar key={s.name} skill={s} index={i} />
          ))}
        </div>

        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 text-gray-400"
          >
            Tools I reach for daily — each one a fixture in my workflow.
          </motion.p>
          <div className="flex flex-wrap gap-3">
            {TOOLS.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 16, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.06, ease }}
                whileHover={{ y: -4, scale: 1.08, rotate: -3 }}
                className="animate-float cursor-default rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-mono text-sm text-gray-200 transition-colors hover:border-tertiary/50 hover:text-white"
                style={{ animationDelay: `${i * 0.3}s` }}
              >
                {t}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}