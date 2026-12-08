import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Globe, Github, Linkedin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteContent } from '../data/content'

function DottedGlobeBackdrop() {
  const dots = []
  const rows = 26
  const radius = 190
  const tilt = 0.35

  for (let r = 1; r < rows; r++) {
    const lat = (r / rows) * Math.PI - Math.PI / 2
    const ySphere = Math.sin(lat) * radius
    const ringR = Math.cos(lat) * radius
    const cols = Math.max(6, Math.round(Math.cos(lat) * 44))

    for (let c = 0; c < cols; c++) {
      const lon = (c / cols) * Math.PI - Math.PI / 2
      const x = 210 + Math.sin(lon) * ringR
      const z = Math.cos(lon) * ringR
      const y = 210 - (ySphere * Math.cos(tilt) - z * Math.sin(tilt))

      // Organic continent-like clusters across front hemisphere
      const cluster =
        Math.sin(lat * 3.1 + lon * 2.2) * 0.6 +
        Math.cos(lat * 5.2 - lon * 3.4) * 0.4 +
        Math.sin((lat + lon) * 4.0) * 0.3

      const isContinent = cluster > 0.08
      const isGridLine = r % 4 === 0 || c % 6 === 0

      if (isContinent || isGridLine) {
        const frontFactor = Math.max(0.15, Math.cos(lon))
        dots.push({
          x: x.toFixed(1),
          y: y.toFixed(1),
          r: isContinent ? 1.75 : 1.0,
          opacity: isContinent ? 0.14 + 0.14 * frontFactor : 0.07 * frontFactor,
        })
      }
    }
  }

  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      className="w-full h-full select-none pointer-events-none"
    >
      <circle
        cx="210"
        cy="210"
        r="192"
        stroke="#111113"
        strokeOpacity="0.07"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill="#111113"
          fillOpacity={d.opacity}
        />
      ))}
    </svg>
  )
}

export default function Vision() {
  const { vision } = siteContent
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const globeRotate = useTransform(scrollYProgress, [0, 1], [-12, 18])
  const globeY = useTransform(scrollYProgress, [0, 1], [-18, 24])

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full bg-white text-[#111113] pt-20 sm:pt-24 md:pt-28 pb-12 md:pb-16 overflow-hidden border-t border-black/[0.05]"
    >
      {/* Parallax Halftone Dotted Globe */}
      <motion.div
        style={{ rotate: globeRotate, y: globeY }}
        className="absolute -left-24 -top-4 w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] lg:w-[520px] lg:h-[520px] pointer-events-none select-none"
      >
        <DottedGlobeBackdrop />
      </motion.div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
        {/* Top Split: Badge + Global Studio Note on Left, Indented Editorial Statement on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 flex flex-col justify-between gap-10 lg:gap-0"
          >
            <div>
              <span className="inline-flex items-center text-[11px] font-medium text-[#5A5B60] border-l border-[#111113]/50 pl-2.5">
                {vision.title}
              </span>
            </div>

            <div className="flex items-center gap-3.5 max-w-[245px] pt-2">
              <div className="w-9 h-9 rounded-full border border-black/15 bg-white/90 flex items-center justify-center shrink-0 text-[#111113]">
                <Globe className="w-4 h-4 stroke-[1.5]" />
              </div>
              <p className="text-xs font-medium text-[#5A5B60] leading-snug">
                {vision.description}
              </p>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <h2
              className="text-2xl sm:text-3xl md:text-[2.45rem] font-normal tracking-[-0.03em] leading-[1.2] text-[#111113] sm:indent-20 md:indent-28 mb-12 md:mb-16"
              dangerouslySetInnerHTML={{ __html: vision.headline }}
            />

            {/* Animated Hairline Divider + Social / Action Row */}
            <div>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="h-[1px] w-full bg-black/[0.08] origin-left mb-6"
              />

              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <span className="text-[11px] font-medium text-[#7A7B80] block mb-3">
                    Explore our social
                  </span>
                  <div className="flex items-center gap-2.5">
                    <a
                      href="https://x.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="X"
                      className="w-9 h-9 rounded-full bg-copper-gradient text-white flex items-center justify-center text-xs font-semibold hover:scale-105 transition-transform"
                    >
                      𝕏
                    </a>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="w-9 h-9 rounded-full bg-[#F2F3F5] border border-black/[0.07] text-[#5A5B60] hover:text-[#111113] flex items-center justify-center hover:scale-105 transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="w-9 h-9 rounded-full bg-[#F2F3F5] border border-black/[0.07] text-[#5A5B60] hover:text-[#111113] flex items-center justify-center hover:scale-105 transition-all"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-black/15 text-xs font-medium text-[#111113] hover:bg-[#111113] hover:text-white transition-all duration-300 group"
                >
                  <span>About us</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Pill Editorial Banner ("We" | "Create" | "→" | "Future") */}
        <div className="mt-16 sm:mt-20 md:mt-24 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            whileHover={{ y: -3 }}
            className="h-24 sm:h-32 md:h-40 lg:h-44 rounded-full bg-[#F5F5F7] border border-black/[0.04] flex items-center justify-center transition-colors hover:border-black/10"
          >
            <span className="text-xl sm:text-2xl md:text-3xl lg:text-[2.2rem] font-medium tracking-tight text-[#111113]">
              We
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.06 }}
            whileHover={{ y: -3 }}
            className="h-24 sm:h-32 md:h-40 lg:h-44 rounded-full flex items-center justify-center"
            style={{
              background:
                'linear-gradient(135deg, #D97A34 0%, #A34D1A 60%, #7C3710 100%)',
            }}
          >
            <span className="text-xl sm:text-2xl md:text-3xl lg:text-[2.2rem] font-medium tracking-tight text-white">
              Create
            </span>
          </motion.div>

          <motion.a
            href="#products"
            aria-label="Explore our works"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
            whileHover={{ y: -3 }}
            className="h-24 sm:h-32 md:h-40 lg:h-44 rounded-full bg-[#0A0A0C] text-white flex items-center justify-center hover:bg-[#19191D] transition-colors duration-300 group"
          >
            <svg
              width="64"
              height="28"
              viewBox="0 0 64 28"
              fill="none"
              className="w-10 sm:w-12 md:w-14 transition-transform duration-300 group-hover:translate-x-2"
            >
              <path
                d="M4 14H58M58 14L46 3M58 14L46 25"
                stroke="white"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.18 }}
            whileHover={{ y: -3 }}
            className="h-24 sm:h-32 md:h-40 lg:h-44 rounded-full bg-[#E3E5E8] flex items-center justify-center group transition-colors hover:bg-[#DCDFE3]"
          >
            <span className="text-xl sm:text-2xl md:text-3xl lg:text-[2.2rem] font-medium tracking-tight text-[#B8BBC2] group-hover:text-[#111113] transition-colors duration-300">
              Future
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
