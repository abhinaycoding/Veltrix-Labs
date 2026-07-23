import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import AnimatedHeading from './AnimatedHeading'
import CTAButton from './CTAButton'
import MaskedText from './MaskedText'
import { useRef, useEffect, useState } from 'react'
import { siteContent } from '../data/content'
import HeroIllustration from './HeroIllustration'
import { ArrowUpRight } from 'lucide-react'

export default function Hero({ onEnterClick }) {
  const ref = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth mouse spring for glowing light trail
  const springX = useSpring(mouseX, { damping: 30, stiffness: 100 })
  const springY = useSpring(mouseY, { damping: 30, stiffness: 100 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  // Floating background particles data
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 3,
  }))

  return (
    <section 
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative min-h-[85vh] flex flex-col items-center justify-start pb-12 pt-24 md:pt-32 select-none overflow-hidden bg-black"
    >
      {/* 1. Dynamic Interactive Glowing Light Trail (Mouse-following Ambient Glow) */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="absolute top-0 left-0 w-[500px] h-[500px] bg-radial from-[#ADFF2F]/15 via-[#00CED1]/5 to-transparent blur-[120px] rounded-full pointer-events-none z-0"
      />

      {/* 2. Floating Ambient Cinematic Particles */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: [0, 0.6, 0.2, 0.8, 0],
              y: [-20, -120],
              x: [0, (p.id % 2 === 0 ? 20 : -20)],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            className="absolute rounded-full bg-[#ADFF2F] shadow-[0_0_10px_#ADFF2F]"
          />
        ))}
      </div>

      {/* 3. Sweeping Cyber Laser Scanline Effect */}
      <motion.div
        initial={{ y: "-100%" }}
        animate={{ y: ["0%", "1000%"] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#ADFF2F]/40 to-transparent pointer-events-none z-0 shadow-[0_0_15px_#ADFF2F]"
      />

      {/* Background Static Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#ADFF2F]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-white/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Left Content */}
          <div className="flex flex-col items-start text-left relative">
            
            {/* Corner Decorative Tech Crosshairs */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.4, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -top-6 -left-6 w-4 h-4 border-l-2 border-t-2 border-[#ADFF2F] pointer-events-none"
            />

            <div className="relative z-20">
               <AnimatedHeading text={siteContent.hero.headline} align="left" />
            </div>

            <MaskedText delay={0.8}>
              <p className="font-serif italic text-white/70 text-2xl md:text-3xl tracking-wide mt-6 max-w-xl leading-snug relative z-20">
                {siteContent.hero.subheadline}
              </p>
            </MaskedText>

            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 1, delay: 1.2 }}
               className="mt-8 flex flex-col sm:flex-row items-center gap-6"
            >
              <CTAButton onClick={onEnterClick} text={siteContent.hero.ctaText} />
              <button 
                onClick={() => document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center gap-4 text-white/40 hover:text-white transition-all duration-300"
              >
                <span className="font-heading font-black tracking-[0.3em] uppercase text-[10px]">PHILOSOPHY</span>
                <ArrowUpRight className="w-4 h-4 text-[#ADFF2F] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </motion.div>
          </div>

          {/* Right Content - SVG Illustration representing productivity & architecture */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full aspect-square lg:aspect-auto lg:h-[500px] flex items-center justify-center pointer-events-none mt-10 lg:mt-16"
          >
            <HeroIllustration />
          </motion.div>
        </div>

      </div>
    </section>
  )
}
