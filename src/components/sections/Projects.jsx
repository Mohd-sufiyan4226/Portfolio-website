import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { fallbackProjects, projectFilters } from '../../data/portfolio'
import { fetchProjects } from '../../lib/supabase'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { fadeUp } from '../../utils/animations'

const categoryGradients = {
  'E-commerce': 'from-blue-600/40 to-purple-600/40',
  WordPress: 'from-emerald-600/40 to-teal-600/40',
  Shopify: 'from-green-600/40 to-lime-600/40',
  Portfolio: 'from-primary/40 to-amber-600/40',
  'Landing Page': 'from-rose-600/40 to-orange-600/40',
}

function ProjectPreview({ project }) {
  const gradient =
    categoryGradients[project.category] || 'from-primary/40 to-charcoal-card'

  return (
    <div
      className={`relative h-52 md:h-56 bg-gradient-to-br ${gradient} overflow-hidden`}
    >
      {project.image_url ? (
        <img
          src={project.image_url}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3/4 space-y-3 p-6">
            <div className="h-3 w-1/3 rounded bg-white/20" />
            <div className="h-2 w-full rounded bg-white/10" />
            <div className="h-2 w-5/6 rounded bg-white/10" />
            <div className="grid grid-cols-3 gap-2 mt-6">
              <div className="h-16 rounded-lg bg-white/10" />
              <div className="h-16 rounded-lg bg-white/10" />
              <div className="h-16 rounded-lg bg-white/10" />
            </div>
          </div>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-card via-transparent to-transparent" />
      <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full glass text-primary">
        {project.category}
      </span>
    </div>
  )
}

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects)
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
      .then((data) => {
        if (data?.length) setProjects(data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="section-padding bg-charcoal-light border-y border-white/[0.04]">
      <div className="container-custom">
        <SectionHeading
          label="Projects"
          title="Selected work & case studies"
          description="A showcase of projects spanning e-commerce, WordPress, Shopify, and more."
          align="center"
        />

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {projectFilters.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? 'bg-primary text-charcoal'
                  : 'glass text-muted hover:text-white hover:border-primary/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && (
          <p className="text-center text-muted text-sm mb-8">Loading projects...</p>
        )}

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <GlassCard hover className="overflow-hidden group h-full flex flex-col !rounded-2xl">
                  <ProjectPreview project={project} />

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed flex-1 mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {(project.technologies || []).map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <a
                        href={project.live_url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-charcoal text-sm font-semibold hover:bg-primary-light transition-colors"
                      >
                        Live Demo
                        <FiExternalLink size={14} />
                      </a>
                      <a
                        href={project.github_url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="w-11 h-11 rounded-xl glass flex items-center justify-center text-muted hover:text-primary hover:border-primary/40 transition-all"
                      >
                        <FiGithub size={18} />
                      </a>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.p variants={fadeUp} className="text-center text-muted">
            No projects in this category yet.
          </motion.p>
        )}
      </div>
    </section>
  )
}
