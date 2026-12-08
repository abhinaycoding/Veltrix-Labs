import { motion } from 'framer-motion'
import { siteContent } from '../data/content'

export default function CoreAnswers() {
  return (
    <section className="relative z-10 w-full bg-white text-[#111113] py-20 md:py-24 px-6 md:px-10 border-t border-black/[0.06]">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center justify-between mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2F3F5] border border-black/[0.06] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5B60]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#111113]" />
            {siteContent.coreAnswers.title}
          </span>
          <span className="text-xs text-[#8A8B90] hidden sm:inline">01 — 03</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-black/10 divide-y md:divide-y-0 md:divide-x divide-black/10">
          {siteContent.coreAnswers.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between group"
            >
              <div>
                <div className="text-xs font-medium text-[#8A8B90] mb-6 tabular-nums">
                  0{index + 1}
                </div>
                <h3 className="text-xl md:text-2xl font-normal text-[#111113] tracking-[-0.025em] leading-snug mb-4">
                  {item.question}
                </h3>
              </div>

              <p
                className="text-[#6A6B70] text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: item.answer }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
