'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function CursorFollower() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMoving, setIsMoving] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      setIsMoving(true)
    }

    const handleMouseLeave = () => {
      setIsMoving(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <>
      <motion.div
        className="fixed pointer-events-none w-8 h-8 border-2 border-accent rounded-full z-50"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          opacity: isMoving ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
        }}
      />
      <motion.div
        className="fixed pointer-events-none w-1 h-1 bg-accent rounded-full z-50"
        animate={{
          x: mousePosition.x - 2,
          y: mousePosition.y - 2,
          opacity: isMoving ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 800,
          damping: 35,
        }}
      />
    </>
  )
}
