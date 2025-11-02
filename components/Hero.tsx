'use client';

import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-900/70 via-green-800/50 to-green-900/80 z-10"></div>
      
      {/* Animated background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 bg-green-400 rounded-full filter blur-xl animate-pulse"></div>
          <div className="absolute top-1/3 right-20 w-48 h-48 bg-emerald-400 rounded-full filter blur-xl animate-pulse delay-300"></div>
          <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-green-300 rounded-full filter blur-xl animate-pulse delay-700"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Welcome to
          <br />
          <span className="text-green-300">Pine Ridge Resort</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto leading-relaxed">
          Immerse yourself in nature&apos;s embrace. Experience luxury accommodations, 
          adventure activities, and rejuvenating spa treatments in our pristine forest sanctuary.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#accommodations"
            className="inline-flex items-center justify-center px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold text-lg"
          >
            Book Your Stay
          </a>
          <a
            href="#activities"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-green-800 transition-colors font-semibold text-lg"
          >
            Explore Activities
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <a
          href="#accommodations"
          className="flex flex-col items-center text-white hover:text-green-300 transition-colors"
          aria-label="Scroll to accommodations"
        >
          <span className="text-sm mb-2">Discover More</span>
          <ArrowDown size={24} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}