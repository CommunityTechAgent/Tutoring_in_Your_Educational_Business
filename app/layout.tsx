import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'EduMentor Pro - Interactive Tutoring Platform PRD',
  description: 'Explore our comprehensive tutoring and educational services platform through an immersive, interactive experience.',
  keywords: 'tutoring, education, learning, interactive, personalized learning, AI tutoring',
  authors: [{ name: 'EduMentor Pro Team' }],
  openGraph: {
    title: 'EduMentor Pro - Interactive Tutoring Platform',
    description: 'Revolutionary tutoring platform with personalized learning paths and interactive experiences',
    type: 'website',
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} dark bg-deep-charcoal text-white antialiased`}>
        <div className="gradient-bg min-h-screen">
          {children}
        </div>
      </body>
    </html>
  )
}
