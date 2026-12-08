import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { siteContent } from '../data/content'

const Testimonials = () => {
  const { testimonials } = siteContent
  const items = testimonials.items || []
  const [index, setIndex] = useState(0)

  if (items.length === 0) return null
  const current = items[index]

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length)
  const next = () => setIndex((i) => (i + 1) % items.length)

  return (
    <section className="relative bg-white text-[#111113] py-24 md:py-32 px-6 md:px-10 border-t border-black/[0.06]">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Label & Controls */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2F3F5] border border-black/[0.06] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5B60] mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#111113]" />
                {testimonials.title}
              </span>
              <h2
                className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] leading-[1.12] text-[#111113]"
                dangerouslySetInnerHTML={{ __html: testimonials.headline }}
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                aria-label="Previous partner outcome"
                className="w-10 h-10 rounded-full bg-[#F2F3F5] hover:bg-[#0B0B0D] text-[#111113] hover:text-white flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                aria-label="Next partner outcome"
                className="w-10 h-10 rounded-full bg-[#F2F3F5] hover:bg-[#0B0B0D] text-[#111113] hover:text-white flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-medium tabular-nums text-[#8A8B90] ml-2">
                {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Right Pure Editorial Quote (no card box) */}
          <div className="lg:col-span-8 border-t lg:border-t-0 lg:border-l border-black/10 pt-8 lg:pt-0 lg:pl-14">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col justify-between gap-10"
              >
                <blockquote className="text-2xl sm:text-3xl md:text-[2.15rem] font-normal tracking-[-0.025em] leading-[1.28] text-[#111113]">
                  &ldquo;{current.content}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-10 h-10 rounded-full object-cover grayscale"
                  />
                  <div>
                    <div className="text-sm font-medium text-[#111113]">
                      {current.name}
                    </div>
                    <div className="text-xs text-[#7A7B80]">{current.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
