import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import BrandLogo from './BrandLogo'
import { X, ArrowUpRight, Menu } from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/', sectionId: null, num: '01' },
  { name: 'About', path: '/#about', sectionId: 'about', num: '02' },
  { name: 'Works', path: '/#products', sectionId: 'products', num: '03' },
  { name: 'Services', path: '/#services', sectionId: 'services', num: '04' },
  { name: 'Contact', path: '/contact', sectionId: null, num: '05' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [theme, setTheme] = useState('light')
  const location = useLocation()
  const navigate = useNavigate()

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Handle hash scrolling when arriving on '/' from another route
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const targetId = location.hash.slice(1)
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 120)
      return () => clearTimeout(timer)
    }
  }, [location.pathname, location.hash])

  // Track scroll depth, active section, and light/dark section theme
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setIsScrolled(y > 24)

      if (location.pathname !== '/') return

      if (y < 200) {
        setActiveSection('home')
        return
      }

      const sectionIds = ['about', 'products', 'services']
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= window.innerHeight * 0.4) {
            setActiveSection(sectionIds[i])
            return
          }
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    const themedEls = document.querySelectorAll('[data-theme]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionTheme = entry.target.getAttribute('data-theme')
            if (sectionTheme) setTheme(sectionTheme)
          }
        })
      },
      {
        threshold: [0.1, 0.4],
        rootMargin: '-15% 0% -75% 0%',
      }
    )

    themedEls.forEach((el) => observer.observe(el))

    return () => {
      window.removeEventListener('scroll', handleScroll)
      themedEls.forEach((el) => observer.unobserve(el))
    }
  }, [location.pathname])

  const handleNavClick = (e, link) => {
    setIsOpen(false)

    if (link.path === '/') {
      if (location.pathname === '/') {
        e.preventDefault()
        window.history.replaceState(null, '', '/')
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setActiveSection('home')
      }
      return
    }

    if (link.sectionId) {
      e.preventDefault()
      if (location.pathname === '/') {
        const el = document.getElementById(link.sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          setActiveSection(link.sectionId)
        }
      } else {
        navigate(`/#${link.sectionId}`)
      }
    }
  }

  const todayFormatted = new Date()
    .toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    })
    .toUpperCase()

  const isDarkSection = theme === 'dark' && isScrolled

  const isLinkActive = (link) => {
    if (location.pathname === '/contact') return link.path === '/contact'
    if (link.path === '/') return location.pathname === '/' && activeSection === 'home'
    if (link.sectionId) return location.pathname === '/' && activeSection === link.sectionId
    return false
  }

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[100] px-4 sm:px-6 md:px-10 py-3 sm:py-4 flex justify-center pointer-events-none">
        <motion.div
          animate={{
            maxWidth: isScrolled ? '960px' : '1320px',
            borderRadius: isScrolled ? '9999px' : '20px',
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 32 }}
          className={`w-full pointer-events-auto flex items-center justify-between px-5 sm:px-7 py-3 transition-colors duration-300 border ${
            isScrolled
              ? isDarkSection
                ? 'bg-[#111113]/85 backdrop-blur-xl border-white/10 text-white shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
                : 'bg-white/90 backdrop-blur-xl border-black/[0.08] text-[#111113] shadow-[0_12px_36px_rgba(17,17,19,0.08)]'
              : 'bg-transparent border-transparent text-[#111113]'
          }`}
        >
          {/* Left: Brand */}
          <Link
            to="/"
            onClick={(e) => handleNavClick(e, navLinks[0])}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer group"
          >
            <span
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                isDarkSection
                  ? 'bg-white text-[#111113]'
                  : 'bg-[#111113] text-white'
              }`}
            >
              <BrandLogo className="w-4 h-4" />
            </span>
            <span className="text-base sm:text-lg font-bold tracking-tight">
              Rapun Build
            </span>
          </Link>

          {/* Center: Clean Editorial Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const active = isLinkActive(link)

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`relative text-[13px] font-medium transition-colors py-1 cursor-pointer ${
                    isDarkSection
                      ? active
                        ? 'text-white'
                        : 'text-white/60 hover:text-white'
                      : active
                      ? 'text-[#111113]'
                      : 'text-[#6A6B70] hover:text-[#111113]'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span
                      className={`absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-1.5 h-1.5 rounded-full border ${
                        isDarkSection
                          ? 'border-[#D07332] bg-[#D07332]'
                          : 'border-[#111113]'
                      }`}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right: Date Readout + Menu Pill */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden lg:flex flex-col text-right leading-tight">
              <span
                className={`text-[9px] font-semibold uppercase tracking-[0.16em] ${
                  isDarkSection ? 'text-white/40' : 'text-[#7A7B80]'
                }`}
              >
                Studio
              </span>
              <span
                className={`text-[10px] font-semibold tracking-[0.06em] ${
                  isDarkSection ? 'text-white/80' : 'text-[#111113]'
                }`}
              >
                TODAY • {todayFormatted}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className={`flex items-center gap-2 px-4 py-2 rounded-full border text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 cursor-pointer ${
                isDarkSection
                  ? 'border-white/20 bg-white/10 text-white hover:bg-white hover:text-[#111113]'
                  : 'border-black/15 bg-white/75 text-[#111113] hover:bg-[#111113] hover:text-white'
              }`}
            >
              <Menu className="w-3.5 h-3.5" />
              <span>Menu</span>
            </button>
          </div>
        </motion.div>
      </header>

      {/* Right-Side Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[190] bg-black/40 backdrop-blur-sm cursor-pointer"
            />

            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 35 }}
              className="fixed top-0 right-0 h-full w-full max-w-[360px] z-[200] bg-[#0B0B0D] text-white border-l border-white/10 flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-8 pt-10 pb-6 border-b border-white/10">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D07332] mb-1">
                    Navigation
                  </div>
                  <div className="text-white font-bold text-2xl tracking-tight">
                    Rapun Build
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-11 h-11 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 px-8 py-10 flex flex-col justify-start gap-2 overflow-y-auto">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ x: 24, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      delay: 0.05 + i * 0.05,
                      type: 'spring',
                      stiffness: 220,
                      damping: 22,
                    }}
                  >
                    <Link
                      to={link.path}
                      onClick={(e) => handleNavClick(e, link)}
                      className="group flex items-center justify-between py-5 border-b border-white/10 hover:border-[#D07332]/50 transition-all duration-300"
                    >
                      <div className="flex items-center gap-5">
                        <span className="text-[11px] text-[#D07332] font-semibold tabular-nums tracking-widest">
                          {link.num}
                        </span>
                        <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-white group-hover:translate-x-1.5 transition-transform duration-300">
                          {link.name}
                        </span>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-[#D07332] transition-colors duration-300" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="px-8 py-8 border-t border-white/10 space-y-2 bg-black/40">
                <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D07332]">
                  Studio Inquiries
                </div>
                <a
                  href="mailto:hello@rapunbuild.com"
                  className="text-white/75 hover:text-white transition-colors font-medium text-base block tracking-tight"
                >
                  hello@rapunbuild.com
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
