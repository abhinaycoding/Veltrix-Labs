import { motion } from 'framer-motion'
import { siteContent } from '../data/content'

export default function Services() {
  const items = siteContent.services.items

  return (
    <section
      id="services"
      className="relative z-10 w-full bg-white text-[#111113] py-20 md:py-28 border-t border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 w-full">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <span className="inline-flex items-center text-[11px] font-medium text-[#5A5B60] border-l border-[#111113]/50 pl-2.5 mb-5">
              {siteContent.services.title}
            </span>
            <h2
              className="text-4xl sm:text-5xl font-normal text-[#111113] tracking-[-0.035em] leading-[1.08]"
              dangerouslySetInnerHTML={{ __html: siteContent.services.headline }}
            />
          </div>

          <p className="text-sm sm:text-base text-[#5A5B60] max-w-sm leading-relaxed">
            Thoughtful design and reliable engineering for teams that care about every detail.
          </p>
        </div>

        {/* Simple 2-Column Hairline Rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-black/10">
          {items.map((service, index) => {
            const isLeftCol = index % 2 === 0
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className={`group py-8 sm:py-10 border-b border-black/10 ${
                  isLeftCol ? 'md:border-r md:pr-12' : 'md:pl-12'
                }`}
              >
                <div className="flex items-baseline gap-5 sm:gap-7">
                  <span className="text-xs font-medium tabular-nums text-[#8A8B90] group-hover:text-[#C26324] transition-colors shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-normal tracking-[-0.025em] text-[#111113] mb-2.5 group-hover:text-[#C26324] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#5A5B60] leading-relaxed max-w-md">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
