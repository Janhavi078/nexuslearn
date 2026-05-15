'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Frontend Engineer @ Google',
    avatar: 'PS',
    avatarBg: 'from-cyan-500 to-blue-600',
    rating: 5,
    text: "NexusLearn's Web Development program is genuinely world-class. The curriculum is sharp, mentors are incredible, and the projects actually pushed me to think like a real engineer. I got placed at Google within 3 months of completing the course.",
    company: 'Google',
    companyColor: 'text-blue-400',
  },
  {
    name: 'Arjun Mehta',
    role: 'AI Engineer @ Microsoft',
    avatar: 'AM',
    avatarBg: 'from-violet-500 to-purple-600',
    rating: 5,
    text: "The AI & ML program here is unlike anything I've experienced. Real implementations, live project feedback, and mentors who've actually shipped AI products. It's premium education at its finest. Highly recommend for anyone serious about AI.",
    company: 'Microsoft',
    companyColor: 'text-cyan-400',
  },
  {
    name: 'Sneha Kulkarni',
    role: 'Full Stack Developer @ Startup',
    avatar: 'SK',
    avatarBg: 'from-pink-500 to-violet-600',
    rating: 5,
    text: "I switched careers from marketing to tech through NexusLearn. The structure, the community, and especially the Career Mentorship program — everything was designed for success. The support system here is genuinely world-class.",
    company: 'Zepto',
    companyColor: 'text-violet-400',
  },
  {
    name: 'Rahul Verma',
    role: 'App Developer @ Razorpay',
    avatar: 'RV',
    avatarBg: 'from-blue-500 to-cyan-600',
    rating: 5,
    text: "Built my first production app during the App Development course. The hands-on approach is fantastic. My mentor caught architectural mistakes early that would have cost me months later. Best investment in my career, hands down.",
    company: 'Razorpay',
    companyColor: 'text-blue-400',
  },
  {
    name: 'Kavya Nair',
    role: 'ML Researcher @ IIT',
    avatar: 'KN',
    avatarBg: 'from-teal-500 to-cyan-600',
    rating: 5,
    text: "What sets NexusLearn apart is the quality of instruction and depth of projects. I built a complete computer vision system during my course. The research-grade thinking they instilled in me helped me land a research role at IIT.",
    company: 'IIT Bombay',
    companyColor: 'text-teal-400',
  },
]

export default function TestimonialsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  const prev = () => {
    setDirection(-1)
    setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  }
  const next = () => {
    setDirection(1)
    setCurrent(c => (c + 1) % testimonials.length)
  }

  const t = testimonials[current]

  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[300px] bg-violet-500/8 rounded-full blur-[80px]" />
      </div>

      <div ref={ref} className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-violet-500/20 mb-5"
          >
            <span className="text-violet-400 text-xs font-semibold font-inter uppercase tracking-widest">Student Stories</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-sora text-white mb-4"
          >
            Voices of{' '}
            <span className="gradient-text">Transformation</span>
          </motion.h2>
        </div>

        {/* Main testimonial card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 60 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden"
            >
              {/* Decorative quote */}
              <div className="absolute top-8 right-8 opacity-5">
                <Quote className="w-24 h-24 text-white" />
              </div>

              {/* BG gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-cyan-500/5" />

              <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${t.avatarBg} flex items-center justify-center text-white text-xl font-bold font-sora shadow-lg`}>
                    {t.avatar}
                  </div>
                </div>

                <div className="flex-1">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>

                  <p className="text-white/80 font-inter text-lg leading-relaxed mb-6 italic">
                    "{t.text}"
                  </p>

                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <h4 className="font-sora font-bold text-white">{t.name}</h4>
                      <p className="text-white/50 text-sm font-inter">{t.role}</p>
                    </div>
                    <div className={`px-4 py-1.5 rounded-full glass border border-white/10 text-sm font-semibold font-inter ${t.companyColor}`}>
                      @ {t.company}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? 'w-8 h-2 bg-gradient-to-r from-violet-500 to-cyan-400'
                      : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={prev}
                className="w-11 h-11 rounded-xl glass border border-white/10 hover:border-cyan-500/30 flex items-center justify-center text-white/70 hover:text-white transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={next}
                className="w-11 h-11 rounded-xl glass border border-white/10 hover:border-cyan-500/30 flex items-center justify-center text-white/70 hover:text-white transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Mini cards row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-8"
        >
          {testimonials.map((item, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
              className={`glass-card rounded-xl p-3 border transition-all duration-300 text-left
                ${i === current ? 'border-cyan-500/30 bg-cyan-500/5' : 'border-white/5 hover:border-white/10'}`}
            >
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.avatarBg} flex items-center justify-center text-white text-xs font-bold font-sora mb-2`}>
                {item.avatar}
              </div>
              <p className="text-white/70 text-xs font-sora font-semibold truncate">{item.name}</p>
              <p className="text-white/30 text-[10px] font-inter truncate">{item.company}</p>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
