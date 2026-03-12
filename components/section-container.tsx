'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/use-scroll-reveal'

interface SectionContainerProps {
  children: ReactNode
  id?: string
  className?: string
  delay?: number
}

export function SectionContainer({
  children,
  id,
  className = '',
  delay = 0,
}: SectionContainerProps) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1, delay })

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`relative px-4 md:px-8 lg:px-16 py-24 ${className}`}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay: delay * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  )
}
