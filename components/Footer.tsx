'use client';

import { 
  TreePine, 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Heart,
  ArrowUp
} from 'lucide-react';

const footerLinks = {
  resort: [
    'About Us',
    'Our Story',
    'Sustainability',
    'Awards & Recognition',
    'Careers',
    'Press Room'
  ],
  stay: [
    'Accommodations',
    'Packages & Deals',
    'Group Bookings',
    'Wedding Venues',
    'Corporate Events',
    'Gift Certificates'
  ],
  experience: [
    'Activities & Adventures',
    'Dining Options',
    'Spa Services',
    'Seasonal Events',
    'Photo Gallery',
    'Guest Reviews'
  ],
  support: [
    'Contact Us',
    'Reservation Help',
    'Cancellation Policy',
    'Pet Policy',
    'Accessibility',
    'FAQ'
  ]
};

const socialLinks = [
  { icon: Facebook, name: 'Facebook', href: '#' },
  { icon: Twitter, name: 'Twitter', href: '#' },
  { icon: Instagram, name: 'Instagram', href: '#' },
  { icon: Youtube, name: 'YouTube', href: '#' }
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-green-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <TreePine className="w-10 h-10 text-green-400" aria-label="Pine Valley Resort Logo" />
              <div>
                <h3 className="text-2xl font-bold">Pine Valley Resort</h3>
                <p className="text-green-300 text-sm">Nature&apos;s Paradise</p>
              </div>
            </div>
            
            <p className="text-green-100 mb-6 leading-relaxed">
              Escape to our luxury forest retreat where ancient trees meet modern comfort. 
              Create unforgettable memories in the heart of nature&apos;s sanctuary.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-green-400 flex-shrink-0" aria-label="Address" />
                <span className="text-sm text-green-100">1234 Pine Valley Road, Mountain State, MS 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-green-400 flex-shrink-0" aria-label="Phone" />
                <span className="text-sm text-green-100">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-green-400 flex-shrink-0" aria-label="Email" />
                <span className="text-sm text-green-100">info@pinevalleyresort.com</span>
              </div>
            </div>
          </div>

          {/* Resort Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Resort</h4>
            <ul className="space-y-2">
              {footerLinks.resort.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-green-100 hover:text-white transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Your Stay</h4>
            <ul className="space-y-2">
              {footerLinks.stay.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-green-100 hover:text-white transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Experience Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Experiences</h4>
            <ul className="space-y-2">
              {footerLinks.experience.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-green-100 hover:text-white transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-green-100 hover:text-white transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-green-700">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-2xl font-bold mb-2">Stay Connected</h4>
              <p className="text-green-100">
                Get the latest news, special offers, and seasonal updates from Pine Valley Resort.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg bg-green-800 border border-green-600 text-white placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-8 pt-8 border-t border-green-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-4 mb-4 md:mb-0">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-green-700 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors"
                    aria-label={`Follow us on ${social.name}`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
            
            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-green-300 hover:text-white transition-colors"
            >
              <span className="text-sm">Back to Top</span>
              <ArrowUp className="w-4 h-4" aria-label="Back to top" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-green-950 border-t border-green-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-green-200">
            <div className="flex items-center space-x-1 mb-2 md:mb-0">
              <span>© 2024 Pine Valley Resort. Made with</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" aria-label="love" />
              <span>for nature lovers.</span>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}