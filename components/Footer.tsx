import { TreePine, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Accommodations', href: '#accommodations' },
    { name: 'Activities', href: '#activities' },
    { name: 'Dining', href: '#dining' },
    { name: 'Contact', href: '#contact' },
    { name: 'Reservations', href: '#contact' }
  ];

  const services = [
    { name: 'Spa & Wellness', href: '#' },
    { name: 'Wedding Venues', href: '#' },
    { name: 'Corporate Retreats', href: '#' },
    { name: 'Adventure Tours', href: '#' },
    { name: 'Photography Tours', href: '#' },
    { name: 'Seasonal Packages', href: '#' }
  ];

  const policies = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cancellation Policy', href: '#' },
    { name: 'Accessibility', href: '#' },
    { name: 'Sustainability', href: '#' },
    { name: 'Pet Policy', href: '#' }
  ];

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'YouTube', href: '#', icon: Youtube }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <TreePine size={32} className="text-green-400" aria-label="Forest Resort" />
              <h3 className="text-2xl font-bold">Forest Resort</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your gateway to nature&apos;s paradise. Experience luxury accommodations, 
              world-class dining, and unforgettable adventures in the heart of pristine wilderness.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-green-400" aria-label="Phone" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-green-400" aria-label="Email" />
                <span className="text-gray-300">info@forestresort.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-green-400 mt-1" aria-label="Location" />
                <div className="text-gray-300">
                  <div>123 Forest Trail</div>
                  <div>Mountain View, CA 94041</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-green-400 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-gray-300 hover:text-green-400 transition-colors duration-300"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Stay Connected</h4>
            <p className="text-gray-300 mb-4">
              Subscribe to receive updates on special offers and seasonal packages.
            </p>
            
            {/* Newsletter Signup */}
            <div className="mb-6">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                />
                <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-r-lg transition-colors duration-300">
                  <Mail size={20} aria-label="Subscribe" />
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h5 className="text-sm font-semibold mb-3 text-gray-400">Follow Us</h5>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors duration-300"
                    aria-label={social.name}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Forest Resort. All rights reserved.
            </div>

            {/* Policy Links */}
            <div className="flex flex-wrap justify-center lg:justify-end gap-6">
              {policies.map((policy, index) => (
                <a
                  key={index}
                  href={policy.href}
                  className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-300"
                >
                  {policy.name}
                </a>
              ))}
            </div>
          </div>

          {/* Awards & Certifications */}
          <div className="mt-8 text-center">
            <div className="flex flex-wrap justify-center items-center gap-8 text-gray-500 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-green-600 rounded-full"></div>
                <span>Eco-Certified Resort</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-blue-600 rounded-full"></div>
                <span>TripAdvisor Excellence</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
                <span>AAA Four Diamond</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}