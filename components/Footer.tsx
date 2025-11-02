'use client';

import React from 'react';
import { 
  TreePine, 
  Facebook, 
  Instagram, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin,
  Heart,
  Leaf
} from 'lucide-react';

const Footer: React.FC = () => {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Accommodations', href: '#accommodations' },
    { name: 'Activities', href: '#activities' },
    { name: 'Dining', href: '#dining' },
    { name: 'Photo Gallery', href: '#gallery' },
    { name: 'Special Offers', href: '#offers' },
  ];

  const policies = [
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms of Service', href: '#terms' },
    { name: 'Cancellation Policy', href: '#cancellation' },
    { name: 'Accessibility', href: '#accessibility' },
    { name: 'Sustainability', href: '#sustainability' },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#facebook', color: 'hover:text-blue-400' },
    { name: 'Instagram', icon: Instagram, href: '#instagram', color: 'hover:text-pink-400' },
    { name: 'Twitter', icon: Twitter, href: '#twitter', color: 'hover:text-blue-300' },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <TreePine className="h-8 w-8 text-green-400" aria-label="Forest Haven Logo" />
              <span className="text-2xl font-bold">Forest Haven</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Escape to nature&apos;s embrace at our luxury forest resort. Where tranquility meets adventure, 
              and every moment connects you deeper with the natural world.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className={`text-gray-400 ${social.color} transition-colors duration-200`}
                    aria-label={social.name}
                  >
                    <Icon className="h-6 w-6" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-green-400">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-green-400">Policies</h3>
            <ul className="space-y-3">
              {policies.map((policy) => (
                <li key={policy.name}>
                  <a
                    href={policy.href}
                    className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-sm"
                  >
                    {policy.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-green-400">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-green-400 mt-0.5" aria-label="Address" />
                <div>
                  <p className="text-gray-300 text-sm">1234 Forest Trail</p>
                  <p className="text-gray-300 text-sm">Mountain View, State 12345</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-green-400" aria-label="Phone" />
                <a href="tel:+15551234567" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-sm">
                  (555) 123-4567
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-green-400" aria-label="Email" />
                <a href="mailto:info@foresthaven.com" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-sm">
                  info@foresthaven.com
                </a>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-6">
              <h4 className="font-semibold text-white mb-2">Stay Updated</h4>
              <p className="text-gray-400 text-sm mb-3">Get the latest news and special offers</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                />
                <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-r-lg transition-colors duration-200">
                  <Mail className="h-4 w-4" aria-label="Subscribe" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sustainability Message */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="bg-green-900/50 rounded-2xl p-6 text-center">
            <div className="flex items-center justify-center mb-3">
              <Leaf className="h-6 w-6 text-green-400 mr-2" aria-label="Sustainability" />
              <h4 className="text-xl font-semibold text-white">Committed to Sustainability</h4>
            </div>
            <p className="text-green-100 max-w-3xl mx-auto">
              Forest Haven Resort is dedicated to environmental stewardship. We operate with renewable energy, 
              practice sustainable tourism, and actively contribute to forest conservation efforts. 
              Together, we protect the natural beauty for future generations.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <p className="text-gray-400 text-sm">
                &copy; {currentYear} Forest Haven Resort. All rights reserved.
              </p>
            </div>
            
            <div className="flex items-center space-x-1 text-gray-400 text-sm">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500" aria-label="love" />
              <span>for nature lovers</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;