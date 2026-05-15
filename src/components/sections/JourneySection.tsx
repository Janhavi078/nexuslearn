'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BookOpen, Hammer, Users, Award } from 'lucide-react'

const steps = [
  {
    icon: <BookOpen className="w-7 h-7" />,
    step: '01',
    title: 'Learn',
    subtitle: 'Industry-Crafted Curriculum',
    description: 'Start with structured, expert-designed content. Live classes, recorded sessions, quizzes — all crafted to build strong fundamentals.',
    color: 'cyan',
    dotColor: 'bg-cyan-400',
    glowColor: 'shadow-cyan-500/30',
    borderColor: 'border-cyan-500/20',
    bgColor: 'bg-cyan-500/10',
    textColor: 'text-cyan-400',
  },
  {
    icon: <Hammer className="w-7 h-7" />,
    step: '02',
    title: 'Build',
    subtitle: 'Real-World Projects',
    description: 'Apply your skills by building industry-standard projects. Create a portfolio that stands out with mentored project reviews.',
    color: 'violet',
    dotColor: 'bg-violet-400',
    glowColor: 'shadow-violet-500/30',
    borderColor: 'border-violet-500/20',
    bgColor: 'bg-violet-500/10',
    textColor: 'text-violet-400',
  },
  {
    icon: <Users className="w-7 h-7" />,
    step: '03',
    title: 'Collaborate',
    subtitle: 'Team & Community',
    description: 'Work in squads, participate in hackathons, and collaborate with peers worldwide — because the best products are built together.',
    color: 'blue',
    dotColor: 'bg-blue-400',
    glowColor: 'shadow-blue-500/30',
    borderColor: 'border-blue-500/20',
    bgColor: 'bg-blue-500/10',
    textColor: 'text-blue-400',
  },
  {
    icon: <Award className="w-7 h-7" />,
    step: '04',
    title: 'Get Certified',
    subtitle: 'Career Launch',
    description: 'Earn industry-recognized certifications and get placed with our hiring partners. Your career transformation starts here.',
    color: 'cyan',
    dotColor: 'bg-gradient-to-r from-violet-400 to-cyan-400',
    glowColor: 'shadow-violet-500/30',
    borderColor: 'border-violet-500/20 border-cyan-500/20',
    bgColor: 'bg-gradient-to-br from-violet-500/10 to-cyan-500/10',
    textColor: 'gradient-text',
  },
]

export default function JourneySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="journey" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 w-[400px] h-[600px] bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-[80px]" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-cyan-500/20 mb-5"
          >
            <span className="text-cyan-400 text-xs font-semibold font-inter uppercase tracking-widest">Your Journey</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-sora text-white mb-4"
          >
            From Beginner to{' '}
            <span className="gradient-text">Industry Leader</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 font-inter max-w-xl mx-auto"
          >
            A proven 4-step framework that has transformed thousands of students into confident tech professionals.
          </motion.p>
        </div>

        {/* Timeline Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative group"
              >
                {/* Step card */}
                <div className={`glass-card rounded-2xl p-6 border ${step.borderColor} hover:border-opacity-60 transition-all duration-500 card-hover hover:-translate-y-2`}>
                  {/* Step number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl ${step.bgColor} flex items-center justify-center ${step.textColor} group-hover:scale-110 transition-transform duration-300`}>
                      {step.icon}
                    </div>
                    <span className="text-4xl font-bold font-sora text-white/5 group-hover:text-white/8 transition-colors">
                      {step.step}
                    </span>
                  </div>

                  <h3 className={`text-2xl font-bold font-sora mb-1 ${step.textColor}`}>
                    {step.title}
                  </h3>
                  <p className="text-white/50 text-xs font-inter uppercase tracking-wider mb-3">
                    {step.subtitle}
                  </p>
                  <p className="text-white/60 text-sm font-inter leading-relaxed">
                    {step.description}
                  </p>

                  {/* Animated dot */}
                  <div className={`mt-5 w-2 h-2 rounded-full ${step.dotColor} shadow-lg ${step.glowColor} animate-pulse`} />
                </div>

                {/* Arrow connector (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-16 -right-4 z-10 items-center justify-center w-8">
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                      className="text-white/20 text-lg"
                    >
                      →
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-16 glass-card rounded-2xl p-8 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-sora font-bold text-white text-xl mb-1">Ready to start your journey?</h3>
            <p className="text-white/50 font-inter text-sm">Join 12,000+ students who already transformed their careers.</p>
          </div>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex-shrink-0 px-8 py-3.5 rounded-xl font-semibold font-sora text-white
              bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-cyan-500 hover:to-violet-600
              transition-all duration-500 glow-cyan"
          >
            Start Learning Today →
          </button>
        </motion.div>
      </div>
    </section>
  )
}
