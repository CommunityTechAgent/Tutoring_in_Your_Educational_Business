'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, Award, Target } from 'lucide-react'

export default function ProgressChart() {
  const [progress, setProgress] = useState(0)
  const [animatedValues, setAnimatedValues] = useState([0, 0, 0, 0, 0])

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(75)
      setAnimatedValues([65, 80, 70, 90, 85])
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  const subjects = ['Math', 'Science', 'English', 'History', 'Art']
  const milestones = [
    { name: 'First Quiz', completed: true },
    { name: 'Mid-term', completed: true },
    { name: 'Project', completed: false },
    { name: 'Final Exam', completed: false }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold text-white">Learning Progress</h4>
        <div className="flex items-center gap-2 text-[#00FFD1]">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-semibold">+15% this week</span>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-[#B3B3B3]">Overall Progress</span>
          <span className="text-white font-semibold">{progress}%</span>
        </div>
        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#00FFD1] to-[#FFB400] transition-all duration-1000 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Subject Progress */}
      <div className="space-y-3">
        <h5 className="text-sm font-semibold text-white">Subject Performance</h5>
        {subjects.map((subject, index) => (
          <div key={subject} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-[#B3B3B3]">{subject}</span>
              <span className="text-white">{animatedValues[index]}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#00FFD1] to-[#FFB400] transition-all duration-1000 ease-out"
                style={{ 
                  width: `${animatedValues[index]}%`,
                  transitionDelay: `${index * 200}ms`
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Milestones */}
      <div className="space-y-3">
        <h5 className="text-sm font-semibold text-white flex items-center gap-2">
          <Award className="w-4 h-4 text-[#FFB400]" />
          Milestones
        </h5>
        <div className="space-y-2">
          {milestones.map((milestone, index) => (
            <div key={index} className="flex items-center gap-3 p-2 bg-white/5 rounded-lg">
              <div className={`w-3 h-3 rounded-full ${milestone.completed ? 'bg-[#00FFD1]' : 'bg-white/20'}`} />
              <span className={`text-sm ${milestone.completed ? 'text-white' : 'text-[#B3B3B3]'}`}>
                {milestone.name}
              </span>
              {milestone.completed && <Award className="w-4 h-4 text-[#FFB400] ml-auto" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
