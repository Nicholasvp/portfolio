import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import TiltCard from './TiltCard'

const ease = [0.22, 1, 0.36, 1]

const PROJECTS = [
  {
    title: 'FeedPlan',
    desc: 'Plan and organize your feed with a clean, focused app experience available on the App Store.',
    tags: ['iOS', 'Swift', 'App Store'],
    gradient: 'from-primary to-secondary',
    link: 'https://apps.apple.com/us/app/feedplan/id6791223469',
    emoji: '📊',
  },
  {
    title: 'Prior List',
    desc: 'A simple, satisfying way to prioritize your tasks and stay on top of what matters most.',
    tags: ['iOS', 'Swift', 'App Store'],
    gradient: 'from-secondary to-tertiary',
    link: 'https://apps.apple.com/us/app/prior-list/id6758585416',
    emoji: '📝',
  },
  {
    title: 'World Pin',
    desc: 'Pin, explore, and organize places around the world with an intuitive map experience.',
    tags: ['iOS', 'Swift', 'App Store'],
    gradient: 'from-tertiary to-accent',
    link: 'https://apps.apple.com/us/app/world-pin/id6770246863',
    emoji: '🕹️',
  },
]

function ProjectCard({ p, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: index % 2 === 0 ? -2 : 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.1, ease }}
    >
      <TiltCard>
        <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div
            className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${p.gradient} text-2xl shadow-lg`}
          >
            <span className="drop-shadow">{p.emoji}</span>
          </div>

          <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-tertiary group-hover:bg-clip-text">
            {p.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{p.desc}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-gray-300"
              >
                {t}
              </span>
            ))}
          </div>

          <a
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white"
            style={{ transform: 'translateZ(30px)' }}
          >
            <span className="rounded-full border border-white/15 px-5 py-2 transition-colors hover:border-tertiary/60 hover:text-tertiary">
              Open in App Store →
            </span>
          </a>
        </div>
      </TiltCard>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionTitle eyebrow="featured work" title="Projects & Apps" />
      <p className="mx-auto mt-4 max-w-xl text-center text-gray-400">
        A selection of things I've built. Hover them — they like the attention.
      </p>

      <div className="mt-14 grid gap-8 sm:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.title} p={p} index={i} />
        ))}
      </div>
    </section>
  )
}