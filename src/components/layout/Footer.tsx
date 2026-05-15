'use client'

import { motion } from 'framer-motion'
import { Github, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react'

const links = {
  Programs: ['Web Development', 'AI & ML', 'App Development', 'Robotics', 'Kids Coding', 'Mentorship'],
  Company: ['About Us', 'Careers', 'Blog', 'Press Kit', 'Partners'],
  Support: ['FAQ', 'Contact Us', 'Community', 'Refund Policy', 'Privacy Policy'],
}

const socials = [
  { icon: <Twitter className="w-4 h-4" />, href: '#', label: 'Twitter' },
  { icon: <Linkedin className="w-4 h-4" />, href: '#', label: 'LinkedIn' },
  { icon: <Github className="w-4 h-4" />, href: '#', label: 'GitHub' },
  { icon: <Instagram className="w-4 h-4" />, href: '#', label: 'Instagram' },
  { icon: <Youtube className="w-4 h-4" />, href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-bg-secondary/50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-9 h-9">
                <div
                  className="absolute inset-0 rounded-lg bg-gradient-to-br from-violet-500 via-cyan-400 to-blue-500"
                  style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                />
                <div className="absolute inset-[2px] rounded-md bg-bg-primary flex items-center justify-center">
                  <span className="text-sm font-bold gradient-text font-sora">N</span>
                </div>
              </div>
              <span className="text-xl font-bold font-sora text-white">
                Nexus<span className="gradient-text">Learn</span>
              </span>
            </div>
            <p className="text-white/40 font-inter text-sm leading-relaxed mb-6 max-w-xs">
              Building the next generation of tech innovators through immersive, industry-aligned education.
            </p>
            {/* Socials */}
            <div className="flex gap-2">
              {socials.map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg glass border border-white/10 hover:border-cyan-500/30 flex items-center justify-center text-white/50 hover:text-cyan-400 transition-all duration-200"
                  aria-label={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-sora font-bold text-white text-sm mb-4 uppercase tracking-wider">{category}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-white/40 hover:text-white text-sm font-inter transition-colors duration-200 hover:text-cyan-400"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm font-inter">
            © 2025 NexusLearn. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-white/20 text-xs font-inter">
            <span>Built with</span>
            <span className="gradient-text font-semibold">Next.js + Framer Motion</span>
            <span>·</span>
            <span className="text-cyan-500/60">Made in India 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
