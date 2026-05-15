'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Journey', href: '#journey' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.4 }
    )
    document.querySelectorAll('section[id]').forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass border-b border-white/5 py-3' : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={e => { e.preventDefault(); scrollTo('#home') }}
            className="flex items-center gap-2.5 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative w-9 h-9">
              <div
                className="absolute inset-0 rounded-lg bg-gradient-to-br from-violet-500 via-cyan-400 to-blue-500 opacity-90"
                style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
              />
              <div className="absolute inset-[2px] rounded-md bg-bg-primary flex items-center justify-center">
                <span className="text-sm font-bold gradient-text font-sora">N</span>
              </div>
            </div>
            <span className="text-xl font-bold font-sora text-white">
              Nexus<span className="gradient-text">Learn</span>
            </span>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <a
                key={item.label}
                href={item.href}
                onClick={e => { e.preventDefault(); scrollTo(item.href) }}
                className={`relative px-4 py-2 text-sm font-medium font-inter transition-colors duration-200 rounded-lg group
                  ${activeSection === item.href.slice(1) ? 'text-cyan-400' : 'text-white/60 hover:text-white'}`}
              >
                {activeSection === item.href.slice(1) && (
                  <motion.span
                    layoutId="navActive"
                    className="absolute inset-0 rounded-lg bg-white/5"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('#contact')}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold font-inter
                bg-gradient-to-r from-violet-600 via-cyan-500 to-blue-600
                text-white glow-violet hover:glow-cyan transition-all duration-300
                relative overflow-hidden group"
            >
              <span className="relative z-10">Enroll Now →</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 text-white/70 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[60px] left-0 right-0 z-40 glass border-b border-white/5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4">
              {navItems.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={e => { e.preventDefault(); scrollTo(item.href) }}
                  className="px-4 py-3 text-sm font-medium font-inter text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => scrollTo('#contact')}
                className="mt-2 px-4 py-3 rounded-xl text-sm font-semibold font-inter
                  bg-gradient-to-r from-violet-600 to-cyan-500 text-white"
              >
                Enroll Now →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
