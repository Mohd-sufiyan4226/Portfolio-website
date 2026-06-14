import { motion } from 'framer-motion'
import { fadeUp } from '../../utils/animations'

export default function SectionHeading({ label, title, description, align = 'left' }) {
  const alignClass =
    align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`mb-16 max-w-2xl ${alignClass}`}
    >
      <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-4">
        {label}
      </span>
      <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-muted text-base md:text-lg leading-relaxed">{description}</p>
      )}
    </motion.div>
  )
}
