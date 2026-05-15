'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Zap, Shield, Star } from 'lucide-react'

const floatingCards = [
  {
    icon: <Zap className="w-4 h-4 text-cyan-400" />,
    label: 'Live Mentorship',
    value: '24/7 Support',
    pos: 'top-20 left-4 md:top-32 md:left-8 lg:left-16',
    delay: 0,
  },
  {
    icon: <Shield className="w-4 h-4 text-violet-400" />,
    label: 'Certified Programs',
    value: '100% Job Ready',
    pos: 'top-20 right-4 md:top-40 md:right-8 lg:right-20',
    delay: 0.5,
  },
  {
    icon: <Star className="w-4 h-4 text-yellow-400" />,
    label: 'Student Rating',
    value: '4.9 / 5.0 ⭐',
    pos: 'bottom-32 left-4 md:bottom-40 md:left-8 lg:left-12',
    delay: 1,
  },
]

const statsData = [
  { value: '12,000+', label: 'Students Enrolled' },
  { value: '98%', label: 'Placement Rate' },
  { value: '50+', label: 'Expert Mentors' },
  { value: '200+', label: 'Projects Built' },
]

export default function HeroSection() {
  const particleRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = particleRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }> = []

    const colors = ['rgba(124,58,237,', 'rgba(6,182,212,', 'rgba(59,130,246,']

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    let animId: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color}${p.opacity})`
        ctx.fill()
      })
      animId = requestAnimationFrame(animate)
    }
    animate()

    const onResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg">
      {/* Particle canvas */}
      <canvas ref={particleRef} className="absolute inset-0 pointer-events-none" />

      {/* Glow orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-violet-600/15 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/2 -left-40 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[80px]"
        />
      </div>

      {/* Floating Cards */}
      {floatingCards.map((card, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.2 + card.delay }}
          className={`absolute ${card.pos} hidden sm:block z-20`}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
            className="glass-card rounded-xl px-4 py-3 flex items-center gap-3 glow-cyan"
          >
            <div className="p-2 rounded-lg bg-white/5">{card.icon}</div>
            <div>
              <p className="text-white/50 text-[10px] font-inter uppercase tracking-wider">{card.label}</p>
              <p className="text-white text-xs font-semibold font-sora">{card.value}</p>
            </div>
          </motion.div>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/20 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-cyan-400 text-xs font-semibold font-inter tracking-widest uppercase">
            Next-Gen EdTech Platform
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold font-sora leading-[1.05] mb-6 tracking-tight"
        >
          <span className="text-white">Shape the</span>
          <br />
          <span className="gradient-text">Future</span>
          <span className="text-white"> of</span>
          <br />
          <span className="text-white">Technology</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-white/60 text-lg md:text-xl font-inter max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Immersive programs in Web Dev, AI, Robotics & more. Designed for the next generation of builders, creators, and innovators.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(6,182,212,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex items-center gap-2 px-8 py-4 rounded-xl font-semibold font-sora text-white
              bg-gradient-to-r from-violet-600 via-cyan-500 to-blue-600 relative overflow-hidden"
          >
            <span className="relative z-10">Explore Programs</span>
            <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-3 px-8 py-4 rounded-xl font-semibold font-sora text-white/80 hover:text-white
              glass border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
              <Play className="w-3 h-3 text-white fill-white" />
            </div>
            Watch Demo
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5"
        >
          {statsData.map((stat, i) => (
            <div key={i} className="bg-bg-secondary/80 px-4 py-5 flex flex-col items-center justify-center">
              <span className="text-2xl md:text-3xl font-bold font-sora gradient-text">{stat.value}</span>
              <span className="text-white/40 text-xs font-inter mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs font-inter tracking-widest uppercase">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-cyan-400/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
