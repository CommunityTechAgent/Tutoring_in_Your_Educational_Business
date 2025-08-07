'use client'

import { useState } from 'react'
import { ArrowRight, User, Target, BookOpen, TrendingUp } from 'lucide-react'

export default function FlowchartDemo() {
  const [selectedPath, setSelectedPath] = useState<string | null>(null)

  const paths = {
    beginner: {
      color: '#00FFD1',
      steps: ['Assessment', 'Basic Concepts', 'Practice', 'Review']
    },
    intermediate: {
      color: '#FFB400',
      steps: ['Skill Gap Analysis', 'Targeted Learning', 'Projects', 'Mastery']
    },
    advanced: {
      color: '#FF6B6B',
      steps: ['Challenge Assessment', 'Advanced Topics', 'Research', 'Teaching Others']
    }
  }

  return (
    <div className="space-y-6">
      <h4 className="text-lg font-semibold text-white">Personalized Learning Pathways</h4>
      
      {/* Student Profile Input */}
      <div className="bg-white/5 rounded-lg p-4 border border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <User className="w-4 h-4 text-[#00FFD1]" />
          <span className="text-sm font-semibold text-white">Student Profile</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(paths).map(([level, data]) => (
            <button
              key={level}
              onClick={() => setSelectedPath(level)}
              className={`
                p-3 text-xs rounded-lg transition-all duration-200 hover:scale-105 capitalize
                ${selectedPath === level
                  ? 'text-black font-semibold'
                  : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }
              `}
              style={{
                backgroundColor: selectedPath === level ? data.color : undefined
              }}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Learning Path Visualization */}
      {selectedPath && (
        <div className="space-y-4 animate-in slide-in-from-right-2 duration-500">
          <div className="flex items-center gap-2 text-sm">
            <Target className="w-4 h-4" style={{ color: paths[selectedPath as keyof typeof paths].color }} />
            <span className="text-white font-semibold">
              {selectedPath.charAt(0).toUpperCase() + selectedPath.slice(1)} Learning Path
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {paths[selectedPath as keyof typeof paths].steps.map((step, index) => (
              <div key={index} className="flex items-center gap-2 flex-shrink-0">
                <div 
                  className="px-4 py-2 rounded-lg text-sm font-medium text-black min-w-max"
                  style={{ backgroundColor: paths[selectedPath as keyof typeof paths].color }}
                >
                  {step}
                </div>
                {index < paths[selectedPath as keyof typeof paths].steps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[#B3B3B3]" />
                )}
              </div>
            ))}
          </div>

          {/* Estimated Timeline */}
          <div className="bg-white/5 rounded-lg p-3 border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#00FFD1]" />
                <span className="text-sm text-white">Estimated Duration</span>
              </div>
              <span className="text-sm font-semibold text-[#FFB400]">
                {selectedPath === 'beginner' ? '8-12 weeks' : 
                 selectedPath === 'intermediate' ? '6-10 weeks' : '4-8 weeks'}
              </span>
            </div>
          </div>

          {/* Success Metrics */}
          <div className="bg-white/5 rounded-lg p-3 border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#00FFD1]" />
                <span className="text-sm text-white">Expected Improvement</span>
              </div>
              <span className="text-sm font-semibold text-[#FFB400]">
                {selectedPath === 'beginner' ? '+40-60%' : 
                 selectedPath === 'intermediate' ? '+30-50%' : '+20-40%'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
