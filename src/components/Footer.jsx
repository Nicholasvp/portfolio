import { motion } from 'framer-motion'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="border-t border-white/5 py-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="font-mono text-sm text-gray-500">
          © {year} Nicholas Pinheiro. Built with{' '}
          <span className="text-primary">♥</span> and lots of gradients.
        </p>
        <a
          href="#home"
          className="font-mono text-sm text-gray-500 transition-colors hover:text-tertiary"
        >
          back to top ↑
        </a>
      </div>
    </motion.footer>
  )
}