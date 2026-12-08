import { motion } from 'framer-motion'
import { Cloud, Workflow, Layers, Code2, TrendingUp } from 'lucide-react'
import { siteContent } from '../data/content'
import ShopifyLogo from './ShopifyLogo'

function ServiceMark({ iconKey }) {
  switch (iconKey) {
    case 'shopify':
      return <ShopifyLogo className="w-5 h-5 shrink-0" />
    case 'cloud':
      return <Cloud className="w-5 h-5 shrink-0 text-[#0EA5E9]" strokeWidth={1.85} />
    case 'automation':
      return <Workflow className="w-5 h-5 shrink-0 text-[#D07332]" strokeWidth={1.85} />
    case 'design':
      return <Layers className="w-5 h-5 shrink-0 text-[#8B5CF6]" strokeWidth={1.85} />
    case 'web':
      return <Code2 className="w-5 h-5 shrink-0 text-[#111113]" strokeWidth={1.85} />
    case 'cro':
      return <TrendingUp className="w-5 h-5 shrink-0 text-[#16A34A]" strokeWidth={1.85} />
    default:
      return null
  }
}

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
            Thoughtful design, cloud reliability, and Shopify engineering for teams that care about every detail.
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
                    <h3 className="flex items-center gap-2.5 text-xl sm:text-2xl font-normal tracking-[-0.025em] text-[#111113] mb-2.5 group-hover:text-[#C26324] transition-colors">
                      <ServiceMark iconKey={service.iconKey} />
                      <span>{service.title}</span>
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
