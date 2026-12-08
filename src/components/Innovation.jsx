import { motion } from 'framer-motion'
import { siteContent } from '../data/content'

const studioMetrics = [
  { value: '99.9%', label: 'Production Uptime' },
  { value: '<80ms', label: 'Edge Response' },
  { value: '100%', label: 'Code Ownership' },
]

export default function Innovation() {
  const { innovation } = siteContent

  return (
    <section className="py-24 md:py-32 px-6 md:px-10 relative z-10 w-full bg-white text-[#111113] border-t border-black/[0.06]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
        {/* Left Editorial Specs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2F3F5] border border-black/[0.06] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5A5B60] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#111113]" />
            {innovation.title}
          </span>

          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-normal text-[#111113] tracking-[-0.035em] leading-[1.06] mb-6"
            dangerouslySetInnerHTML={{ __html: innovation.headline }}
          />

          <p className="text-[#5A5B60] text-sm sm:text-base leading-relaxed mb-10 max-w-lg">
            {innovation.description}
          </p>

          <div className="border-t border-black/10">
            {innovation.features.map((item, i) => (
              <div
                key={i}
                className="py-5 border-b border-black/10 flex items-baseline gap-6 group"
              >
                <span className="text-xs font-medium tabular-nums text-[#8A8B90] group-hover:text-[#C26324] transition-colors">
                  0{i + 1}
                </span>
                <div>
                  <h4 className="text-sm font-semibold tracking-tight text-[#111113] mb-1">
                    {item.label.charAt(0) + item.label.slice(1).toLowerCase()}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6A6B70] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Architectural Obsidian Studio Frame (matching Hero motif) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-[2rem] bg-[#0B0B0D] text-white p-8 sm:p-12 aspect-square max-h-[520px] w-full flex flex-col justify-between overflow-hidden shadow-[0_24px_60px_rgba(11,11,13,0.14)]">
            {/* Concentric Orbital Studio Rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className="w-72 h-72 rounded-full blur-[80px] opacity-35"
                style={{
                  background:
                    'radial-gradient(circle, #D07332 0%, transparent 70%)',
                }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
                className="absolute w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] rounded-full border border-white/[0.08]"
              >
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#D07332]" />
              </motion.div>
              <div className="absolute w-[230px] h-[230px] sm:w-[270px] sm:h-[270px] rounded-full border border-dashed border-white/[0.1]" />
            </div>

            <div className="relative z-10 flex items-center justify-between text-[11px] font-medium text-white/50">
              <span>SYSTEM STANDARDS</span>
              <span className="text-[#D07332]">01 — 03</span>
            </div>

            <div className="relative z-10 my-auto text-center">
              <div className="text-xs uppercase tracking-[0.22em] text-white/45 mb-2">
                Architecture
              </div>
              <div className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-white">
                Built to outlast trends.
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {studioMetrics.map((m) => (
                <div key={m.label}>
                  <div className="text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {m.value}
                  </div>
                  <div className="text-[11px] text-white/50 mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
