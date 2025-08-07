'use client'

import { useState, useEffect } from 'react'
import { Zap, Star, Trophy } from 'lucide-react'

export default function LearningGame() {
  const [score, setScore] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [streak, setStreak] = useState(0)

  const questions = [
    {
      question: "What is 15 × 8?",
      options: ["120", "125", "115", "130"],
      correct: 0
    },
    {
      question: "Which planet is closest to the Sun?",
      options: ["Venus", "Mercury", "Earth", "Mars"],
      correct: 1
    }
  ]

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
    setShowResult(true)
    
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 100)
      setStreak(streak + 1)
    } else {
      setStreak(0)
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
        setShowResult(false)
      }
    }, 1500)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold text-white">Quick Learning Challenge</h4>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-[#FFB400]">
            <Star className="w-4 h-4" />
            <span className="text-sm font-semibold">{score}</span>
          </div>
          <div className="flex items-center gap-1 text-[#00FFD1]">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-semibold">{streak}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[#00FFD1] to-[#FFB400] transition-all duration-300"
          style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <div className="bg-white/5 rounded-lg p-4 border border-white/10">
        <h5 className="text-white font-semibold mb-4">
          Question {currentQuestion + 1}: {questions[currentQuestion].question}
        </h5>

        <div className="grid grid-cols-1 gap-2">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => !showResult && handleAnswer(index)}
              disabled={showResult}
              className={`
                p-3 text-left rounded-lg transition-all duration-200 hover:scale-105
                ${showResult
                  ? index === questions[currentQuestion].correct
                    ? 'bg-green-500/20 border-green-500/50 text-green-400'
                    : selectedAnswer === index
                    ? 'bg-red-500/20 border-red-500/50 text-red-400'
                    : 'bg-white/5 text-[#B3B3B3]'
                  : selectedAnswer === index
                  ? 'bg-[#00FFD1]/20 border-[#00FFD1]/50 text-[#00FFD1]'
                  : 'bg-white/5 text-white hover:bg-white/10'
                }
                border
              `}
            >
              {option}
            </button>
          ))}
        </div>

        {showResult && (
          <div className="mt-4 p-3 bg-gradient-to-r from-[#00FFD1]/20 to-[#FFB400]/20 rounded-lg border border-[#00FFD1]/30 animate-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#FFB400]" />
              <span className="text-sm text-white">
                {selectedAnswer === questions[currentQuestion].correct 
                  ? `Correct! +100 points` 
                  : `Incorrect. The answer was: ${questions[currentQuestion].options[questions[currentQuestion].correct]}`
                }
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
