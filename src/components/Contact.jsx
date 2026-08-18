import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import Magnetic from './Magnetic'

const ease = [0.22, 1, 0.36, 1]

const SOCIALS = [
  {
    label: 'GitHub',
    handle: '@nicholasvp',
    href: 'https://github.com/nicholasvp',
    hover: 'hover:border-secondary/50 hover:text-secondary hover:bg-secondary/10',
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
    hover: 'hover:border-tertiary/60 hover:text-tertiary hover:bg-tertiary/10',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
        <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    handle: '+44 07984 473419',
    href: 'https://wa.me/4407984473419',
    hover: 'hover:border-accent/60 hover:text-accent hover:bg-accent/10',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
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
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-tertiary via-secondary to-primary px-9 py-4 font-display text-lg font-semibold text-white shadow-lg shadow-secondary/30 transition-shadow hover:shadow-xl hover:shadow-primary/40"
          >
            <span className="animate-float">✉️</span> nicholasvpinheiro@gmail.com
          </a>
        </Magnetic>
      </motion.div>

      <div className="mt-16 grid gap-5 sm:grid-cols-3">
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