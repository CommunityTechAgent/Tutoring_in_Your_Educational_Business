'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, Target, Users, BookOpen } from 'lucide-react'
import Image from 'next/image'

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 relative">
      <div className={`text-center max-w-4xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Logo */}
        <div className="mb-8 relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00FFD1]/20 to-[#FFB400]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:border-[#00FFD1]/50 transition-all duration-300">
            <Image
              src="/images/gls-logo.png"
              alt="GLS Ghisley Educational Services"
              width={600}
              height={200}
              className="w-full h-auto max-w-2xl mx-auto filter brightness-110 contrast-110"
              priority
            />
          </div>
        </div>
        
        <p className="text-xl md:text-2xl text-[#B3B3B3] mb-8 leading-relaxed">
          Revolutionizing education through personalized tutoring,
          <br />
          <span className="text-[#00FFD1]">interactive learning</span>, and 
          <span className="text-[#FFB400]"> measurable progress</span>
        </p>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Target, label: '95% Success Rate', value: '500+', color: '#00FFD1' },
            { icon: Users, label: 'Active Students', value: '200+', color: '#FFB400' },
            { icon: BookOpen, label: 'Learning Hours', value: '1,000+', color: '#00FFD1' }
          ].map((stat, index) => (
            <div 
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:border-[#00FFD1]/50"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3" style={{ color: stat.color }} />
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-[#B3B3B3]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-[#B3B3B3] mb-8">
          <p className="mb-4">Explore our interactive platform features below</p>
          <ChevronDown className="w-6 h-6 mx-auto animate-bounce text-[#00FFD1]" />
        </div>
      </div>
    </section>
  )
}
