'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const articles = [
  {
    title: 'The Web Just Got an Upgrade — And Most Developers Haven\'t Noticed Yet',
    subtitle: 'About the infrastructure layer reshaping how AI applications interact with the web',
    tags: ['AI Infrastructure', 'Web Dev'],
    link: 'https://medium.com/@amolowashington659/the-web-just-got-an-upgrade-and-most-developers-havent-noticed-yet-56b828ca8fdd',
    featured: true,
  },
  {
    title: 'Feedforward Neural Networks: Mathematical Foundations, Implementations & Recent Advancements',
    tags: ['Deep Learning', 'Neural Networks'],
    link: 'https://medium.com/@amolowashington659/feedforward-neural-networks-mathematical-foundations-implementations-and-recent-advancements-ced1bc183de2',
  },
  {
    title: 'Tiny Recursive Models: Rethinking AI with Small Neural Brains That Think in Loops',
    tags: ['AI Research', 'Opinion'],
    link: 'https://medium.com/@amolowashington659/tiny-recursive-models-rethinking-ai-with-small-neural-brains-that-think-in-loops-a1616d7f8096',
  },
  {
    title: 'The Evolution and Battle of Open vs. Closed AI Models',
    tags: ['AI Policy', 'Analysis'],
    link: 'https://medium.com/@amolowashington659/the-evolution-and-battle-of-open-vs-closed-ai-models-beyond-imagination-and-into-reality-56d27fefc19f',
  },
  {
    title: 'Huawei\'s CloudMatrix 384: China\'s Bold Play for AI Leadership',
    tags: ['Hardware', 'Geopolitics'],
    link: 'https://medium.com/@amolowashington659/huaweis-cloudmatrix-384-china-s-bold-play-for-ai-leadership-0d5e162a41b0',
  },
  {
    title: 'The AI Frontier: Grok 4\'s Breakthrough and the Anticipation of GPT-5',
    tags: ['LLMs', 'Industry'],
    link: 'https://medium.com/@amolowashington659/the-ai-frontier-grok-4s-breakthrough-and-the-anticipation-of-gpt-5-56c5e412d053',
  },
]

export function Writing() {
  const featuredArticle = articles[0]
  const otherArticles = articles.slice(1)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="writing" className="relative py-24 md:py-32 bg-[#F5F0E8]">
      {/* Section Number */}
      <div className="absolute top-12 right-12 text-[#D4D4D4] font-display text-sm font-bold tracking-wider">
        04
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold text-[#1A1A18] mb-4">
            Writing
          </h2>
          <p className="text-sm font-mono tracking-widest uppercase text-[#6B6B5E]">
            Thoughts on AI, Systems & the Future
          </p>
          <div className="w-12 h-1 bg-[#C8A97E] mt-6"></div>
        </motion.div>

        {/* Featured Article */}
        <motion.a
          href={featuredArticle.link}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ y: -8 }}
          className="block mb-16 md:mb-24 bg-white p-10 md:p-14 border-l-4 border-[#C8A97E] hover:shadow-lg transition-all duration-300 group"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {featuredArticle.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono bg-[#F5F0E8] text-[#6B6B5E] px-3 py-1.5 rounded border border-[#DDD8CC]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-[#1A1A18] group-hover:text-[#C8A97E] transition-colors leading-tight">
              {featuredArticle.title}
            </h3>
            {featuredArticle.subtitle && (
              <p className="text-lg text-[#6B6B5E] leading-relaxed">
                {featuredArticle.subtitle}
              </p>
            )}
            <div className="pt-4 flex items-center gap-2 text-[#C8A97E] font-body font-medium">
              Read on Medium
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </motion.a>

        {/* Other Articles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 md:gap-10 mb-16 md:mb-24"
        >
          {otherArticles.map((article, idx) => (
            <motion.a
              key={idx}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="block bg-white p-8 md:p-10 border-l-4 border-transparent hover:border-[#C8A97E] transition-all duration-300 group"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag, tidx) => (
                    <span
                      key={tidx}
                      className="text-xs font-mono bg-[#F5F0E8] text-[#6B6B5E] px-2.5 py-1 rounded border border-[#DDD8CC]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-display text-xl font-bold text-[#1A1A18] group-hover:text-[#C8A97E] group-hover:underline transition-all leading-snug">
                  {article.title}
                </h3>
                <div className="pt-2 flex items-center gap-1 text-[#C8A97E] font-body text-sm font-medium">
                  Read
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <a
            href="https://medium.com/@amolowashington659"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border border-[#C8A97E] text-[#C8A97E] font-body font-medium hover:bg-[#C8A97E] hover:text-white transition-all duration-300 rounded group"
          >
            View all on Medium
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
