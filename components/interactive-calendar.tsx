'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react'

export default function InteractiveCalendar() {
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  const timeSlots = [
    '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
  ]

  const days = Array.from({ length: 30 }, (_, i) => i + 1)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-lg font-semibold text-white">Schedule Your Session</h4>
        <div className="flex items-center gap-2">
          <ChevronLeft className="w-5 h-5 text-[#B3B3B3] cursor-pointer hover:text-[#00FFD1]" />
          <span className="text-sm text-[#B3B3B3]">December 2024</span>
          <ChevronRight className="w-5 h-5 text-[#B3B3B3] cursor-pointer hover:text-[#00FFD1]" />
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
          <div key={day} className="text-center text-xs text-[#B3B3B3] font-semibold p-2">
            {day}
          </div>
        ))}
        {days.slice(0, 21).map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDate(day)}
            className={`
              p-2 text-sm rounded-lg transition-all duration-200 hover:scale-110
              ${selectedDate === day 
                ? 'bg-[#00FFD1] text-black font-semibold' 
                : 'bg-white/5 text-white hover:bg-white/10'
              }
            `}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Time Slots */}
      {selectedDate && (
        <div className="space-y-3 animate-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center gap-2 text-sm text-[#B3B3B3]">
            <Clock className="w-4 h-4" />
            <span>Available times for December {selectedDate}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {timeSlots.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`
                  p-3 text-sm rounded-lg transition-all duration-200 hover:scale-105
                  ${selectedTime === time
                    ? 'bg-[#FFB400] text-black font-semibold'
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                  }
                `}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedDate && selectedTime && (
        <div className="mt-4 p-4 bg-gradient-to-r from-[#00FFD1]/20 to-[#FFB400]/20 rounded-lg border border-[#00FFD1]/30 animate-in slide-in-from-bottom-2 duration-300">
          <p className="text-sm text-white">
            <span className="font-semibold">Session scheduled:</span> December {selectedDate} at {selectedTime}
          </p>
        </div>
      )}
    </div>
  )
}
