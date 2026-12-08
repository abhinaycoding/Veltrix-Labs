/* eslint-disable */
import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const [isHovering, setIsHovering] = useState(false)

  const springConfig = { damping: 28, stiffness: 420, mass: 0.5 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  const innerSpringConfig = { damping: 22, stiffness: 650, mass: 0.2 }
  const innerSpringX = useSpring(mouseX, innerSpringConfig)
  const innerSpringY = useSpring(mouseY, innerSpringConfig)

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const handleMouseOver = (e) => {
      if (
        e.target.tagName === 'A' ||
        e.target.tagName === 'BUTTON' ||
        e.target.closest('button') ||
        e.target.closest('a') ||
        e.target.classList.contains('interactive')
      ) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [mouseX, mouseY])

  return (
    <>
      <motion.div
        style={{
          x: innerSpringX,
          y: innerSpringY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
        className="fixed top-0 left-0 w-2 h-2 bg-[#C26324] rounded-full z-[9999] pointer-events-none"
      />

      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
        animate={{
          scale: isHovering ? 1.6 : 1,
          opacity: isHovering ? 0.8 : 0.35,
        }}
        transition={{ type: 'spring', ...springConfig }}
        className="fixed top-0 left-0 w-8 h-8 border border-[#111113]/50 mix-blend-difference rounded-full z-[9998] pointer-events-none"
      />
    </>
  )
}
