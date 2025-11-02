import { TreePine, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    resort: [
      { name: 'About Us', href: '#about' },
      { name: 'Accommodations', href: '#accommodations' },
      { name: 'Activities', href: '#activities' },
      { name: 'Dining', href: '#dining' }
    ],
    services: [
      { name: 'Spa & Wellness', href: '#spa' },
      { name: 'Event Planning', href: '#events' },
      { name: 'Gift Cards', href: '#gifts' },
      { name: 'Group Bookings', href: '#groups' }
    ],
    support: [
      { name: 'Contact Us', href: '#contact' },
      { name: 'Reservations', href: '#reservations' },
      { name: 'Cancellation Policy', href: '#policy' },
      { name: 'FAQ', href: '#faq' }
    ]
  };

  const socialLinks = [
    { 
      name: 'Facebook', 
      href: 'https://facebook.com', 
      icon: <Facebook className="h-5 w-5" aria-label="Facebook page" /> 
    },
    { 
      name: 'Instagram', 
      href: 'https://instagram.com', 
      icon: <Instagram className="h-5 w-5" aria-label="Instagram profile" /> 
    },
    { 
      name: 'Twitter', 
      href: 'https://twitter.com', 
      icon: <Twitter className="h-5 w-5" aria-label="Twitter profile" /> 
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <TreePine className="h-8 w-8 text-green-400" aria-label="Forest Haven Resort logo" />
              <span className="text-xl font-bold">Forest Haven Resort</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Immerse yourself in nature&apos;s embrace at our luxury forest resort, 
              where tranquility meets adventure in the heart of the wilderness.
            </p>
            
            {/* Contact info */}
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-green-400" aria-label="Phone" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-green-400" aria-label="Email" />
                <span>info@foresthaven.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-green-400" aria-label="Location" />
                <span>123 Forest Trail, Pine Valley, MT 59718</span>
              </div>
            </div>
          </div>

          {/* Links sections */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resort</h3>
            <ul className="space-y-2">
              {footerLinks.resort.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-green-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-green-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-green-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter signup */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-2">Stay Connected</h3>
            <p className="text-gray-300 text-sm mb-4">
              Get updates on special offers, events, and forest conservation efforts.
            </p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
            <p className="text-gray-300 text-sm">
              © 2024 Forest Haven Resort. All rights reserved.
            </p>
            <div className="flex space-x-4 text-sm">
              <a href="#privacy" className="text-gray-300 hover:text-green-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-gray-300 hover:text-green-400 transition-colors">
                Terms of Service
              </a>
              <a href="#accessibility" className="text-gray-300 hover:text-green-400 transition-colors">
                Accessibility
              </a>
            </div>
          </div>

          {/* Social links */}
          <div className="flex space-x-4 mt-4 md:mt-0">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="text-gray-300 hover:text-green-400 transition-colors"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Environmental commitment */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="bg-green-900/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TreePine className="h-5 w-5 text-green-400" aria-label="Environmental commitment" />
              <span className="font-semibold text-green-400">Environmental Commitment</span>
            </div>
            <p className="text-gray-300 text-sm">
              Forest Haven Resort is committed to sustainable tourism and environmental conservation. 
              We work closely with local conservation groups to protect and preserve our natural habitat 
              for future generations.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}