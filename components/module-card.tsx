'use client'

import { useState } from 'react'
import { type LucideIcon, ChevronRight, Play, CalendarIcon, BarChart, Users, BookOpen, Award } from 'lucide-react'
import InteractiveCalendar from './interactive-calendar'
import ProgressChart from './progress-chart'
import LearningGame from './learning-game'
import FlowchartDemo from './flowchart-demo'

interface Module {
  id: string
  icon: LucideIcon
  title: string
  description: string
  color: string
  content: string
}

interface ModuleCardProps {
  module: Module
  index: number
  isExpanded: boolean
  onToggle: () => void
}

export default function ModuleCard({ module, index, isExpanded, onToggle }: ModuleCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const renderExpandedContent = () => {
    switch (module.content) {
      case 'calendar':
        return <InteractiveCalendar />
      case 'analytics':
        return <ProgressChart />
      case 'game':
        return <LearningGame />
      case 'flowchart':
        return <FlowchartDemo />
      case 'testimonials':
        return (
          <div className="space-y-4">
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-sm text-[#B3B3B3] mb-2">"My daughter's confidence has soared since joining EduMentor Pro!"</p>
              <p className="text-xs text-[#00FFD1]">- Sarah M., Parent</p>
            </div>
            <button className="w-full bg-gradient-to-r from-[#00FFD1] to-[#FFB400] text-black font-semibold py-2 px-4 rounded-lg hover:scale-105 transition-transform">
              Send Encouragement
            </button>
          </div>
        )
      case 'mentoring':
        return (
          <div className="space-y-3">
            {['One-on-One', 'Group Sessions', 'Community Forum'].map((option, i) => (
              <button
                key={i}
                className="w-full text-left p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10 hover:border-[#00FFD1]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{option}</span>
                  <ChevronRight className="w-4 h-4 text-[#00FFD1]" />
                </div>
              </button>
            ))}
          </div>
        )
      case 'training':
        return (
          <div className="space-y-3">
            {['Behavior Management', 'Conflict Resolution', 'Cultural Sensitivity'].map((course, i) => (
              <div key={i} className="flex items-center gap-3 p-2 bg-white/5 rounded-lg">
                <Play className="w-4 h-4 text-[#FFB400]" />
                <span className="text-sm">{course}</span>
              </div>
            ))}
          </div>
        )
      case 'timeline':
        return (
          <div className="space-y-3">
            {[
              { year: '2024', milestone: '10,000+ Students Served' },
              { year: '2023', milestone: '95% Success Rate Achieved' },
              { year: '2022', milestone: 'Platform Launch' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-2">
                <div className="w-2 h-2 bg-[#00FFD1] rounded-full"></div>
                <div>
                  <div className="text-xs text-[#FFB400] font-semibold">{item.year}</div>
                  <div className="text-sm text-[#B3B3B3]">{item.milestone}</div>
                </div>
              </div>
            ))}
          </div>
        )
      default:
        return <div className="text-center text-[#B3B3B3]">Interactive content coming soon...</div>
    }
  }

  return (
    <div
      className={`relative group transition-all duration-500 ${
        isExpanded ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div
        className={`
          bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 cursor-pointer
          transition-all duration-300 hover:scale-105 hover:bg-white/10
          ${isHovered ? 'shadow-lg shadow-[#00FFD1]/20' : ''}
          ${isExpanded ? 'ring-2 ring-[#00FFD1]/50' : ''}
        `}
        style={{
          transform: isHovered ? 'rotateX(5deg) rotateY(5deg)' : 'rotateX(0deg) rotateY(0deg)',
          boxShadow: isHovered ? `0 20px 40px ${module.color}20` : 'none'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onToggle}
      >
        {/* Card Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl bg-gradient-to-br from-white/10 to-white/5`}>
            <module.icon 
              className="w-6 h-6" 
              style={{ color: module.color }}
            />
          </div>
          <ChevronRight 
            className={`w-5 h-5 text-[#B3B3B3] transition-transform duration-300 ${
              isExpanded ? 'rotate-90' : ''
            }`}
          />
        </div>

        {/* Card Content */}
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#00FFD1] transition-colors">
          {module.title}
        </h3>
        <p className="text-sm text-[#B3B3B3] leading-relaxed">
          {module.description}
        </p>

        {/* Progress indicator */}
        <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r transition-all duration-1000"
            style={{ 
              background: `linear-gradient(90deg, ${module.color}, ${module.color}80)`,
              width: isHovered ? '100%' : '0%'
            }}
          />
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="mt-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 animate-in slide-in-from-top-2 duration-300">
          {renderExpandedContent()}
        </div>
      )}
    </div>
  )
}
