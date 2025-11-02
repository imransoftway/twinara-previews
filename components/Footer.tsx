'use client';

import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Accommodations', href: '#accommodations' },
    { name: 'Activities', href: '#activities' },
    { name: 'Dining', href: '#dining' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    'Luxury Accommodations',
    'Fine Dining',
    'Guided Tours',
    'Spa Services',
    'Event Hosting',
    'Airport Shuttle'
  ];

  const policies = [
    'Privacy Policy',
    'Terms of Service',
    'Cancellation Policy',
    'Pet Policy',
    'Accessibility',
    'Sustainability'
  ];

  const socialMedia = [
    { icon: Facebook, name: 'Facebook', href: '#' },
    { icon: Instagram, name: 'Instagram', href: '#' },
    { icon: Twitter, name: 'Twitter', href: '#' },
    { icon: Youtube, name: 'YouTube', href: '#' }
  ];

  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Resort Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-4">Forest Haven Resort</h3>
            <p className="text-green-100 mb-6 leading-relaxed">
              Escape to tranquility in our luxury forest resort where nature meets comfort. 
              Experience unforgettable moments in the heart of the wilderness.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-green-100">
                <MapPin size={16} aria-label="Location" />
                <span className="text-sm">Pine Valley, CA 95000</span>
              </div>
              <div className="flex items-center space-x-2 text-green-100">
                <Phone size={16} aria-label="Phone" />
                <span className="text-sm">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-green-100">
                <Mail size={16} aria-label="Email" />
                <span className="text-sm">info@foresthaven.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-green-100 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-green-100 text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Social */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Policies</h4>
            <ul className="space-y-2 mb-6">
              {policies.map((policy) => (
                <li key={policy}>
                  <a
                    href="#"
                    className="text-green-100 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {policy}
                  </a>
                </li>
              ))}
            </ul>

            {/* Social Media */}
            <div>
              <h5 className="text-sm font-semibold text-white mb-3">Follow Us</h5>
              <div className="flex space-x-4">
                {socialMedia.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="text-green-100 hover:text-white transition-colors duration-200"
                    aria-label={social.name}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-green-800 mt-8 pt-8">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-semibold text-white mb-2">Stay Connected</h4>
            <p className="text-green-100 mb-4">
              Subscribe to our newsletter for special offers and forest getaway inspiration.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-green-800 text-white placeholder-green-300 border border-green-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-800 mt-8 pt-6 text-center">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
            <p className="text-green-100 text-sm">
              © 2024 Forest Haven Resort. All rights reserved.
            </p>
            <p className="text-green-100 text-sm">
              Designed with love for nature enthusiasts
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}