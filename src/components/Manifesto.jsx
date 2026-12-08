import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { siteContent } from '../data/content'

export default function Manifesto() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-35%'])

  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative w-full flex flex-col justify-center overflow-hidden bg-[#0B0B0D] text-white py-24 md:py-32 select-none"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 w-full mb-16 md:mb-24">
        <div className="inline-flex items-center gap-2 text-[11px] font-medium text-white/55 border-l border-[#D07332] pl-2.5 mb-6">
          <span>{siteContent.manifesto.title}</span>
        </div>
        <p className="text-2xl md:text-4xl font-normal leading-[1.24] tracking-[-0.025em] max-w-3xl text-white/90">
          {siteContent.manifesto.paragraph}
        </p>
      </div>

      <div className="relative w-full overflow-hidden flex whitespace-nowrap border-t border-b border-white/10 py-8 md:py-12">
        <motion.div style={{ x }} className="flex items-center space-x-10 md:space-x-20 px-6">
          {siteContent.manifesto.statements.map((statement, idx) => (
            <div key={idx} className="flex items-center space-x-10 md:space-x-20">
              <h2 className="text-4xl sm:text-6xl md:text-[96px] font-normal tracking-[-0.035em] text-white leading-none">
                {statement}
              </h2>
              {idx !== siteContent.manifesto.statements.length - 1 && (
                <span className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#D07332] flex-shrink-0" />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
