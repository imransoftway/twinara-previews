import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin,
  Leaf,
  Award,
  Clock
} from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Accommodations', href: '#accommodations' },
    { name: 'Activities', href: '#activities' },
    { name: 'Dining', href: '#dining' },
    { name: 'Contact', href: '#contact' }
  ]

  const policies = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cancellation Policy', href: '#' },
    { name: 'Sustainability', href: '#' }
  ]

  const awards = [
    'Green Hotel Award 2023',
    'Best Forest Resort 2022',
    'Eco-Tourism Excellence'
  ]

  return (
    <footer className="bg-gradient-to-br from-green-900 to-green-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="w-8 h-8 text-green-300" aria-label="Forest Haven Resort logo" />
              <h3 className="text-2xl font-bold">Forest Haven Resort</h3>
            </div>
            <p className="text-green-100 mb-6 leading-relaxed">
              Your gateway to nature&apos;s tranquility. Experience luxury accommodations, 
              world-class dining, and unforgettable adventures in our pristine forest setting.
            </p>
            
            {/* Awards */}
            <div className="space-y-2">
              <h4 className="font-semibold text-green-200 flex items-center space-x-2">
                <Award className="w-4 h-4" aria-label="Awards" />
                <span>Recent Awards</span>
              </h4>
              {awards.map((award, index) => (
                <div key={index} className="text-sm text-green-200">
                  • {award}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-200">Quick Links</h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-green-100 hover:text-white transition-colors duration-200 hover:pl-2 transition-all"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Policies & Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-200">Policies & Info</h4>
            <nav className="space-y-3 mb-6">
              {policies.map((policy) => (
                <a
                  key={policy.name}
                  href={policy.href}
                  className="block text-green-100 hover:text-white transition-colors duration-200 hover:pl-2 transition-all"
                >
                  {policy.name}
                </a>
              ))}
            </nav>
            
            {/* Operating Hours */}
            <div>
              <h5 className="font-semibold text-green-200 mb-2 flex items-center space-x-2">
                <Clock className="w-4 h-4" aria-label="Hours" />
                <span>Reception Hours</span>
              </h5>
              <div className="text-sm text-green-100 space-y-1">
                <div>24/7 Front Desk</div>
                <div>Concierge: 7 AM - 11 PM</div>
              </div>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-200">Stay Connected</h4>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3 text-green-100">
                <Phone className="w-4 h-4 flex-shrink-0" aria-label="Phone" />
                <span className="text-sm">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-green-100">
                <Mail className="w-4 h-4 flex-shrink-0" aria-label="Email" />
                <span className="text-sm">info@foresthaven.com</span>
              </div>
              <div className="flex items-start space-x-3 text-green-100">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" aria-label="Address" />
                <div className="text-sm">
                  <div>1234 Forest Trail Road</div>
                  <div>Pine Valley, State 12345</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h5 className="font-semibold text-green-200 mb-3">Follow Us</h5>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors duration-200"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-green-700 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-green-200 text-sm">
              © {currentYear} Forest Haven Resort. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-green-200">
              <span>Certified Eco-Friendly</span>
              <div className="w-px h-4 bg-green-700"></div>
              <span>Family Owned Since 1998</span>
              <div className="w-px h-4 bg-green-700"></div>
              <span>Carbon Neutral Resort</span>
            </div>
          </div>

          {/* Environmental Commitment */}
          <div className="mt-6 pt-6 border-t border-green-700/50 text-center">
            <p className="text-green-200 text-sm max-w-2xl mx-auto">
              Committed to preserving our forest home for future generations. 
              100% renewable energy • Zero waste to landfill • Native species conservation
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}