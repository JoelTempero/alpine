import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { mainNav } from '../../data/navigation'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [location])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled || mobileOpen
          ? 'bg-cream/95 backdrop-blur-md shadow-[0_2px_40px_rgba(0,0,0,0.06)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 no-underline">
          <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
            <path d="M24 4L4 24L24 44L44 24L24 4Z" fill="#4a7c8a" opacity="0.3" />
            <path d="M24 8L8 24L24 40L40 24L24 8Z" fill="#1a2f23" />
            <path d="M24 16L16 24L24 32L32 24L24 16Z" fill="#4a7c8a" />
          </svg>
          <span className="font-[var(--font-display)] text-xl font-medium text-alpine tracking-tight">
            Alpine Presbytery
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {mainNav.map((item) =>
            item.children ? (
              <div
                key={item.path}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(item.path)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-text hover:text-river transition-colors bg-transparent border-none cursor-pointer">
                  {item.label}
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                </button>
                <div
                  className={`absolute top-full left-0 pt-2 transition-all duration-200 ${
                    openDropdown === item.path ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                  }`}
                >
                  <div className="bg-white rounded-xl shadow-[0_15px_50px_rgba(0,0,0,0.12)] py-2 min-w-[220px] border border-stone/10">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block px-5 py-2.5 text-sm text-text hover:text-river hover:bg-cream/60 transition-colors no-underline"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : item.label === 'Contact' ? (
              <Link
                key={item.path}
                to={item.path}
                className="ml-2 px-5 py-2.5 bg-alpine text-white rounded-full text-sm font-medium hover:bg-river-deep transition-colors no-underline hover:-translate-y-0.5 duration-300"
              >
                {item.label}
              </Link>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className="px-4 py-2 text-sm font-medium text-text hover:text-river transition-colors no-underline"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2 min-h-[44px] min-w-[44px] flex items-center justify-center bg-transparent border-none cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-cream border-t border-stone/10 max-h-[80vh] overflow-y-auto">
          <nav className="max-w-[1400px] mx-auto px-6 py-6">
            {mainNav.map((item) => (
              <div key={item.path} className="border-b border-stone/10 last:border-0">
                {item.children ? (
                  <div>
                    <button
                      className="w-full flex items-center justify-between py-3 text-base font-medium text-text bg-transparent border-none cursor-pointer"
                      onClick={() => setOpenDropdown(openDropdown === item.path ? null : item.path)}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${openDropdown === item.path ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {openDropdown === item.path && (
                      <div className="pb-3 pl-4">
                        {item.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="block py-2.5 text-sm text-text-light hover:text-river transition-colors no-underline"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className="block py-3 text-base font-medium text-text hover:text-river transition-colors no-underline"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
