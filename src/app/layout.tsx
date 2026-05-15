import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NexusLearn — Future of Education',
  description: 'Premium EdTech platform shaping the next generation of tech innovators. Learn Web Dev, AI, App Development, Robotics, and more.',
  keywords: ['edtech', 'coding', 'AI', 'web development', 'futuristic education'],
  openGraph: {
    title: 'NexusLearn — Future of Education',
    description: 'Premium EdTech platform shaping the next generation of tech innovators.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
