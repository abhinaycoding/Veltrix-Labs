import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Globe, Github, Instagram, Cloud, Workflow, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteContent } from '../data/content'
import ShopifyLogo from './ShopifyLogo'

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
                      href="https://www.instagram.com/rapun.build/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="w-9 h-9 rounded-full bg-copper-gradient text-white flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a
                      href="https://github.com/abhinaycoding"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="w-9 h-9 rounded-full bg-[#F2F3F5] border border-black/[0.07] text-[#5A5B60] hover:text-[#111113] flex items-center justify-center hover:scale-105 transition-all"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-black/15 text-xs font-medium text-[#111113] hover:bg-[#111113] hover:text-white transition-all duration-300 group"
                >
                  <span>Start a project</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean 4-Pillar Architectural Agency Strip */}
        <div className="mt-16 sm:mt-20 md:mt-24 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-black/10">
          {[
            {
              num: '01',
              title: 'Custom Shopify',
              desc: 'Tailored themes & Liquid builds',
              icon: <ShopifyLogo className="w-4 h-4 shrink-0" />,
            },
            {
              num: '02',
              title: 'Cloud Services',
              desc: 'Scalable hosting & fast delivery',
              icon: <Cloud className="w-4 h-4 shrink-0 text-[#0EA5E9]" strokeWidth={1.85} />,
            },
            {
              num: '03',
              title: 'Automation',
              desc: 'Smart workflows & store sync',
              icon: <Workflow className="w-4 h-4 shrink-0 text-[#D07332]" strokeWidth={1.85} />,
            },
            {
              num: '04',
              title: 'Full Ownership',
              desc: 'Clean handoff, zero lock-in',
              icon: <ShieldCheck className="w-4 h-4 shrink-0 text-[#16A34A]" strokeWidth={1.85} />,
            },
          ].map((pillar, idx) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={`py-6 sm:py-8 px-4 sm:px-6 first:pl-0 border-black/10 ${
                idx % 2 === 0 ? 'border-r lg:border-r' : 'lg:border-r'
              } ${idx === 3 ? 'lg:border-r-0' : ''} ${
                idx < 2 ? 'border-b lg:border-b-0' : ''
              } group`}
            >
              <span className="text-[11px] font-medium tabular-nums text-[#8A8B90] group-hover:text-[#C26324] transition-colors block mb-2">
                {pillar.num}
              </span>
              <div className="flex items-center gap-2 text-base sm:text-lg font-medium tracking-tight text-[#111113] mb-1">
                {pillar.icon}
                <span>{pillar.title}</span>
              </div>
              <div className="text-xs text-[#6A6B70] leading-relaxed">
                {pillar.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
