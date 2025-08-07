'use client'

import { useState } from 'react'
import ModuleCard from './module-card'
import { Target, Calendar, Gamepad2, BarChart3, Heart, Users, GraduationCap, Trophy } from 'lucide-react'

const modules = [
  {
    id: 'learning-plans',
    icon: Target,
    title: 'Individualized Learning Plans',
    description: 'AI-powered customization pathways based on student goals and learning styles',
    color: '#00FFD1',
    content: 'flowchart'
  },
  {
    id: 'scheduling',
    icon: Calendar,
    title: 'Flexible Scheduling',
    description: 'Interactive calendar with draggable time blocks for evenings and weekends',
    color: '#FFB400',
    content: 'calendar'
  },
  {
    id: 'interactive-sessions',
    icon: Gamepad2,
    title: 'Interactive & Engaging Sessions',
    description: 'Gamified learning experiences with mini-games and immersive activities',
    color: '#00FFD1',
    content: 'game'
  },
  {
    id: 'progress-tracking',
    icon: BarChart3,
    title: 'Progress Tracking',
    description: 'Real-time analytics with animated graphs and milestone achievements',
    color: '#FFB400',
    content: 'analytics'
  },
  {
    id: 'supportive-environment',
    icon: Heart,
    title: 'Supportive Environment',
    description: 'Community-driven support with peer connections and mentor guidance',
    color: '#00FFD1',
    content: 'testimonials'
  },
  {
    id: 'mentoring-options',
    icon: Users,
    title: 'Mentoring Options',
    description: 'Choose between one-on-one, group sessions, or community forums',
    color: '#FFB400',
    content: 'mentoring'
  },
  {
    id: 'teacher-training',
    icon: GraduationCap,
    title: 'Teacher Training',
    description: 'Comprehensive training modules for behavior management and cultural sensitivity',
    color: '#00FFD1',
    content: 'training'
  },
  {
    id: 'performance-impact',
    icon: Trophy,
    title: 'Past Performance & Impact',
    description: 'Success stories, case studies, and measurable learning outcomes',
    color: '#FFB400',
    content: 'timeline'
  }
]

export default function ContentModules() {
  const [expandedModule, setExpandedModule] = useState<string | null>(null)

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-[#B3B3B3] bg-clip-text text-transparent">
            Platform Features
          </h2>
          <p className="text-xl text-[#B3B3B3] max-w-3xl mx-auto">
            Click on any module to explore interactive demos and detailed functionality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {modules.map((module, index) => (
            <ModuleCard
              key={module.id}
              module={module}
              index={index}
              isExpanded={expandedModule === module.id}
              onToggle={() => setExpandedModule(expandedModule === module.id ? null : module.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
