import { motion } from 'framer-motion'
import { experience } from '../../data/portfolio'
import SectionHeading from '../ui/SectionHeading'
import { fadeUp } from '../../utils/animations'

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          label="Experience"
          title="My professional journey"
          description="A timeline of growth across development, design, and freelance work."
        />

        <div className="relative max-w-3xl mx-auto">
          <div
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent md:-translate-x-px"
            aria-hidden="true"
          />

          {experience.map((item, i) => (
            <motion.div
              key={`${item.title}-${item.year}`}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              className={`relative flex flex-col md:flex-row gap-6 mb-12 last:mb-0 ${
                i % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="hidden md:block md:w-1/2" />

              <div
                className={`md:w-1/2 ${
                  i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'
                } pl-8 md:pl-0`}
              >
                <span className="inline-block text-xs font-semibold tracking-wider uppercase text-primary mb-2">
                  {item.type}
                </span>
                <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="text-sm text-primary/80 mt-1">
                  {item.company} · {item.year}
                </p>
                <p className="mt-3 text-muted text-sm leading-relaxed">{item.description}</p>
              </div>

              <div
                className="absolute left-0 md:left-1/2 w-3 h-3 rounded-full bg-primary border-4 border-charcoal md:-translate-x-1/2 top-1"
                aria-hidden="true"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
