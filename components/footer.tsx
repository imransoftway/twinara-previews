import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Accommodations', href: '#accommodations' },
    { name: 'Activities', href: '#activities' },
    { name: 'Dining', href: '#dining' },
    { name: 'Contact', href: '#contact' }
  ]

  const policies = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cancellation Policy', href: '#' },
    { name: 'Accessibility', href: '#' }
  ]

  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">Pine Valley Resort</h3>
            <p className="text-green-200 mb-6">
              Your perfect forest retreat awaits. Experience luxury in harmony with nature.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-green-300 hover:text-white transition-colors duration-200" aria-label="Facebook">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-green-300 hover:text-white transition-colors duration-200" aria-label="Instagram">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-green-300 hover:text-white transition-colors duration-200" aria-label="Twitter">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-green-200 hover:text-white transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Policies</h4>
            <ul className="space-y-2">
              {policies.map((policy) => (
                <li key={policy.name}>
                  <a href={policy.href} className="text-green-200 hover:text-white transition-colors duration-200">
                    {policy.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-green-300 mt-0.5 mr-3 flex-shrink-0" aria-label="Address" />
                <span className="text-green-200">123 Forest Trail<br />Mountain View, CA 94041</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-green-300 mr-3" aria-label="Phone" />
                <span className="text-green-200">(555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-green-300 mr-3" aria-label="Email" />
                <span className="text-green-200">info@forestresort.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-green-800 pt-8 mt-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-green-300 text-sm">
              © 2024 Pine Valley Resort. All rights reserved.
            </p>
            <p className="text-green-300 text-sm mt-4 md:mt-0">
              Designed with ❤️ for nature lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}