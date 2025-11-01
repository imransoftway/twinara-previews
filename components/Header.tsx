'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-sm z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-green-800">
            🌲 Forest Haven Resort
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#home" className="text-gray-700 hover:text-green-600 transition-colors">
              Home
            </Link>
            <Link href="#rooms" className="text-gray-700 hover:text-green-600 transition-colors">
              Rooms
            </Link>
            <Link href="#activities" className="text-gray-700 hover:text-green-600 transition-colors">
              Activities
            </Link>
            <Link href="#amenities" className="text-gray-700 hover:text-green-600 transition-colors">
              Amenities
            </Link>
            <Link href="#contact" className="text-gray-700 hover:text-green-600 transition-colors">
              Contact
            </Link>
            <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 pt-4">
              <Link href="#home" className="text-gray-700 hover:text-green-600 transition-colors">
                Home
              </Link>
              <Link href="#rooms" className="text-gray-700 hover:text-green-600 transition-colors">
                Rooms
              </Link>
              <Link href="#activities" className="text-gray-700 hover:text-green-600 transition-colors">
                Activities
              </Link>
              <Link href="#amenities" className="text-gray-700 hover:text-green-600 transition-colors">
                Amenities
              </Link>
              <Link href="#contact" className="text-gray-700 hover:text-green-600 transition-colors">
                Contact
              </Link>
              <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors w-fit">
                Book Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}