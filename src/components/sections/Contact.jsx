import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSend, FiMail, FiLoader } from 'react-icons/fi'
import { profile } from '../../data/portfolio'
import { submitContactMessage, subscribeNewsletter } from '../../lib/supabase'
import { validateContactForm, validateNewsletter } from '../../utils/validation'
import { useToast } from '../../hooks/useToast'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { fadeUp } from '../../utils/animations'

const initialForm = { name: '', email: '', subject: '', message: '', honeypot: '' }

export default function Contact() {
  const { addToast } = useToast()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterLoading, setNewsletterLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = validateContactForm(form)
    if (!result.success) {
      setErrors(result.errors)
      return
    }

    setLoading(true)
    try {
      await submitContactMessage(form)
      addToast('Message sent successfully! I\'ll get back to you soon.', 'success')
      setForm(initialForm)
      setErrors({})
    } catch {
      addToast('Failed to send message. Please try again or email directly.', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleNewsletter = async (e) => {
    e.preventDefault()
    const result = validateNewsletter(newsletterEmail, '')
    if (!result.success) {
      addToast(result.error, 'error')
      return
    }

    setNewsletterLoading(true)
    try {
      await subscribeNewsletter(newsletterEmail)
      addToast('Successfully subscribed to the newsletter!', 'success')
      setNewsletterEmail('')
    } catch (err) {
      addToast(err.message || 'Subscription failed. Please try again.', 'error')
    } finally {
      setNewsletterLoading(false)
    }
  }

  const inputClass = (field) =>
    `w-full px-4 py-3.5 rounded-xl glass text-white placeholder:text-muted/60 text-sm transition-all duration-300 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 ${
      errors[field] ? 'border-red-500/50' : ''
    }`

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full" />
      </div>

      <div className="container-custom relative">
        <SectionHeading
          label="Contact"
          title="Let's build something great"
          description="Have a project in mind? Fill out the form or reach out directly."
          align="center"
        />

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <GlassCard className="p-8 h-full">
              <h3 className="font-display text-xl font-bold text-white mb-4">
                Get in touch
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-6">
                I typically respond within 24 hours. For urgent inquiries, email me directly.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                <FiMail size={16} />
                {profile.email}
              </a>

              <div className="mt-10 pt-8 border-t border-white/[0.06]">
                <h4 className="text-white font-semibold text-sm mb-3">Newsletter</h4>
                <p className="text-muted text-xs mb-4">
                  Get updates on new projects and web development tips.
                </p>
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="your@email.com"
                    className={inputClass()}
                    aria-label="Newsletter email"
                  />
                  <button
                    type="submit"
                    disabled={newsletterLoading}
                    className="shrink-0 w-11 h-11 rounded-xl bg-primary text-charcoal flex items-center justify-center hover:bg-primary-light transition-colors disabled:opacity-60"
                    aria-label="Subscribe"
                  >
                    {newsletterLoading ? (
                      <FiLoader className="animate-spin" size={18} />
                    ) : (
                      <FiSend size={18} />
                    )}
                  </button>
                </form>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <GlassCard className="p-8 md:p-10">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="absolute opacity-0 pointer-events-none h-0 overflow-hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="honeypot"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm text-muted mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={inputClass('name')}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-muted mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={inputClass('email')}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm text-muted mb-2">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry"
                    className={inputClass('subject')}
                    aria-invalid={!!errors.subject}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-muted mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className={`${inputClass('message')} resize-none`}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm bg-primary text-charcoal hover:bg-primary-light shadow-lg shadow-primary/20 transition-all duration-300 w-full sm:w-auto disabled:opacity-60 disabled:pointer-events-none"
                >
                  {loading ? (
                    <FiLoader className="animate-spin" size={18} />
                  ) : (
                    <FiSend size={18} />
                  )}
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
