'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Target, Lightbulb, Users, Trophy } from 'lucide-react'

const stats = [
  { value: '12K+', label: 'Students Transformed', icon: <Users className="w-5 h-5" /> },
  { value: '98%', label: 'Career Success Rate', icon: <Trophy className="w-5 h-5" /> },
  { value: '6+', label: 'Years of Excellence', icon: <Target className="w-5 h-5" /> },
  { value: '50+', label: 'Industry Mentors', icon: <Lightbulb className="w-5 h-5" /> },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}

export default function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* BG decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 w-[400px] h-[400px] bg-violet-600/8 rounded-full blur-[80px]" />
        <div className="absolute left-0 bottom-0 w-[300px] h-[300px] bg-cyan-500/8 rounded-full blur-[60px]" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section tag */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-16"
        >
          <span className="px-4 py-1.5 rounded-full glass border border-violet-500/20 text-violet-400 text-xs font-semibold font-inter uppercase tracking-widest">
            Who We Are
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — visual */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            {/* Main card */}
            <div className="glass-card rounded-3xl p-8 border border-white/5 relative overflow-hidden">
              {/* Decorative grid */}
              <div className="absolute inset-0 grid-bg opacity-30" />

              {/* Vision/Mission cards stacked */}
              <div className="relative z-10 space-y-4">
                <div className="p-5 rounded-2xl bg-violet-500/10 border border-violet-500/20">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center">
                      <Target className="w-4 h-4 text-violet-400" />
                    </div>
                    <h3 className="font-sora font-bold text-white text-sm">Our Mission</h3>
                  </div>
                  <p className="text-white/60 text-sm font-inter leading-relaxed">
                    Democratize world-class tech education by making it immersive, accessible, and deeply aligned with real-world industry demands.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                      <Lightbulb className="w-4 h-4 text-cyan-400" />
                    </div>
                    <h3 className="font-sora font-bold text-white text-sm">Our Vision</h3>
                  </div>
                  <p className="text-white/60 text-sm font-inter leading-relaxed">
                    To be the most impactful learning platform where students don't just learn technology — they shape the future of it.
                  </p>
                </div>

                {/* Achievement badges */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {['ISO Certified', '100% Online', 'Industry-Backed', 'Globally Recognized'].map((tag, i) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-cyan-400 to-violet-400" />
                      <span className="text-white/70 text-xs font-inter">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative floating element */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -right-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500/30 to-cyan-500/30 border border-white/10 backdrop-blur-sm flex items-center justify-center"
            >
              <span className="text-3xl">🚀</span>
            </motion.div>
          </motion.div>

          {/* Right — text */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-sora text-white leading-tight mb-6">
              Crafting the{' '}
              <span className="gradient-text">Next Generation</span>
              {' '}of Tech Leaders
            </h2>

            <p className="text-white/60 font-inter text-lg leading-relaxed mb-6">
              NexusLearn was born from a simple belief: education should be as advanced as the technology it teaches. We blend cutting-edge curriculum design with immersive mentorship to create an unmatched learning environment.
            </p>

            <p className="text-white/50 font-inter leading-relaxed mb-10">
              Every program is crafted with industry experts, updated in real-time to match market demands, and designed to give students not just knowledge — but mastery.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="glass-card rounded-2xl p-5 border border-white/5 group hover:border-cyan-500/20 transition-all duration-300 card-hover"
                >
                  <div className="text-cyan-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold font-sora gradient-text">{stat.value}</div>
                  <div className="text-white/50 text-xs font-inter mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
