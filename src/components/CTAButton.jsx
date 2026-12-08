import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Magnetic from './Magnetic'

export default function CTAButton({ onClick, text = 'Chat With Us' }) {
  return (
    <Magnetic strength={25}>
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="group inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-[#0B0B0D] text-white shadow-[0_12px_30px_rgba(11,11,13,0.18)] hover:bg-[#1A1A1E] transition-all duration-300 interactive"
      >
        <span className="font-medium text-xs sm:text-sm tracking-tight text-white">
          {text}
        </span>
        <span className="w-8 h-8 rounded-full bg-white text-[#0B0B0D] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
          <ArrowRight className="w-4 h-4" />
        </span>
      </motion.button>
    </Magnetic>
  )
}
