'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'NaviSmart AI',
    description: 'AI-powered immigration platform automating visa applications and opportunity matching. Scaled from MVP to 2K+ users with LangGraph, LangChain, React frontend, and FastAPI backend. Implemented ElasticSearch monitoring and CI/CD pipelines.',
    tags: ['LangGraph', 'LangChain', 'React', 'FastAPI', 'PostgreSQL', 'AWS'],
    link: 'https://navismartai.com',
  },
  {
    title: 'HerVoice',
    description: 'Full-stack platform for femicide risk detection using NLP sentiment analysis. Built Django REST APIs, PyTorch pipelines, and geospatial React dashboard for real-time case tracking and analytics.',
    tags: ['Django', 'PyTorch', 'React', 'NLP', 'Hugging Face', 'Geospatial'],
    link: 'https://github.com/AmoloWashington',
  },
  {
    title: 'Joombaah Ideas',
    description: 'AI-driven entrepreneurship assistant generating 200+ regionalized business ideas daily. Built scalable Django API backend with Celery optimization, Vite frontend, and OpenAI integration.',
    tags: ['Django', 'OpenAI', 'Celery', 'Prometheus', 'Vite', 'TypeScript'],
    link: 'https://joombaah.co.ke',
  },
  {
    title: 'MCP Server & RNA Folding Predictor',
    description: 'Academic research tools converted to web platforms. RNA 3D structure prediction model for drug development and AI research automation platform.',
    tags: ['PyTorch', 'Python', 'Machine Learning', 'Scientific Computing'],
    link: 'https://github.com/AmoloWashington/MCP_SERVER',
  },
]

const experience = [
  {
    title: 'Product Developer & AI Engineer',
    company: 'NaviSmart AI',
    period: 'June 2025 - Present',
    description: 'Leading AI/ML integration with LangGraph and Langchain. Built end-to-end full-stack solution scaling to 1.9K+ users. Implemented ElasticSearch monitoring, GitHub Actions CI/CD, and disaster recovery systems.',
  },
  {
    title: 'Lead Developer & AI Engineer',
    company: 'Joombaah Ideas',
    period: 'Jun - Oct 2025',
    description: 'Built AI entrepreneurship assistant generating 200+ daily ideas. Engineered scalable Django backend with 25% latency optimization using Celery and Prometheus monitoring.',
  },
  {
    title: 'Fullstack Developer & ML Engineer',
    company: 'HerVoice',
    period: 'Jan 2024 - Present',
    description: 'Developed NLP pipelines for risk detection. Created Django APIs improving report generation by 40% and built real-time geospatial React dashboard for analytics.',
  },
  {
    title: 'Junior Fullstack Developer',
    company: 'Earthview Management Ltd',
    period: 'May - Nov 2024',
    description: 'Built internal tools reducing bottlenecks by 30%. Developed FastAPI REST services with MongoDB/MySQL integration and maintained system uptime standards.',
  },
]

export function ProjectsExperience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 },
    },
  }

  return (
    <section className="relative bg-[#F5F0E8] py-24 md:py-32">
      {/* Section Number */}
      <div className="absolute top-12 right-12 text-[#D4D4D4] font-display text-sm font-bold tracking-wider">
        03
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Projects Section */}
        <div className="mb-32 md:mb-40">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12 md:mb-20"
          >
            <p className="text-xs font-mono tracking-widest uppercase text-[#6B6B5E] mb-4">Selected Work</p>
            <div className="w-12 h-1 bg-[#C8A97E]"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8 md:gap-10"
          >
            {projects.map((project, idx) => (
              <motion.a
                key={idx}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                variants={cardVariants}
                whileHover={{ y: -8, borderLeftColor: '#C8A97E' }}
                className="group bg-white p-8 md:p-10 border-l-4 border-transparent hover:shadow-lg transition-all duration-300 cursor-pointer rounded"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold text-[#1A1A18] group-hover:text-[#C8A97E] transition-colors">
                      {project.title}
                    </h3>
                    <ExternalLink className="w-5 h-5 text-[#6B6B5E] group-hover:text-[#C8A97E] flex-shrink-0 transition-colors" />
                  </div>
                  <p className="font-body text-base text-[#6B6B5E] leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tags.map((tag, tidx) => (
                      <span
                        key={tidx}
                        className="text-xs font-mono bg-[#F5F0E8] text-[#6B6B5E] px-2.5 py-1.5 rounded border border-[#DDD8CC]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Experience Section */}
        <div id="experience">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12 md:mb-20"
          >
            <p className="text-xs font-mono tracking-widest uppercase text-[#6B6B5E] mb-4">Experience</p>
            <div className="w-12 h-1 bg-[#C8A97E]"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6 md:space-y-8"
          >
            {experience.map((job, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="bg-white p-8 md:p-10 border-b-2 border-[#DDD8CC] hover:border-[#C8A97E] transition-colors pb-8 md:pb-10"
              >
                <div className="grid md:grid-cols-3 gap-4 md:gap-8 mb-6">
                  <div className="md:col-span-1">
                    <p className="text-sm font-mono tracking-wide uppercase text-[#6B6B5E] mb-1">{job.period}</p>
                    <h3 className="font-display text-xl font-bold text-[#1A1A18]">{job.title}</h3>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm font-mono tracking-wide uppercase text-[#C8A97E] mb-3">@ {job.company}</p>
                    <p className="font-body text-base text-[#6B6B5E] leading-relaxed">
                      {job.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
