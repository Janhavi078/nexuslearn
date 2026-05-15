'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'

export default function CTASection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div ref={ref} className="max-w-5xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-900/80 via-bg-secondary to-cyan-900/40" />
          <div className="absolute inset-0 grid-bg opacity-30" />

          {/* Glow orbs */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute -top-20 -left-20 w-64 h-64 bg-violet-500/30 rounded-full blur-[60px]"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, delay: 2 }}
            className="absolute -bottom-20 -right-20 w-64 h-64 bg-cyan-500/30 rounded-full blur-[60px]"
          />

          {/* Border */}
          <div className="absolute inset-0 rounded-3xl border border-white/10" />

          {/* Content */}
          <div className="relative z-10 px-8 md:px-16 py-16 md:py-20 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/30 mb-8"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400 text-sm font-semibold font-inter">Limited Spots Available</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold font-sora text-white leading-tight mb-6"
            >
              Your Future Starts
              <br />
              <span className="gradient-text">Right Now</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-white/60 font-inter text-lg max-w-xl mx-auto mb-10 leading-relaxed"
            >
              Join thousands of students who took the leap and transformed their careers. Enroll in a free trial class today — no credit card required.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.06, boxShadow: '0 0 50px rgba(6,182,212,0.4)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center gap-3 px-10 py-4 rounded-xl font-bold font-sora text-white text-lg
                  bg-gradient-to-r from-violet-600 via-cyan-500 to-blue-600 relative overflow-hidden"
              >
                <span className="relative z-10">Start Your Journey</span>
                <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.button>

              <span className="text-white/30 text-sm font-inter">Free trial · No commitments</span>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex items-center justify-center flex-wrap gap-6 mt-12 pt-8 border-t border-white/5"
            >
              {['✓ Free Trial Class', '✓ Expert Mentors', '✓ Job Placement', '✓ Certification'].map(item => (
                <span key={item} className="text-white/40 text-sm font-inter">{item}</span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
