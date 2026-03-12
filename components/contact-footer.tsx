'use client'

import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Twitter, MessageCircle } from 'lucide-react'
import { useState, useRef } from 'react'
import { ExternalLink } from './external-link'

export function ContactFooter() {
  const [isAvailable, setIsAvailable] = useState(true)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission would go here
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 3000)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <>
      {/* Contact Section with Split Layout */}
      <section id="contact" className="relative py-24 md:py-32 bg-white">
        {/* Section Number */}
        <div className="absolute top-12 right-12 text-[#D4D4D4] font-display text-sm font-bold tracking-wider">
          05
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid md:grid-cols-2 gap-12 md:gap-20 items-stretch"
          >
            {/* Left Side - CTA Text */}
            <motion.div variants={itemVariants} className="flex flex-col justify-center space-y-8">
              <div>
                <p className="text-xs font-mono tracking-widest uppercase text-[#6B6B5E] mb-4">Get In Touch</p>
                <div className="w-12 h-1 bg-[#C8A97E]"></div>
              </div>

              <div className="space-y-6">
                <h2 className="font-display text-5xl md:text-6xl font-bold text-[#1A1A18] leading-tight">
                  Let's build <br /> something.
                </h2>

                {/* Availability Status */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-3 pt-4"
                >
                  <button
                    onClick={() => setIsAvailable(!isAvailable)}
                    className="group relative"
                  >
                    <div className={`w-3 h-3 rounded-full ${isAvailable ? 'bg-[#22C55E]' : 'bg-[#6B6B5E]'} animate-pulse`}></div>
                  </button>
                  <p className="font-body text-sm text-[#6B6B5E]">
                    {isAvailable ? 'Available for freelance & full-time roles' : 'Currently unavailable'}
                  </p>
                </motion.div>

                <p className="font-body text-lg text-[#6B6B5E] leading-relaxed max-w-md">
                  Interested in collaborating or just want to chat about <code className="font-mono text-sm bg-[#F5F0E8] px-2 py-1 rounded">AI</code>, product development, or problem-solving? Let's connect.
                </p>
              </div>

              {/* Or Just Say Hi Section */}
              <div className="pt-6 border-t border-[#E8E8E0]">
                <p className="text-xs font-mono tracking-widest uppercase text-[#6B6B5E] mb-4">Or just say hi</p>
                <div className="flex flex-wrap items-center gap-4">
                  <ExternalLink href="mailto:amolowashington659@gmail.com">
                    <Mail size={18} />
                    Email
                  </ExternalLink>
                  <span className="text-[#D4D4D4]">·</span>
                  <ExternalLink href="https://github.com/AmoloWashington">
                    <Github size={18} />
                    GitHub
                  </ExternalLink>
                  <span className="text-[#D4D4D4]">·</span>
                  <ExternalLink href="https://www.linkedin.com/in/washington-amolo-558776240/">
                    <Linkedin size={18} />
                    LinkedIn
                  </ExternalLink>
                  <span className="text-[#D4D4D4]">·</span>
                  <ExternalLink href="https://medium.com/@amolowashington659">
                    <MessageCircle size={18} />
                    Medium
                  </ExternalLink>
                  <span className="text-[#D4D4D4]">·</span>
                  <ExternalLink href="https://twitter.com/DataNerdke">
                    <Twitter size={18} />
                    Twitter
                  </ExternalLink>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Contact Form */}
            <motion.div variants={itemVariants} className="bg-[#F9F7F2] p-8 md:p-12 rounded-lg border border-[#E8E8E0]">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-body text-[#1A1A18] mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-[#E8E8E0] rounded font-body text-[#1A1A18] placeholder-[#A8A8A0] focus:outline-none focus:border-[#C8A97E] focus:ring-1 focus:ring-[#C8A97E] transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-body text-[#1A1A18] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-[#E8E8E0] rounded font-body text-[#1A1A18] placeholder-[#A8A8A0] focus:outline-none focus:border-[#C8A97E] focus:ring-1 focus:ring-[#C8A97E] transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-body text-[#1A1A18] mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white border border-[#E8E8E0] rounded font-body text-[#1A1A18] placeholder-[#A8A8A0] focus:outline-none focus:border-[#C8A97E] focus:ring-1 focus:ring-[#C8A97E] transition-colors resize-none"
                    placeholder="Tell me about your project or just say hi..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 bg-[#C8A97E] text-white font-body font-semibold rounded hover:bg-[#B89968] transition-colors duration-200"
                >
                  {submitted ? 'Message sent!' : 'Send Message'}
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C2C24] text-[#F5F0E8] py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-3 gap-12 mb-12 md:mb-16"
          >
            {/* Brand */}
            <div className="space-y-3">
              <p className="font-display text-2xl font-bold text-[#F5F0E8]">WA</p>
              <p className="font-body text-sm text-[#E8B87A]">
                AI/ML Engineer · Product Developer
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <p className="text-xs font-mono tracking-widest uppercase text-[#DDD8CC] font-semibold">Navigation</p>
              <div className="space-y-3">
                <a href="#hero" className="block font-body text-sm text-[#F5F0E8] hover:text-[#C8A97E] transition-colors">
                  Home
                </a>
                <a href="#projects" className="block font-body text-sm text-[#F5F0E8] hover:text-[#C8A97E] transition-colors">
                  Work
                </a>
                <a href="#about" className="block font-body text-sm text-[#F5F0E8] hover:text-[#C8A97E] transition-colors">
                  About
                </a>
                <a href="#experience" className="block font-body text-sm text-[#F5F0E8] hover:text-[#C8A97E] transition-colors">
                  Experience
                </a>
              </div>
            </div>

            {/* Shortcuts Help */}
            <div className="space-y-4">
              <p className="text-xs font-mono tracking-widest uppercase text-[#DDD8CC] font-semibold">Shortcuts</p>
              <div className="space-y-2 font-body text-sm text-[#DDD8CC]">
                <p><kbd className="bg-[#3C3C34] px-2 py-1 rounded text-xs">G</kbd> → Go to GitHub</p>
                <p><kbd className="bg-[#3C3C34] px-2 py-1 rounded text-xs">M</kbd> → Go to Medium</p>
              </div>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="border-t border-[#C8A97E]/20 mb-8"></div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            <p className="font-body text-sm text-[#DDD8CC]">
              © {new Date().getFullYear()} Amolo Washington. All rights reserved.
            </p>
            <p className="font-body text-xs text-[#DDD8CC]">
              Designed & built with craft. Framer Motion, React, Tailwind.
            </p>
          </motion.div>
        </div>
      </footer>
    </>
  )
}
