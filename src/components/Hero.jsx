import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { siteContent } from '../data/content'
import heroSilhouette from '../assets/hero-silhouette.png'
import CTAButton from './CTAButton'
import BrandLogo from './BrandLogo'

const spotlightSlides = [
  { num: '01', title: 'Design to explore.' },
  { num: '02', title: 'Built to scale.' },
  { num: '03', title: 'Craft over volume.' },
]

export default function Hero({ onEnterClick }) {
  const [slideIdx, setSlideIdx] = useState(0)
  const currentSlide = spotlightSlides[slideIdx]

  const prevSlide = () =>
    setSlideIdx((i) => (i - 1 + spotlightSlides.length) % spotlightSlides.length)
  const nextSlide = () =>
    setSlideIdx((i) => (i + 1) % spotlightSlides.length)

  return (
    <section className="relative w-full h-[100svh] min-h-[600px] lg:min-h-[700px] lg:max-h-[960px] overflow-hidden bg-[#DFE1E5] text-[#111113] flex flex-col justify-between pt-16 sm:pt-20 lg:pt-24 pb-4 lg:pb-5 select-none">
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
        {/* Giant Faded Background Brand Watermark */}
        <div className="absolute inset-x-0 top-[14%] sm:top-[18%] lg:top-auto lg:bottom-8 flex justify-center pointer-events-none z-0 overflow-hidden">
          <span className="text-[14.5vw] lg:text-[14vw] font-extrabold tracking-[-0.045em] leading-[0.84] uppercase bg-gradient-to-b from-black/[0.06] via-black/[0.03] to-transparent lg:from-white/95 lg:via-white/55 lg:to-white/5 bg-clip-text text-transparent whitespace-nowrap">
            RAPUN BUILD
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex justify-center items-end h-full w-full"
        >
          <img
            src={heroSilhouette}
            alt="Rapun Build editorial silhouette"
            className="h-full max-h-[45svh] sm:max-h-[50svh] lg:max-h-[800px] lg:h-[78vh] xl:h-[84vh] w-auto object-contain object-bottom"
          />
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
            <div className="hidden lg:inline-flex items-center gap-2 text-[11px] font-medium text-[#5A5B60] border-l border-[#111113]/50 pl-2.5 mb-5">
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

          <div className="hidden lg:block lg:col-span-3" />

          {/* Desktop-only Frosted Highlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-4 flex-col items-end justify-start"
          >
            <div className="w-full max-w-[290px] rounded-[20px] bg-white/45 backdrop-blur-xl border border-white/70 p-2.5 flex items-stretch gap-3.5 shadow-[0_20px_45px_rgba(17,17,19,0.06)]">
              <div className="w-[84px] h-[84px] rounded-2xl bg-[#09090B] text-white flex items-center justify-center shrink-0">
                <BrandLogo className="w-9 h-9" />
              </div>

              <div className="flex flex-col justify-between flex-1 py-1 pr-1">
                <div>
                  <span className="text-[10px] font-semibold text-[#8A8B90] block mb-1">
                    {currentSlide.num}
                  </span>
                  <p className="text-base font-medium leading-[1.15] text-[#111113] tracking-tight">
                    {currentSlide.title}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-1.5 pt-2">
                  <button
                    onClick={prevSlide}
                    aria-label="Previous highlight"
                    className="w-6 h-6 rounded-full bg-black/[0.07] hover:bg-[#111113] hover:text-white flex items-center justify-center text-[#5A5B60] transition-colors"
                  >
                    <ArrowLeft className="w-3 h-3" />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next highlight"
                    className="w-6 h-6 rounded-full bg-black/[0.07] hover:bg-[#111113] hover:text-white flex items-center justify-center text-[#5A5B60] transition-colors"
                  >
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Floating Translucent Dark Bar */}
      <div className="relative lg:absolute lg:bottom-5 lg:inset-x-0 z-20 max-w-[1320px] mx-auto w-full px-5 sm:px-8 mt-3 lg:mt-0">
        <div
          className="w-full rounded-full px-5 sm:px-10 py-2.5 flex items-center justify-between text-[11px] font-medium text-white/90 border border-white/20 backdrop-blur-md"
          style={{
            background:
              'linear-gradient(90deg, rgba(165,167,172,0.55) 0%, rgba(16,16,19,0.72) 28%, rgba(16,16,19,0.72) 72%, rgba(165,167,172,0.55) 100%)',
          }}
        >
          <span className="flex items-center gap-2 text-[#111113] lg:text-white/90">
            <span className="w-1 h-1 rounded-full bg-current" />
            Est. 2024
          </span>
          <span className="hidden sm:flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-[#D07332]" />
            Global Studio
          </span>
          <button
            onClick={onEnterClick}
            className="flex items-center gap-2 text-[#111113] lg:text-white/90 hover:text-[#D07332] transition-colors cursor-pointer"
          >
            <span className="w-1 h-1 rounded-full bg-current" />
            Scroll Down
          </button>
        </div>
      </div>
    </section>
  )
}
