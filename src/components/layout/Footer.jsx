import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { footerLinks, profile, socialLinks } from '../../data/portfolio'

const iconMap = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.06] bg-charcoal-light">
      <div className="container-custom section-padding !py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <a href="#home" className="font-display text-2xl font-bold text-white">
              {profile.name.split(' ')[0]}
              <span className="text-primary">.</span>
            </a>
            <p className="mt-4 text-muted text-sm leading-relaxed max-w-xs">
              Crafting modern digital experiences through code, design, and strategy.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
              Connect
            </h3>
            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon]
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted hover:text-primary hover:border-primary/40 transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p>&copy; {year} {profile.name}. All rights reserved.</p>
          <a href="#home" className="hover:text-primary transition-colors">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
