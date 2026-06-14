import { motion } from 'framer-motion'
import {
  FiCode,
  FiShoppingBag,
  FiPenTool,
  FiCamera,
  FiLayout,
} from 'react-icons/fi'
import { skillCategories } from '../../data/portfolio'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { fadeUp, staggerContainer } from '../../utils/animations'

const iconMap = {
  frontend: FiCode,
  wordpress: FiLayout,
  shopify: FiShoppingBag,
  design: FiPenTool,
  photo: FiCamera,
}

function ProgressBar({ level, inView }) {
  return (
    <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden mt-4">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-primary-dark to-primary"
        initial={{ width: 0 }}
        animate={inView ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-charcoal-light border-y border-white/[0.04]">
      <div className="container-custom">
        <SectionHeading
          label="Skills"
          title="Expertise across the digital stack"
          description="A versatile skill set spanning development, design, and optimization."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon]
            return (
              <motion.div key={cat.title} variants={fadeUp} custom={i}>
                <GlassCard className="p-7 h-full group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                      <Icon size={22} />
                    </div>
                    <span className="text-2xl font-display font-bold text-primary/60">
                      {cat.level}%
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    {cat.title}
                  </h3>
                  <ProgressBar level={cat.level} inView />
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-xs px-3 py-1 rounded-full bg-white/[0.04] text-muted border border-white/[0.06]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
