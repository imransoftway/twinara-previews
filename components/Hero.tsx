'use client'

import { useState, useEffect } from 'react'

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      title: "Escape to Nature's Paradise",
      subtitle: "Experience luxury surrounded by pristine wilderness",
      bgImage: "from-green-900 to-green-700"
    },
    {
      title: "Reconnect with the Wild",
      subtitle: "Adventure awaits in our forest sanctuary",
      bgImage: "from-emerald-900 to-emerald-700"
    },
    {
      title: "Sustainable Luxury",
      subtitle: "Eco-friendly comfort in harmony with nature",
      bgImage: "from-teal-900 to-teal-700"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].bgImage} transition-all duration-1000`}>
        <div className="absolute inset-0 bg-black/30" />
        {/* Forest pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="text-9xl">🌲🌿🍃🌳🌲🌿🍃🌳🌲🌿🍃🌳🌲🌿🍃🌳🌲🌿🍃🌳🌲🌿🍃🌳</div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          {slides[currentSlide].title}
        </h1>
        <p className="text-xl md:text-2xl mb-8 animate-fade-in-delay">
          {slides[currentSlide].subtitle}
        </p>
        <div className="space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center">
          <button className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-colors transform hover:scale-105">
            Book Your Stay
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-green-800 transition-colors transform hover:scale-105">
            Explore Resort
          </button>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 text-white animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}