'use client'

import { useState } from 'react'
import { MessageCircle, Send, X, Bot, User } from 'lucide-react'
import Image from 'next/image'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm your GLS learning assistant. How can I help you today?", sender: 'bot' }
  ])

  const handleSend = () => {
    if (!message.trim()) return

    const newMessage = { id: Date.now(), text: message, sender: 'user' }
    setMessages([...messages, newMessage])
    setMessage('')

    // Simulate bot response
    setTimeout(() => {
      const botResponse = { 
        id: Date.now() + 1, 
        text: "Thanks for your question! I'd be happy to help you with that. Let me connect you with one of our expert tutors.", 
        sender: 'bot' 
      }
      setMessages(prev => [...prev, botResponse])
    }, 1000)
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`
          fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-r from-[#00FFD1] to-[#FFB400] 
          rounded-full shadow-lg hover:scale-110 transition-all duration-300 animate-glow
          ${isOpen ? 'hidden' : 'block'}
        `}
      >
        <MessageCircle className="w-6 h-6 text-black" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-80 h-96 bg-[#1a1a1a] border border-white/20 rounded-2xl shadow-2xl animate-slide-in-up">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-[#00FFD1] to-[#FFB400] rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-black" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">GLS AI Assistant</h4>
                <p className="text-xs text-[#B3B3B3]">Online now</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-[#B3B3B3]" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 space-y-3 h-64 overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-2 ${
                  msg.sender === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <div className={`
                  w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0
                  ${msg.sender === 'user' 
                    ? 'bg-[#00FFD1]' 
                    : 'bg-gradient-to-r from-[#00FFD1] to-[#FFB400]'
                  }
                `}>
                  {msg.sender === 'user' ? (
                    <User className="w-3 h-3 text-black" />
                  ) : (
                    <Bot className="w-3 h-3 text-black" />
                  )}
                </div>
                <div className={`
                  max-w-[70%] p-3 rounded-lg text-sm
                  ${msg.sender === 'user'
                    ? 'bg-[#00FFD1] text-black'
                    : 'bg-white/10 text-white'
                  }
                `}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-[#B3B3B3] focus:outline-none focus:border-[#00FFD1]/50"
              />
              <button
                onClick={handleSend}
                className="p-2 bg-gradient-to-r from-[#00FFD1] to-[#FFB400] rounded-lg hover:scale-105 transition-transform"
              >
                <Send className="w-4 h-4 text-black" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
