'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'

export default function ContactSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', program: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const programs = ['Web Development', 'AI & Machine Learning', 'App Development', 'Robotics', 'Coding for Kids', 'Career Mentorship']

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/2 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-[80px]" />
        <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[60px]" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-cyan-500/20 mb-5"
          >
            <span className="text-cyan-400 text-xs font-semibold font-inter uppercase tracking-widest">Get in Touch</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-sora text-white mb-4"
          >
            Begin Your{' '}
            <span className="gradient-text">Transformation</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-white/50 font-inter max-w-md mx-auto"
          >
            Talk to our counselors and get a personalized learning roadmap designed for your goals.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            {[
              { icon: <Mail className="w-5 h-5" />, label: 'Email Us', value: 'hello@nexuslearn.in', color: 'cyan' },
              { icon: <Phone className="w-5 h-5" />, label: 'Call Us', value: '+91 98765 43210', color: 'violet' },
              { icon: <MapPin className="w-5 h-5" />, label: 'Visit Us', value: 'Pune, Maharashtra, India', color: 'blue' },
            ].map((item, i) => (
              <div key={i} className={`glass-card rounded-2xl p-5 border border-white/5 hover:border-${item.color}-500/20 transition-all duration-300 flex items-center gap-4 card-hover`}>
                <div className={`w-11 h-11 rounded-xl bg-${item.color}-500/15 flex items-center justify-center text-${item.color}-400`}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-white/40 text-xs font-inter uppercase tracking-wider">{item.label}</p>
                  <p className="text-white font-sora font-semibold">{item.value}</p>
                </div>
              </div>
            ))}

            {/* Office hours */}
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h4 className="font-sora font-bold text-white mb-3">Counseling Hours</h4>
              <div className="space-y-2">
                {[
                  ['Mon–Fri', '9:00 AM – 8:00 PM'],
                  ['Saturday', '10:00 AM – 6:00 PM'],
                  ['Sunday', 'Online Only'],
                ].map(([day, time]) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-white/50 font-inter">{day}</span>
                    <span className="text-cyan-400 font-inter font-medium">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-3xl p-12 border border-cyan-500/20 text-center"
              >
                <CheckCircle className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
                <h3 className="font-sora font-bold text-white text-2xl mb-2">Message Sent!</h3>
                <p className="text-white/60 font-inter">Our counselors will reach out within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 border border-white/5 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/50 text-xs font-inter uppercase tracking-wider mb-2 block">Your Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Aarav Singh"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 font-inter text-sm focus:outline-none focus:border-cyan-500/40 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-white/50 text-xs font-inter uppercase tracking-wider mb-2 block">Email</label>
                    <input
                      required
                      type="email"
                      placeholder="aarav@email.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 font-inter text-sm focus:outline-none focus:border-cyan-500/40 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-white/50 text-xs font-inter uppercase tracking-wider mb-2 block">Interested Program</label>
                  <select
                    value={form.program}
                    onChange={e => setForm(f => ({ ...f, program: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-cyan-500/40 transition-colors appearance-none"
                    style={{ colorScheme: 'dark' }}
                  >
                    <option value="" className="bg-gray-900">Select a program</option>
                    {programs.map(p => (
                      <option key={p} value={p} className="bg-gray-900">{p}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-white/50 text-xs font-inter uppercase tracking-wider mb-2 block">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your goals..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 font-inter text-sm focus:outline-none focus:border-cyan-500/40 transition-colors resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(6,182,212,0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold font-sora text-white
                    bg-gradient-to-r from-violet-600 via-cyan-500 to-blue-600 hover:from-blue-600 hover:via-cyan-500 hover:to-violet-600
                    transition-all duration-500"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </motion.button>

                <p className="text-center text-white/30 text-xs font-inter">
                  We typically respond within 2 hours during business hours.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
