import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import Magnetic from './Magnetic'

const ease = [0.22, 1, 0.36, 1]

const SOCIALS = [
  {
    label: 'GitHub',
    handle: '@nicholasvp',
    href: 'https://github.com/nicholasvp',
    hover: 'hover:border-violet/50 hover:text-violet-300 hover:bg-violet/10',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    handle: 'nicholasvpinheiro@gmail.com',
    href: 'mailto:nicholasvpinheiro@gmail.com',
    hover: 'hover:border-cyan/60 hover:text-cyan-300 hover:bg-cyan/10',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
        <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionTitle eyebrow="contact" title="Let's build together" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease }}
        className="mx-auto mt-6 max-w-xl text-center"
      >
        <p className="text-lg text-gray-400">
          Have an idea, a project, or just want to say hi? My inbox is always
          open.
        </p>
        <Magnetic strength={0.5}>
          <a
            href="mailto:nicholasvpinheiro@gmail.com"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-pink via-violet to-cyan px-9 py-4 font-display text-lg font-semibold text-white shadow-lg shadow-violet/30 transition-shadow hover:shadow-xl hover:shadow-cyan/40"
          >
            <span className="animate-float">✉️</span> nicholasvpinheiro@gmail.com
          </a>
        </Magnetic>
      </motion.div>

      <div className="mt-16 grid gap-5 sm:grid-cols-2">
        {SOCIALS.map((s, i) => (
          <motion.a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.1, ease }}
            whileHover={{ y: -6 }}
            className={`group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-colors ${s.hover}`}
          >
            <div className="flex items-center gap-3">
              <motion.span
                whileHover={{ rotate: [0, -12, 12, 0] }}
                transition={{ duration: 0.5 }}
                className="text-gray-300 transition-colors group-hover:text-white"
              >
                {s.icon}
              </motion.span>
              <div>
                <p className="font-display text-sm font-semibold text-white">{s.label}</p>
                <p className="font-mono text-xs text-gray-400">{s.handle}</p>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}