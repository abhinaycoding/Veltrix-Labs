import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { siteContent } from '../data/content'
import heroSilhouette from '../assets/hero-silhouette.png'
import heroVisor from '../assets/hero-visor.png'
import CTAButton from './CTAButton'
import ShopifyLogo from './ShopifyLogo'

export default function Hero({ onEnterClick }) {
  return (
    <section className="relative w-full h-[100svh] min-h-[600px] lg:min-h-[700px] lg:max-h-[960px] overflow-hidden bg-[#DFE1E5] text-[#111113] flex flex-col justify-between pt-16 sm:pt-20 lg:pt-24 pb-8 lg:pb-10 select-none">
      {/* Clean Studio Radial Lighting */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, #FFFFFF 0%, #ECEEF1 34%, #DFE1E5 68%, #D4D6DB 100%)',
        }}
      />

      {/* Subtle Studio Architectural Grid */}
      <div
        className="absolute inset-0 pointer-events-none z-[1] studio-grid opacity-60"
        style={{
          maskImage:
            'radial-gradient(ellipse 75% 65% at 50% 40%, black 15%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 40%, black 15%, transparent 80%)',
        }}
      />

      {/* Centerpiece Visual Stage: Displayed first on mobile, full height bottom-anchored on desktop */}
      <div className="relative flex-1 lg:flex-none lg:absolute lg:inset-0 flex items-end justify-center pointer-events-none z-10 overflow-hidden">
        {/* Giant Shiny Metallic Gold Brand Watermark */}
        <div
          className="absolute inset-x-0 top-[14%] sm:top-[18%] lg:top-auto lg:bottom-8 flex justify-center pointer-events-none z-0 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to bottom, black 38%, transparent 98%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 38%, transparent 98%)',
          }}
        >
          <motion.span
            animate={{ backgroundPosition: ['0% 50%', '200% 50%'] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            style={{
              backgroundImage:
                'linear-gradient(110deg, #9A6E1B 0%, #D4A438 22%, #FFF3BE 38%, #E5BA4E 52%, #9A6E1B 74%, #FFF3BE 88%, #D4A438 100%)',
              backgroundSize: '200% 100%',
            }}
            className="text-[14.5vw] lg:text-[14vw] font-extrabold tracking-[-0.045em] leading-[0.84] uppercase bg-clip-text text-transparent whitespace-nowrap opacity-85"
          >
            RAPUN BUILD
          </motion.span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex justify-center items-end h-full w-full"
        >
          {/* Tight wrapper around silhouette with isolated glowing visor overlay */}
          <div className="relative inline-flex items-end justify-center h-full max-h-[45svh] sm:max-h-[50svh] lg:max-h-[800px] lg:h-[78vh] xl:h-[84vh]">
            <img
              src={heroSilhouette}
              alt="Rapun Build Shopify and web agency centerpiece"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="relative z-10 h-full w-auto object-contain object-bottom"
            />

            <motion.img
              src={heroVisor}
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 z-20 h-full w-full object-contain object-bottom pointer-events-none"
              style={{
                filter:
                  'brightness(1.22) saturate(1.3) drop-shadow(0 0 18px rgba(255, 130, 26, 0.9))',
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-20 max-w-[1380px] mx-auto w-full px-5 sm:px-8 md:px-10 lg:flex-1 flex flex-col justify-end lg:justify-start pt-3 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center lg:items-start">
          {/* Left Headline + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-medium text-[#5A5B60] border-l border-[#111113]/50 pl-2.5 mb-3 lg:mb-5">
              <ShopifyLogo className="w-3.5 h-3.5 shrink-0" />
              <span>{siteContent.hero.eyebrow}</span>
            </div>

            <h1 className="text-[1.8rem] sm:text-4xl lg:text-[2.85rem] xl:text-[3.5rem] font-normal tracking-[-0.04em] leading-[1.06] text-[#111113] max-w-[310px] sm:max-w-[400px] xl:max-w-[420px] mb-5 lg:mb-8">
              {siteContent.hero.headline}
            </h1>

            <div className="flex items-center justify-center lg:justify-start gap-3">
              <Link to="/contact">
                <CTAButton text={siteContent.hero.ctaText} />
              </Link>
              <button
                onClick={onEnterClick}
                className="hidden sm:inline-flex px-6 py-3.5 rounded-full bg-[#CCCDD2]/80 hover:bg-[#BFC0C6] text-[#111113] text-xs sm:text-sm font-medium tracking-tight transition-colors duration-300"
              >
                {siteContent.hero.secondaryCtaText}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
