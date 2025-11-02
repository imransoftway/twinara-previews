'use client';

import { ArrowDown, Calendar, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-r from-green-900/80 to-green-700/60 absolute z-10"></div>
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 800\" fill=\"none\"><defs><linearGradient id=\"bg\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" style=\"stop-color:%23065f46\"/><stop offset=\"50%\" style=\"stop-color:%23047857\"/><stop offset=\"100%\" style=\"stop-color:%23059669\"/></linearGradient></defs><rect width=\"1200\" height=\"800\" fill=\"url(%23bg)\"/><path d=\"M0 600 Q300 550 600 600 T1200 580 V800 H0 Z\" fill=\"%23064e3b\" opacity=\"0.6\"/><path d=\"M0 650 Q400 600 800 650 T1200 630 V800 H0 Z\" fill=\"%23065f46\" opacity=\"0.4\"/></svg>')"
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Escape to Nature&apos;s
          <span className="block text-green-300">Paradise</span>
        </h1>
        <p className="text-xl sm:text-2xl text-green-100 mb-8 max-w-2xl mx-auto">
          Experience luxury accommodations surrounded by pristine wilderness, 
          where adventure meets comfort in perfect harmony.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-300 flex items-center space-x-2">
            <Calendar size={20} aria-label="Calendar" />
            <span>Book Your Stay</span>
          </button>
          <button className="border-2 border-white text-white hover:bg-white hover:text-green-800 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-2">
            <Users size={20} aria-label="Group" />
            <span>Plan Group Retreat</span>
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce">
          <ArrowDown size={32} className="text-white mx-auto" aria-label="Scroll down" />
        </div>
      </div>

      {/* Floating Stats */}
      <div className="absolute bottom-8 left-8 right-8 z-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center text-white">
            <div className="text-2xl font-bold text-green-300">500+</div>
            <div className="text-sm">Acres of Wilderness</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center text-white">
            <div className="text-2xl font-bold text-green-300">24</div>
            <div className="text-sm">Luxury Cabins</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center text-white">
            <div className="text-2xl font-bold text-green-300">15+</div>
            <div className="text-sm">Outdoor Activities</div>
          </div>
        </div>
      </div>
    </section>
  );
}