import { motion } from 'framer-motion'
import {
  FiCode,
  FiShoppingBag,
  FiPenTool,
  FiCamera,
  FiLayout,
  FiArrowUpRight,
} from 'react-icons/fi'
import { services } from '../../data/portfolio'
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

export default function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          label="Services"
          title="What I can do for you"
          description="End-to-end digital services tailored to help your business grow online."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                custom={i}
                className={i === 4 ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <GlassCard className="p-8 h-full group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />

                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={24} />
                    </div>

                    <h3 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2">
                      {service.title}
                      <FiArrowUpRight
                        size={18}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-primary"
                      />
                    </h3>

                    <p className="text-muted text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-white/70"
                        >
                          <span className="w-1 h-1 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
