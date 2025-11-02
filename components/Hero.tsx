import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-700 to-emerald-600"></div>
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-32 w-60 h-60 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Escape to
          <span className="block text-green-300">Forest Haven</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
          Immerse yourself in nature&apos;s embrace at our luxury forest resort, 
          where tranquility meets adventure in the heart of the wilderness.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#accommodations"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Book Your Stay
          </a>
          <a
            href="#activities"
            className="border-2 border-white text-white hover:bg-white hover:text-green-800 px-8 py-4 rounded-full font-semibold transition-all duration-300"
          >
            Explore Activities
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-white" aria-label="Scroll down" />
      </div>
    </section>
  );
}