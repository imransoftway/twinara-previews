'use client';

import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-900 to-green-700">
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="flex justify-center mb-6">
          <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-6 h-6 text-yellow-400 fill-current" aria-label="Star rating" />
            ))}
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Escape to Nature&apos;s
          <span className="block text-green-300">Paradise</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
          Discover tranquility in our luxury forest retreat. Where ancient trees meet modern comfort, 
          creating the perfect sanctuary for your next adventure.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center space-x-2">
            <span>Book Your Stay</span>
            <ArrowRight className="w-5 h-5" aria-label="Arrow right" />
          </button>
          <button className="border-2 border-white hover:bg-white hover:text-green-900 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all">
            Explore Resort
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-green-300">50+</div>
            <div className="text-gray-300">Luxury Cabins</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-300">1000</div>
            <div className="text-gray-300">Acres of Forest</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-300">24/7</div>
            <div className="text-gray-300">Concierge Service</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-1 h-16 bg-white/30 rounded-full">
          <div className="w-1 h-8 bg-white rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}