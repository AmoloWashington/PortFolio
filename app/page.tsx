'use client'

import { useEffect } from 'react'
import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { ProjectsExperience } from '@/components/projects-experience'
import { Writing } from '@/components/writing'
import { ContactFooter } from '@/components/contact-footer'
import { CursorFollower } from '@/components/cursor-follower'
import { BackToTop } from '@/components/back-to-top'

export default function Home() {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'g' || e.key === 'G') {
        window.open('https://github.com/AmoloWashington', '_blank')
      }
      if (e.key === 'm' || e.key === 'M') {
        window.open('https://medium.com/@amolowashington659', '_blank')
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  return (
    <main className="bg-[#F5F0E8] text-[#1A1A18] overflow-x-hidden">
      <CursorFollower />
      <Navigation />
      <Hero />
      <About />
      <ProjectsExperience />
      <Writing />
      <ContactFooter />
      <BackToTop />
    </main>
  )
}
