import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'

const ease = [0.22, 1, 0.36, 1]

const FACTS = [
  { label: 'Freelance', detail: 'Independent, client-focused delivery across mobile and web projects.' },
  { label: 'Mobile-first', detail: 'From polished Flutter apps to React-powered experiences.' },
  { label: 'Ever-learning', detail: 'Always exploring new tools, patterns, and creative tech.' },
]

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionTitle eyebrow="about me" title="Who I am" />

      <div className="mt-14 grid items-start gap-10 md:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease }}
        >
          <p className="text-lg leading-relaxed text-gray-300">
            I'm <span className="font-semibold text-white">Nicholas Pinheiro</span>, a
            freelance software developer focused on{' '}
            <span className="font-semibold text-white">mobile</span> — building
            fast, expressive apps with Flutter and React that people love to use.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-400">
            When I'm not shipping apps, you'll find me exploring new design
            patterns, tinkering with side projects, and hunting for the perfect
            gradient-and-typeface combo.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {['Flutter', 'React', 'Dart', 'TypeScript', 'Node'].map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ scale: 1.1, rotate: -2 }}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs text-gray-300"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease }}
          className="space-y-4"
        >
          {FACTS.map((f, i) => (
            <motion.li
              key={f.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease }}
              whileHover={{ x: 8 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:border-secondary/40 hover:bg-white/[0.08]"
            >
              <h3 className="font-display text-lg font-semibold text-transparent bg-gradient-to-r from-primary to-tertiary bg-clip-text">
                {f.label}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-400">{f.detail}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}