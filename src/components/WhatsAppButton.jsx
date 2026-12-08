import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const WHATSAPP_NUMBER = '919356987758'
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hi Rapun Build, I would like to discuss a Shopify / web project.'
)

export default function WhatsAppButton() {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 18 })
  const springY = useSpring(y, { stiffness: 260, damping: 18 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.22)
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.22)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      ref={ref}
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.92 }}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[95] group flex items-center select-none"
    >
      {/* Sleek Expanding Telemetry Pill on Hover */}
      <div className="hidden sm:flex items-center gap-2 mr-4 px-4 py-2 rounded-full bg-[#0B0B0D]/95 backdrop-blur-xl border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.28)] opacity-0 translate-x-3 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]" />
        </span>
        <span className="text-[11px] font-medium tracking-wide text-white whitespace-nowrap">
          WhatsApp Direct
        </span>
      </div>

      {/* Multi-Layered Futuristic SVG Orb */}
      <div className="relative w-[60px] h-[60px] flex items-center justify-center">
        {/* 1. Expanding Sonar SVG Pulse */}
        <motion.svg
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          className="absolute -inset-2.5 w-[80px] h-[80px] pointer-events-none"
          animate={{ scale: [0.85, 1.25], opacity: [0.55, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
        >
          <circle
            cx="40"
            cy="40"
            r="36"
            stroke="#25D366"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
        </motion.svg>

        {/* 2. Counter-Rotating Calibration Ring with Cardinal Ticks */}
        <svg
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          className="absolute -inset-2 w-[76px] h-[76px] animate-[spin_20s_linear_infinite_reverse] pointer-events-none opacity-65 group-hover:opacity-100 transition-opacity"
        >
          <circle
            cx="40"
            cy="40"
            r="37"
            stroke="rgba(17,17,19,0.28)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <line x1="40" y1="1" x2="40" y2="5" stroke="#D07332" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="75" x2="40" y2="79" stroke="#25D366" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="1" y1="40" x2="5" y2="40" stroke="#111113" strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="75" y1="40" x2="79" y2="40" stroke="#111113" strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        {/* 3. Clockwise Dual-Tone Precision Arc */}
        <svg
          viewBox="0 0 72 72"
          fill="none"
          aria-hidden="true"
          className="absolute -inset-1 w-[68px] h-[68px] animate-[spin_6s_linear_infinite] pointer-events-none"
        >
          <circle
            cx="36"
            cy="36"
            r="33.5"
            stroke="url(#wa-futuristic-1)"
            strokeWidth="2"
            strokeDasharray="44 166"
            strokeLinecap="round"
          />
          <circle
            cx="36"
            cy="36"
            r="33.5"
            stroke="url(#wa-futuristic-2)"
            strokeWidth="1.5"
            strokeDasharray="30 180"
            strokeDashoffset="105"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="wa-futuristic-1" x1="0" y1="0" x2="72" y2="72">
              <stop offset="0%" stopColor="#25D366" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="wa-futuristic-2" x1="72" y1="0" x2="0" y2="72">
              <stop offset="0%" stopColor="#D07332" />
              <stop offset="100%" stopColor="#D07332" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>

        {/* 4. Obsidian Glass Core */}
        <div className="relative w-14 h-14 rounded-full bg-[#0B0B0D] border border-white/20 shadow-[0_16px_38px_rgba(11,11,13,0.35)] flex items-center justify-center overflow-hidden group-hover:border-[#25D366]/70 transition-colors duration-300">
          {/* Top Metallic Sheen */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/40 pointer-events-none" />

          {/* Hover Radial Core Illumination */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 60%, rgba(37,211,102,0.28), transparent 70%)',
            }}
          />

          {/* Crisp WhatsApp Vector SVG */}
          <svg
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="relative z-10 w-6 h-6 text-white group-hover:text-[#25D366] group-hover:scale-110 transition-all duration-300"
          >
            <path
              d="M16.002 3.2C8.943 3.2 3.2 8.943 3.2 16.002c0 2.473.704 4.885 2.037 6.968L3.4 28.8l5.99-1.787a12.754 12.754 0 0 0 6.612 1.844h.005c7.058 0 12.793-5.743 12.793-12.855 0-3.428-1.335-6.65-3.757-9.072A12.724 12.724 0 0 0 16.002 3.2Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M12.35 10.75c-.27-.6-.554-.612-.81-.622-.21-.01-.45-.008-.69-.008-.24 0-.63.09-.96.45-.33.36-1.26 1.23-1.26 3s1.29 3.48 1.47 3.72c.18.24 2.49 3.99 6.15 5.43 3.04 1.2 3.66.96 4.32.9.66-.06 2.13-.87 2.43-1.71.3-.84.3-1.56.21-1.71-.09-.15-.33-.24-.69-.42-.36-.18-2.13-1.05-2.46-1.17-.33-.12-.57-.18-.81.18-.24.36-.93 1.17-1.14 1.41-.21.24-.42.27-.78.09-.36-.18-1.52-.56-2.9-1.79-1.07-.96-1.79-2.14-2-2.5-.21-.36-.022-.555.158-.735.162-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.79-1.95-1.11-2.66Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </motion.a>
  )
}
