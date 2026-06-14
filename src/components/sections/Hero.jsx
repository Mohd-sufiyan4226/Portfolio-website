import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown, FiDownload } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { profile } from '../../data/portfolio'
import Button from '../ui/Button'
import { fadeUp, staggerContainer } from '../../utils/animations'

function RoleRotator() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % profile.roles.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="h-8 md:h-10 overflow-hidden">
      <motion.div
        key={index}
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -30, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-primary font-medium text-lg md:text-xl"
      >
        {profile.roles[index]}
      </motion.div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24"
    >
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #c69d5c 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center section-padding !pt-32 !pb-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.p variants={fadeUp} custom={0} className="text-primary text-sm font-semibold tracking-widest uppercase mb-4">
            {profile.location}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight"
          >
            Hi, I&apos;m{' '}
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-4 text-xl md:text-2xl text-white/80 font-display font-medium"
          >
            {profile.headline}
          </motion.p>

          <motion.div variants={fadeUp} custom={3} className="mt-3">
            <RoleRotator />
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={4}
            className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <Button href="#projects">View Projects</Button>
            <Button href="#contact" variant="secondary">
              Contact Me
            </Button>
            <Button href={profile.resumeUrl} variant="ghost" icon={FiDownload}>
              Download Resume
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={5}
            className="mt-10 flex items-center gap-4 justify-center lg:justify-start"
          >
            <span className="text-xs text-muted uppercase tracking-wider">Connect</span>
            <div className="flex gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted hover:text-primary hover:border-primary/40 transition-all"
              >
                <FaLinkedinIn size={16} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted hover:text-primary hover:border-primary/40 transition-all"
              >
                <FaGithub size={16} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Profile visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-4 rounded-full border border-dashed border-primary/20"
            />
            <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full glass overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-charcoal-card to-charcoal flex items-center justify-center">
                <span className="font-display text-7xl md:text-8xl font-bold text-gradient">
                  {profile.initials}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 glass rounded-2xl px-5 py-3"
            >
              <p className="text-xs text-muted">Available for work</p>
              <p className="text-sm font-semibold text-primary">Open to projects</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted hover:text-primary transition-colors hidden md:flex"
        aria-label="Scroll to about"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <FiArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  )
}
