import React from 'react';
import { motion } from 'framer-motion';
import './ServiceCard.css';

const ServiceCard = ({ title, content, number }) => {
  return (
    <motion.div 
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="parent mx-auto group cursor-pointer"
    >
      <div className="card relative overflow-hidden rounded-3xl glass border border-white/10 group-hover:border-[#ADFF2F]/40 transition-colors duration-500">
        {/* Hover Radial Glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#ADFF2F]/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="content-box relative z-10 p-6 md:p-8">
          <span className="card-title text-xl md:text-2xl font-bold text-white group-hover:text-[#ADFF2F] transition-colors duration-300 block mb-3">
            {title}
          </span>
          <p className="card-content text-sm text-white/60 group-hover:text-white/80 transition-colors duration-300 leading-relaxed">
            {content}
          </p>
        </div>
        <div className="date-box relative z-10 p-4 border-t border-white/5 flex items-center justify-between text-xs text-white/40 group-hover:text-white transition-colors">
          <span className="month tracking-widest font-mono text-[10px] text-[#ADFF2F]">SERVICE</span>
          <span className="date font-black text-base text-white/80 group-hover:text-[#ADFF2F] transition-colors">#{number}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default ServiceCard;
