import { Link } from 'react-router-dom'
import { Facebook, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-alpine text-white pt-20 pb-10 px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 no-underline mb-5">
              <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
                <path d="M24 4L4 24L24 44L44 24L24 4Z" fill="#4a7c8a" opacity="0.3" />
                <path d="M24 8L8 24L24 40L40 24L24 8Z" fill="white" />
                <path d="M24 16L16 24L24 32L32 24L24 16Z" fill="#4a7c8a" />
              </svg>
              <span className="font-[var(--font-display)] text-lg font-medium text-white">
                Alpine Presbytery
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-[280px]">
              Part of the Presbyterian Church of Aotearoa New Zealand, nurturing communities across the upper South Island.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-[var(--font-display)] text-base font-medium mb-5">Quick Links</h5>
            <ul className="list-none space-y-3">
              {[
                { label: 'About Us', path: '/about-us' },
                { label: 'Key People', path: '/key-people' },
                { label: 'Key Dates', path: '/key-dates' },
                { label: 'Newsletters', path: '/newsletters' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/70 text-sm hover:text-accent transition-colors no-underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h5 className="font-[var(--font-display)] text-base font-medium mb-5">Resources</h5>
            <ul className="list-none space-y-3">
              {[
                { label: 'Video Reflections', path: '/video-reflections' },
                { label: 'Advent', path: '/advent' },
                { label: 'Matariki', path: '/matariki' },
                { label: 'Parishes & Ministries', path: '/parishes' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/70 text-sm hover:text-accent transition-colors no-underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Grants */}
          <div>
            <h5 className="font-[var(--font-display)] text-base font-medium mb-5">Grants</h5>
            <ul className="list-none space-y-3">
              {[
                { label: 'Have A Go Fund', path: '/have-a-go-fund' },
                { label: 'Alpine Mission Fund', path: '/alpine-mission-fund' },
                { label: 'Andrew Norton Scholarship', path: '/andrew-norton-scholarship' },
                { label: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/70 text-sm hover:text-accent transition-colors no-underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} Alpine Presbytery. All rights reserved.
          </p>
          <div className="flex gap-3">
            <a
              href="https://www.facebook.com/alpinepresbytery"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-river hover:-translate-y-1 transition-all duration-300 no-underline"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="mailto:office@alpinepresbytery.org"
              aria-label="Email"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-river hover:-translate-y-1 transition-all duration-300 no-underline"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
