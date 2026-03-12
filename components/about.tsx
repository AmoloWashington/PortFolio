'use client'

import { motion } from 'framer-motion'

const skills = [
  { category: 'AI/ML & Data Science', items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'NLP', 'LangChain', 'LangGraph', 'Hugging Face'] },
  { category: 'Backend & Databases', items: ['FastAPI', 'Django', 'PostgreSQL', 'MySQL', 'MongoDB', 'Vector DBs', 'Celery'] },
  { category: 'Frontend & DevOps', items: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Docker', 'AWS', 'GCP', 'CI/CD'] },
]

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 },
    },
  }

  return (
    <section id="about" className="relative py-24 md:py-32 bg-white">
      {/* Section Number */}
      <div className="absolute top-12 right-12 text-[#D4D4D4] font-display text-sm font-bold tracking-wider">
        02
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-20"
        >
          <p className="text-xs font-mono tracking-widest uppercase text-[#6B6B5E] mb-4">About Me</p>
          <div className="w-12 h-1 bg-[#C8A97E]"></div>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start mb-16 md:mb-24">
          {/* Left: Pull Quote */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <blockquote className="font-display text-3xl md:text-4xl font-bold italic text-[#1A1A18] leading-tight">
              "Building intelligent systems that solve real-world problems."
            </blockquote>
            <div className="mt-6 p-6 border-l-4 border-[#C8A97E] bg-[#F5F0E8]">
              <p className="text-sm font-mono tracking-wide uppercase text-[#6B6B5E] mb-2">Current Role</p>
              <p className="text-lg font-body text-[#1A1A18]">Product Developer @ NaviSmart AI</p>
            </div>
          </motion.div>

          {/* Right: Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="font-body text-lg text-[#6B6B5E] leading-relaxed">
              I'm an AI/ML engineer and product developer focused on building intelligent systems that solve real-world problems. Currently at NaviSmart AI, automating global opportunities and immigration pathways using LangGraph, LangChain, and production-scale machine learning.
            </p>
            <p className="font-body text-lg text-[#6B6B5E] leading-relaxed">
              With experience spanning end-to-end ML pipelines, full-stack development, and scalable backend systems, I've shipped products to 2K+ users. My expertise ranges from NLP and sentiment analysis to real-time data automation, CI/CD infrastructure, and cloud-native deployments on AWS/GCP.
            </p>
            <p className="font-body text-lg text-[#6B6B5E] leading-relaxed">
              I'm passionate about data-driven engineering, open-source contributions, and mentoring junior developers. When not building, you'll find me writing about AI trends on Medium or exploring emerging technologies.
            </p>
          </motion.div>
        </div>

        {/* Quick Facts Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-6 md:gap-8 mb-24 md:mb-32"
        >
          <motion.div variants={itemVariants} className="space-y-3 p-6 bg-[#F5F0E8]">
            <p className="text-xs font-mono tracking-widest uppercase text-[#6B6B5E]">Location</p>
            <p className="font-body text-[#1A1A18]">Nairobi, Kenya / Delaware, USA</p>
          </motion.div>
          <motion.div variants={itemVariants} className="space-y-3 p-6 bg-[#F5F0E8]">
            <p className="text-xs font-mono tracking-widest uppercase text-[#6B6B5E]">Education</p>
            <p className="font-body text-[#1A1A18]">B.S. Information Technology (GPA 3.8)</p>
          </motion.div>
          <motion.div variants={itemVariants} className="space-y-3 p-6 bg-[#F5F0E8]">
            <p className="text-xs font-mono tracking-widest uppercase text-[#6B6B5E]">Experience</p>
            <p className="font-body text-[#1A1A18]">2+ Years AI/ML & Product Dev</p>
          </motion.div>
          <motion.div variants={itemVariants} className="space-y-3 p-6 bg-[#F5F0E8]">
            <p className="text-xs font-mono tracking-widest uppercase text-[#6B6B5E]">Passion</p>
            <p className="font-body text-[#1A1A18]">AI/ML, Data Eng, Full-Stack Systems</p>
          </motion.div>
        </motion.div>

        {/* Skills Section */}
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-xs font-mono tracking-widest uppercase text-[#6B6B5E] mb-4">Skills & Tools</p>
            <div className="w-12 h-1 bg-[#C8A97E]"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {skills.map((skillGroup, idx) => (
              <motion.div key={idx} variants={itemVariants} className="space-y-4">
                <h3 className="font-display text-xl font-bold text-[#1A1A18]">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, sidx) => (
                    <span
                      key={sidx}
                      className="px-3 py-1.5 bg-white border border-[#DDD8CC] text-xs font-mono text-[#6B6B5E] rounded hover:border-[#C8A97E] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
