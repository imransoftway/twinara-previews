'use client';

import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToNext = () => {
    const nextSection = document.getElementById('accommodations');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900">
        <div className="absolute inset-0 bg-black/30"></div>
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-green-600/20 to-transparent transform -skew-y-12"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-l from-transparent via-emerald-600/20 to-transparent transform skew-y-12"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Welcome to
          <span className="block text-green-400">Forest Haven</span>
        </h1>
        <p className="text-xl sm:text-2xl text-green-100 mb-8 leading-relaxed">
          Escape to nature&apos;s embrace. Discover tranquility, adventure, and luxury 
          nestled deep within pristine wilderness.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl">
            Book Your Stay
          </button>
          <button className="border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-green-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200">
            Explore Resort
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-green-400 hover:text-green-300 transition-colors duration-200 animate-bounce"
        aria-label="Scroll to next section"
      >
        <ArrowDown className="h-8 w-8" />
      </button>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-green-600/20 rounded-full blur-xl"></div>
      <div className="absolute bottom-40 right-16 w-32 h-32 bg-emerald-600/20 rounded-full blur-xl"></div>
      <div className="absolute top-1/3 right-20 w-16 h-16 bg-green-400/20 rounded-full blur-lg"></div>
    </section>
  );
};

export default Hero;