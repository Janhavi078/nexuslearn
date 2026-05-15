'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, Brain, Smartphone, Bot, Terminal, Briefcase, ArrowUpRight } from 'lucide-react'

const programs = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: 'Web Development',
    description: 'Master full-stack development with React, Next.js, Node.js, and modern web technologies used by top companies.',
    tags: ['React', 'Next.js', 'Node.js'],
    color: 'cyan',
    gradient: 'from-cyan-500/20 to-blue-500/10',
    border: 'border-cyan-500/20',
    iconBg: 'bg-cyan-500/15 text-cyan-400',
    duration: '6 Months',
  },
  {
    icon: <Brain className="w-6 h-6" />,
    title: 'AI & Machine Learning',
    description: 'Dive into neural networks, deep learning, NLP, and build real AI products that solve meaningful problems.',
    tags: ['Python', 'TensorFlow', 'LLMs'],
    color: 'violet',
    gradient: 'from-violet-500/20 to-purple-500/10',
    border: 'border-violet-500/20',
    iconBg: 'bg-violet-500/15 text-violet-400',
    duration: '8 Months',
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: 'App Development',
    description: 'Build stunning cross-platform mobile apps using React Native and Flutter — from MVP to App Store launch.',
    tags: ['React Native', 'Flutter', 'Firebase'],
    color: 'blue',
    gradient: 'from-blue-500/20 to-indigo-500/10',
    border: 'border-blue-500/20',
    iconBg: 'bg-blue-500/15 text-blue-400',
    duration: '5 Months',
  },
  {
    icon: <Bot className="w-6 h-6" />,
    title: 'Robotics & IoT',
    description: 'Explore the physical world of technology with embedded systems, Arduino, Raspberry Pi, and robotics engineering.',
    tags: ['Arduino', 'Raspberry Pi', 'IoT'],
    color: 'cyan',
    gradient: 'from-teal-500/20 to-cyan-500/10',
    border: 'border-teal-500/20',
    iconBg: 'bg-teal-500/15 text-teal-400',
    duration: '4 Months',
  },
  {
    icon: <Terminal className="w-6 h-6" />,
    title: 'Coding for Kids',
    description: 'Fun, project-based coding for young minds aged 8–16. Scratch, Python basics, and game development made exciting.',
    tags: ['Scratch', 'Python', 'Game Dev'],
    color: 'yellow',
    gradient: 'from-yellow-500/10 to-orange-500/10',
    border: 'border-yellow-500/20',
    iconBg: 'bg-yellow-500/15 text-yellow-400',
    duration: '3 Months',
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: 'Career Mentorship',
    description: 'Resume building, mock interviews, DSA prep, LinkedIn optimization, and personalized job placement support.',
    tags: ['DSA', 'Interview Prep', 'Placement'],
    color: 'violet',
    gradient: 'from-pink-500/10 to-violet-500/10',
    border: 'border-pink-500/20',
    iconBg: 'bg-pink-500/15 text-pink-400',
    duration: 'Ongoing',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function ProgramsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="programs" className="relative py-24 md:py-32 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/5 rounded-full blur-[100px]" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-violet-500/20 mb-5"
          >
            <span className="text-violet-400 text-xs font-semibold font-inter uppercase tracking-widest">Our Programs</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-sora text-white mb-4"
          >
            Programs Built for{' '}
            <span className="gradient-text">Impact</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 font-inter max-w-xl mx-auto"
          >
            Industry-aligned curriculum, mentored by top engineers and creators from leading tech companies.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map((program, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="group relative"
            >
              <div
                className={`relative h-full glass-card rounded-2xl p-6 border ${program.border} 
                  hover:border-opacity-50 transition-all duration-500 overflow-hidden card-hover
                  hover:-translate-y-1 hover:shadow-lg`}
              >
                {/* Gradient bg */}
                <div className={`absolute inset-0 bg-gradient-to-br ${program.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Corner glow */}
                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${program.gradient} rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />

                <div className="relative z-10">
                  {/* Icon + Duration */}
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl ${program.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                      {program.icon}
                    </div>
                    <span className="text-xs font-inter text-white/40 bg-white/5 px-2.5 py-1 rounded-full">
                      {program.duration}
                    </span>
                  </div>

                  <h3 className="font-sora font-bold text-white text-lg mb-2 group-hover:gradient-text transition-all">
                    {program.title}
                  </h3>
                  <p className="text-white/50 text-sm font-inter leading-relaxed mb-5">
                    {program.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {program.tags.map(tag => (
                      <span key={tag} className="text-xs font-inter px-2.5 py-1 rounded-full bg-white/5 text-white/60 border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <button className="flex items-center gap-1.5 text-sm font-semibold font-inter text-white/60 hover:text-white group-hover:text-cyan-400 transition-colors">
                    Learn More
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-white/40 font-inter text-sm mb-4">Not sure which program fits you?</p>
          <button className="px-6 py-3 rounded-xl font-semibold font-sora text-sm glass border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300">
            Get a Free Consultation →
          </button>
        </motion.div>
      </div>
    </section>
  )
}
