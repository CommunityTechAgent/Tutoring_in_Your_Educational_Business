import { Metadata } from 'next'
import HeroSection from '@/components/hero-section'
import ContentModules from '@/components/content-modules'
import ChatWidget from '@/components/chat-widget'
import ParallaxBackground from '@/components/parallax-background'

export const metadata: Metadata = {
  title: 'EduMentor Pro - Interactive Tutoring Platform PRD',
  description: 'Explore our comprehensive tutoring and educational services platform through an immersive, interactive experience.',
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212] text-white overflow-x-hidden border-electric-teal/30">
      <ParallaxBackground />
      <div className="relative z-10 border-gray-700/30">
        <HeroSection />
        <ContentModules />
        <ChatWidget />
      </div>
    </main>
  )
}
