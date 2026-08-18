import { motion } from 'framer-motion'
import Magnetic from './Magnetic'
import useTypewriter from './useTypewriter'

const ROLES = ['Software Developer', 'Mobile Developer', 'Flutter & React', 'Freelancer']

const ease = [0.22, 1, 0.36, 1]

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.9, delay, ease }}
      className={className}
    >
      {children}
    </motion.span>
  )
}

export default function Hero() {
  const typed = useTypewriter(ROLES)

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-6 font-mono text-sm tracking-widest text-secondary"
      >
        {'< hello_world />'}
      </motion.p>

      <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
        <Reveal delay={0.3}>Nicholas</Reveal>
        <br />
        <Reveal delay={0.45}>
          <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
            Pinheiro
          </span>
        </Reveal>
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease }}
        className="mt-6 flex items-center gap-2 font-mono text-lg text-gray-300 sm:text-xl"
      >
        <span className="text-tertiary">&gt;</span>
        <span>{typed}</span>
        <span className="cursor-blink inline-block h-5 w-2.5 bg-gradient-to-b from-primary to-tertiary" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease }}
        className="mt-8 max-w-xl text-base text-gray-400 sm:text-lg"
      >
        I craft beautiful, fast apps for mobile and web — turning bold ideas
        into living products.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1, ease }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <Magnetic>
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary via-secondary to-tertiary px-8 py-3 font-semibold text-white shadow-lg shadow-secondary/30 transition-shadow hover:shadow-xl hover:shadow-secondary/50"
          >
            See my work
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </Magnetic>
        <Magnetic>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3 font-semibold text-gray-200 backdrop-blur transition-colors hover:border-tertiary/50 hover:text-white"
          >
            Get in touch
          </a>
        </Magnetic>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-gray-500"
        >
          <span className="font-mono text-[11px] tracking-widest">SCROLL</span>
          <span className="block h-10 w-px bg-gradient-to-b from-tertiary to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  )
}