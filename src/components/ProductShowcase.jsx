import { MarqueeLogoScroller } from '@/components/ui/marquee-logo-scroller'
import functionalHealingsLogo from '@/assets/clients/functional-healings.png'
import youthForceLogo from '@/assets/clients/youth-force.png'
import iraWearLogo from '@/assets/clients/ira-wear.png'
import cr8StudiosLogo from '@/assets/clients/cr8-studios.png'

const partnerLogos = [
  {
    src: functionalHealingsLogo,
    alt: 'Functional Healings',
    gradient: { from: '#E0F2FE', via: '#BAE6FD', to: '#7DD3FC' },
  },
  {
    src: youthForceLogo,
    alt: 'Youth Force Security',
    gradient: { from: '#DBEAFE', via: '#DCFCE7', to: '#BBF7D0' },
  },
  {
    src: iraWearLogo,
    alt: 'IRA Wear',
    gradient: { from: '#8B5CF6', via: '#EC4899', to: '#F97316' },
  },
  {
    src: cr8StudiosLogo,
    alt: 'CR8 Studios',
    gradient: { from: '#E4FF7A', via: '#B9FF00', to: '#84CC16' },
  },
]

export default function ProductShowcase() {
  return (
    <section className="pt-12 md:pt-16 pb-20 md:pb-28 bg-white text-[#111113] relative z-10 w-full">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 w-full">
        <MarqueeLogoScroller
          title="Trusted by Businesses & Growing Brands"
          description="Partnering with Functional Healings, Youth Force Security, IRA, CR8 Studios, and many more."
          logos={partnerLogos}
          speed="normal"
        />
      </div>
    </section>
  )
}
