import { TreePine, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Rooms & Suites', href: '#rooms' },
    { name: 'Activities', href: '#activities' },
    { name: 'Dining', href: '#dining' },
    { name: 'Contact', href: '#contact' },
  ];

  const activities = [
    { name: 'Hiking Trails', href: '#' },
    { name: 'Wildlife Tours', href: '#' },
    { name: 'Spa Services', href: '#' },
    { name: 'Adventure Packages', href: '#' },
    { name: 'Photography Workshops', href: '#' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <TreePine className="h-8 w-8 text-green-400" aria-label="Forest Resort Logo" />
              <span className="text-2xl font-bold">Forest Retreat</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Escape to nature&apos;s paradise where luxury meets wilderness. Experience the ultimate 
              forest retreat in our eco-friendly resort.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 hover:bg-green-600 p-2 rounded-full transition-colors duration-200">
                <Facebook className="h-5 w-5" aria-label="Facebook" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-green-600 p-2 rounded-full transition-colors duration-200">
                <Instagram className="h-5 w-5" aria-label="Instagram" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-green-600 p-2 rounded-full transition-colors duration-200">
                <Twitter className="h-5 w-5" aria-label="Twitter" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-green-400 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Activities */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Activities</h3>
            <ul className="space-y-2">
              {activities.map((activity) => (
                <li key={activity.name}>
                  <a 
                    href={activity.href} 
                    className="text-gray-300 hover:text-green-400 transition-colors duration-200"
                  >
                    {activity.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" aria-label="Location" />
                <div>
                  <p className="text-gray-300">1234 Forest Trail Road</p>
                  <p className="text-gray-300">Pine Valley, MT 59718</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-green-400 flex-shrink-0" aria-label="Phone" />
                <a href="tel:+15551234567" className="text-gray-300 hover:text-green-400 transition-colors duration-200">
                  (555) 123-4567
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-green-400 flex-shrink-0" aria-label="Email" />
                <a href="mailto:info@forestretreat.com" className="text-gray-300 hover:text-green-400 transition-colors duration-200">
                  info@forestretreat.com
                </a>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-semibold text-gray-300 mb-2">Office Hours</h4>
              <p className="text-sm text-gray-400">Mon-Fri: 8AM-8PM MT</p>
              <p className="text-sm text-gray-400">Sat-Sun: 9AM-6PM MT</p>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-xl font-semibold mb-2">Stay Connected</h3>
            <p className="text-gray-300 mb-4">
              Subscribe to our newsletter for exclusive offers and forest updates
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400"
              />
              <button className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-medium transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Forest Retreat. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200">
              Sustainability
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}