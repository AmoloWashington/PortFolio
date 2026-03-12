'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'

interface MagneticButtonProps {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  target?: string
  className?: string
  variant?: 'primary' | 'secondary' | 'outline'
}

export function MagneticButton({
  children,
  onClick,
  href,
  target,
  className = '',
  variant = 'primary',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useRef(0)
  const y = useRef(0)

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return

    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    x.current = (e.clientX - centerX) * 0.3
    y.current = (e.clientY - centerY) * 0.3

    if (ref.current) {
      ref.current.style.transform = `translate(${x.current}px, ${y.current}px)`
    }
  }

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate(0px, 0px)'
    }
  }

  const baseClasses =
    'px-6 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer'

  const variants = {
    primary:
      'bg-accent text-background hover:shadow-lg hover:shadow-accent/50',
    secondary:
      'bg-card text-foreground border border-border hover:border-accent hover:text-accent',
    outline:
      'border-2 border-accent text-accent hover:bg-accent hover:text-background',
  }

  const Element = href ? 'a' : 'button'

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block transition-transform duration-300 ease-out`}
    >
      <Element
        onClick={onClick}
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={`${baseClasses} ${variants[variant]} ${className} block text-center`}
      >
        {children}
      </Element>
    </div>
  )
}
