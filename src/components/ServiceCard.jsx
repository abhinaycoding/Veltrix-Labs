import React from 'react'
import { ArrowUpRight } from 'lucide-react'

const ServiceCard = ({ title, content, number }) => {
  return (
    <div className="group py-7 border-b border-black/10 flex items-start justify-between gap-6">
      <div className="flex items-baseline gap-6">
        <span className="text-xs font-medium tabular-nums text-[#8A8B90] group-hover:text-[#C26324] transition-colors">
          {number}
        </span>
        <div>
          <h3 className="text-lg font-medium tracking-tight text-[#111113] mb-1.5">
            {title}
          </h3>
          <p className="text-sm text-[#5A5B60] leading-relaxed">{content}</p>
        </div>
      </div>
      <ArrowUpRight className="w-4 h-4 text-[#9A9BA0] group-hover:text-[#111113] shrink-0" />
    </div>
  )
}

export default ServiceCard
