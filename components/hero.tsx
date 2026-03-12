'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: 'easeOut' },
    },
  }

  const badgeVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut', delay: 0.1 },
    },
  }

  return (
    <section 
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden bg-[#F5F0E8]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' result='noise'/%3E%3C/filter%3E%3Crect width='100' height='100' fill='%23F5F0E8' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
      }}
    >
      {/* Section Number */}
      <div className="absolute top-12 right-12 text-[#D4D4D4] font-display text-sm font-bold tracking-wider">
        01
      </div>

      {/* Available Badge */}
      <motion.div
        variants={badgeVariants}
        initial="hidden"
        animate="visible"
        className="absolute top-32 left-6 md:left-12 z-10"
      >
        <div className="flex items-center gap-2 px-4 py-2 border border-[#DDD8CC] rounded-full bg-white/60 backdrop-blur">
          <div className="w-2 h-2 bg-[#C8A97E] rounded-full animate-pulse"></div>
          <span className="text-xs font-mono tracking-wider text-[#6B6B5E]">
            Available for work →
          </span>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-6xl px-6 md:px-12 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8 md:space-y-10"
        >
          {/* Main Heading */}
          <div className="space-y-3 md:space-y-4">
            <motion.div variants={wordVariants} className="flex flex-wrap gap-2 md:gap-4">
              <span className="font-display text-7xl md:text-8xl lg:text-9xl font-bold text-[#1A1A18] leading-none">
                A
              </span>
            </motion.div>
            
            <motion.div variants={wordVariants} className="flex flex-wrap gap-2 md:gap-4">
              <span className="font-display text-7xl md:text-8xl lg:text-9xl font-bold text-[#1A1A18] leading-none">
                Creative
              </span>
            </motion.div>

            <motion.div variants={wordVariants} className="flex flex-wrap gap-2 md:gap-4">
              <span className="font-display text-7xl md:text-8xl lg:text-9xl font-bold text-[#1A1A18] leading-none">
                Developer.
              </span>
            </motion.div>
          </div>

          {/* Subtitle */}
          <motion.div variants={wordVariants} className="max-w-2xl">
            <p className="font-body text-lg md:text-xl text-[#6B6B5E] leading-relaxed">
              Building intelligent systems with machine learning, data engineering, and full-stack development. Currently shipping AI products at NaviSmart.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            variants={wordVariants}
            className="flex flex-col sm:flex-row gap-4 pt-6"
          >
            <a
              href="#projects"
              className="group px-8 py-4 bg-[#C8A97E] text-[#1A1A18] font-body font-semibold rounded-lg hover:bg-[#E8B87A] transition-all duration-300 flex items-center justify-center gap-2"
            >
              View My Work
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-[#DDD8CC] text-[#1A1A18] font-body font-semibold rounded-lg hover:border-[#C8A97E] hover:bg-[#F5F0E8]/50 transition-all duration-300"
            >
              Let's Connect
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-mono tracking-wider text-[#6B6B5E] uppercase">Scroll to explore</span>
          <ArrowDown className="w-4 h-4 text-[#C8A97E]" />
        </div>
      </motion.div>
    </section>
  )
}
