import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'GLS Ghisley Educational Services - Interactive Platform',
  description: 'Explore GLS Ghisley Educational Services comprehensive tutoring and educational platform through an immersive, interactive experience.',
  keywords: 'GLS, Ghisley, tutoring, education, learning, interactive, personalized learning, educational services',
  authors: [{ name: 'GLS Ghisley Educational Services' }],
  openGraph: {
    title: 'GLS Ghisley Educational Services - Interactive Platform',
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
