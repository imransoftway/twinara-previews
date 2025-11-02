'use client';

import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  MessageSquare,
  Car,
  Plane,
  Train,
  CheckCircle
} from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    primary: '+1 (555) 123-4567',
    secondary: 'Toll Free: +1 (800) 555-PINE',
    description: '24/7 Reservations & Concierge'
  },
  {
    icon: Mail,
    title: 'Email',
    primary: 'reservations@pinevalleyresort.com',
    secondary: 'info@pinevalleyresort.com',
    description: 'We respond within 2 hours'
  },
  {
    icon: MapPin,
    title: 'Address',
    primary: '1234 Pine Valley Road',
    secondary: 'Mountain State, MS 12345',
    description: '2 hours from downtown'
  },
  {
    icon: Clock,
    title: 'Hours',
    primary: 'Check-in: 3:00 PM',
    secondary: 'Check-out: 11:00 AM',
    description: 'Front desk: 24/7'
  }
];

const transportOptions = [
  {
    icon: Car,
    method: 'By Car',
    time: '2 hours',
    description: 'Scenic mountain drive with GPS coordinates provided'
  },
  {
    icon: Plane,
    method: 'By Air',
    time: '45 min flight + 30 min drive',
    description: 'Mountain Regional Airport with shuttle service'
  },
  {
    icon: Train,
    method: 'By Train',
    time: '3 hours',
    description: 'Historic mountain railway with resort pickup'
  }
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in <span className="text-green-600">Touch</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to escape to nature&apos;s paradise? Contact our friendly team 
            to book your stay or get answers to any questions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Send us a Message
              </h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-colors"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-colors">
                    <option>Reservation Inquiry</option>
                    <option>Event Planning</option>
                    <option>General Information</option>
                    <option>Special Requests</option>
                    <option>Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-colors resize-vertical"
                    placeholder="Tell us about your planned stay, special requirements, or any questions you have..."
                  ></textarea>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="newsletter"
                    className="mt-1 w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                  />
                  <label htmlFor="newsletter" className="text-sm text-gray-600">
                    I&apos;d like to receive updates about special offers and resort news
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5" aria-label="Send" />
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Details */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-5 h-5 text-green-600" aria-label={info.title} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{info.title}</h4>
                        <p className="text-gray-700">{info.primary}</p>
                        <p className="text-gray-600 text-sm">{info.secondary}</p>
                        <p className="text-green-600 text-sm">{info.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Getting Here */}
            <div className="bg-green-900 rounded-2xl shadow-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-6">Getting Here</h3>
              
              <div className="space-y-4">
                {transportOptions.map((option, index) => {
                  const IconComponent = option.icon;
                  return (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-4 h-4" aria-label={option.method} />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-semibold">{option.method}</span>
                          <span className="text-green-300 text-sm">({option.time})</span>
                        </div>
                        <p className="text-green-100 text-sm">{option.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 border-t border-green-700">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-400" aria-label="Included" />
                  <span className="text-sm">Complimentary shuttle from airport</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" aria-label="Included" />
                  <span className="text-sm">GPS coordinates provided upon booking</span>
                </div>
              </div>
            </div>

            {/* Quick Response */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-3">
                <MessageSquare className="w-6 h-6 text-amber-600" aria-label="Quick response" />
                <h4 className="font-semibold text-amber-900">Quick Response</h4>
              </div>
              <p className="text-amber-800 text-sm">
                Need immediate assistance? Call our 24/7 concierge line at 
                <strong> +1 (555) 123-4567</strong> for urgent inquiries or emergencies.
              </p>
            </div>
          </div>
        </div>

        {/* Map placeholder */}
        <div className="mt-12">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Find Us in the Heart of Nature
            </h3>
            <div className="h-96 bg-gradient-to-br from-green-200 to-green-400 rounded-xl flex items-center justify-center">
              <div className="text-center text-green-800">
                <MapPin className="w-16 h-16 mx-auto mb-4" aria-label="Map location" />
                <h4 className="text-xl font-bold mb-2">Interactive Map</h4>
                <p className="text-sm">Detailed location and driving directions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}