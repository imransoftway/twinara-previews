'use client';

import { useState } from 'react';
import { Menu, X, TreePine, Phone, Mail, MapPin } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full z-50 bg-green-900/95 backdrop-blur-sm text-white">
      <div className="container mx-auto px-4">
        {/* Top bar with contact info */}
        <div className="hidden md:flex justify-between items-center py-2 text-sm border-b border-green-800">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" aria-label="Phone" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" aria-label="Email" />
              <span>info@forestresort.com</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" aria-label="Location" />
            <span>Pine Valley, Mountain State</span>
          </div>
        </div>

        {/* Main navigation */}
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <TreePine className="w-8 h-8 text-green-400" aria-label="Forest Resort Logo" />
            <h1 className="text-2xl font-bold">Pine Valley Resort</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="hover:text-green-300 transition-colors">Home</a>
            <a href="#accommodations" className="hover:text-green-300 transition-colors">Accommodations</a>
            <a href="#activities" className="hover:text-green-300 transition-colors">Activities</a>
            <a href="#dining" className="hover:text-green-300 transition-colors">Dining</a>
            <a href="#gallery" className="hover:text-green-300 transition-colors">Gallery</a>
            <a href="#contact" className="hover:text-green-300 transition-colors">Contact</a>
          </nav>

          <button className="hidden md:block bg-green-600 hover:bg-green-700 px-6 py-2 rounded-full transition-colors">
            Book Now
          </button>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="hover:text-green-300 transition-colors">Home</a>
              <a href="#accommodations" className="hover:text-green-300 transition-colors">Accommodations</a>
              <a href="#activities" className="hover:text-green-300 transition-colors">Activities</a>
              <a href="#dining" className="hover:text-green-300 transition-colors">Dining</a>
              <a href="#gallery" className="hover:text-green-300 transition-colors">Gallery</a>
              <a href="#contact" className="hover:text-green-300 transition-colors">Contact</a>
              <button className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-full transition-colors text-center">
                Book Now
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}