'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)
  const [statusText, setStatusText] = useState('Initializing Future Learning Experience')

  useEffect(() => {
    const statuses = [
      'Initializing Future Learning Experience',
      'Loading Neural Pathways...',
      'Calibrating Immersive Interface...',
    ]
    let statusIndex = 0
    const statusInterval = setInterval(() => {
      statusIndex = (statusIndex + 1) % statuses.length
      setStatusText(statuses[statusIndex])
    }, 700)

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          clearInterval(statusInterval)
          setTimeout(() => {
            setVisible(false)
            setTimeout(onComplete, 600)
          }, 300)
          return 100
        }
        return prev + Math.random() * 8 + 3
      })
    }, 80)

    return () => {
      clearInterval(progressInterval)
      clearInterval(statusInterval)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          {/* Background glow blobs */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px]" />
            <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[80px]" />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-8 px-6">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              className="flex items-center gap-3"
            >
              {/* Animated logo icon */}
              <div className="relative w-14 h-14">
                <motion.div
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 via-cyan-400 to-blue-500"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                />
                <div className="absolute inset-[3px] rounded-lg bg-bg-primary flex items-center justify-center">
                  <span className="text-xl font-bold gradient-text font-sora">N</span>
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold font-sora text-white tracking-tight">
                  Nexus<span className="gradient-text">Learn</span>
                </h1>
              </div>
            </motion.div>

            {/* Status text */}
            <motion.p
              key={statusText}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-cyan-400/80 text-sm font-inter tracking-widest uppercase"
            >
              {statusText}
            </motion.p>

            {/* Progress bar */}
            <div className="w-64 md:w-96">
              <div className="flex justify-between text-xs text-white/30 mb-2 font-inter">
                <span>Loading</span>
                <span>{Math.min(Math.round(progress), 100)}%</span>
              </div>
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #7C3AED, #06B6D4, #3B82F6)',
                    backgroundSize: '200% 100%',
                  }}
                  animate={{
                    width: `${Math.min(progress, 100)}%`,
                    backgroundPosition: ['0% 0%', '100% 0%'],
                  }}
                  transition={{ width: { duration: 0.1 }, backgroundPosition: { duration: 2, repeat: Infinity } }}
                />
              </div>
            </div>

            {/* Dots */}
            <div className="flex gap-2">
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-cyan-400"
                  animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
