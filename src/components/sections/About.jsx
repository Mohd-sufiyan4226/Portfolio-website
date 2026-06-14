import { motion } from 'framer-motion'
import { profile, stats } from '../../data/portfolio'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import AnimatedCounter from '../ui/AnimatedCounter'
import { fadeUp, staggerContainer } from '../../utils/animations'
import { useInView } from '../../hooks/useInView'

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="container-custom relative">
        <SectionHeading
          label="About Me"
          title="Passionate about building digital excellence"
          description="Turning ideas into premium web experiences that drive real results."
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <motion.div
            ref={ref}
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="lg:col-span-3 space-y-6"
          >
            <GlassCard className="p-8 md:p-10">
              <motion.p variants={fadeUp} custom={0} className="text-muted leading-relaxed text-base md:text-lg">
                {profile.about}
              </motion.p>
              <motion.p variants={fadeUp} custom={1} className="mt-5 text-muted leading-relaxed text-base md:text-lg">
                {profile.careerGoal}
              </motion.p>
            </GlassCard>

            <motion.div variants={fadeUp} custom={2} className="grid sm:grid-cols-2 gap-4">
              {stats.map((stat) => (
                <GlassCard key={stat.label} className="p-6 text-center">
                  <p className="font-display text-3xl md:text-4xl font-bold text-gradient">
                    {inView && (
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    )}
                  </p>
                  <p className="mt-1 text-sm text-muted">{stat.label}</p>
                </GlassCard>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <GlassCard className="p-8 md:p-10 h-full">
              <h3 className="font-display text-xl font-bold text-white mb-6">
                Professional Journey
              </h3>
              <ul className="space-y-6">
                {[
                  'Started with HTML, CSS & WordPress customization',
                  'Expanded into React & modern frontend development',
                  'Built Shopify stores and e-commerce solutions',
                  'Added UI/UX design & photo editing to my toolkit',
                  'Now freelancing premium web experiences globally',
                ].map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 text-sm text-muted leading-relaxed"
                  >
                    <span className="shrink-0 w-2 h-2 rounded-full bg-primary mt-2" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
