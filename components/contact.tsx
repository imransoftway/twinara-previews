'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  Car,
  Plane,
  Train
} from 'lucide-react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    message: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    // You would typically send this to your backend
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['(555) 123-4567', 'Available 24/7'],
      link: 'tel:+15551234567'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['reservations@foresthaven.com', 'info@foresthaven.com'],
      link: 'mailto:reservations@foresthaven.com'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: ['1234 Forest Trail Road', 'Pine Valley, State 12345'],
      link: 'https://maps.google.com'
    },
    {
      icon: Clock,
      title: 'Check-in Hours',
      details: ['Check-in: 3:00 PM', 'Check-out: 11:00 AM'],
      link: null
    }
  ]

  const transportOptions = [
    {
      icon: Car,
      title: 'By Car',
      description: '2.5 hours from downtown, scenic mountain route',
      details: 'Free parking available'
    },
    {
      icon: Plane,
      title: 'By Air',
      description: 'Regional airport 45 minutes away',
      details: 'Shuttle service available'
    },
    {
      icon: Train,
      title: 'By Train',
      description: 'Mountain Express stops 30 minutes away',
      details: 'Pickup service included'
    }
  ]

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Plan Your Forest Escape
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to experience nature&apos;s tranquility? Get in touch with us to plan your 
            perfect forest getaway.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-xl border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-green-800">
                Reserve Your Stay
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-1">
                      Number of Guests
                    </label>
                    <select
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5+">5+ Guests</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="checkIn" className="block text-sm font-medium text-gray-700 mb-1">
                      Check-in Date
                    </label>
                    <input
                      type="date"
                      id="checkIn"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkOut" className="block text-sm font-medium text-gray-700 mb-1">
                      Check-out Date
                    </label>
                    <input
                      type="date"
                      id="checkOut"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Special Requests or Questions
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about dietary restrictions, special occasions, activity preferences, or any other requests..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-700 hover:bg-green-800 text-white font-medium py-3 px-6 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" aria-label="Send" />
                  <span>Send Reservation Request</span>
                </button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information & Travel */}
          <div className="space-y-8">
            {/* Contact Info */}
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-xl text-green-800">Contact Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {contactInfo.map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-green-700" aria-label={item.title} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                        {item.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-gray-600 text-sm">
                            {item.link && detailIndex === 0 ? (
                              <a href={item.link} className="hover:text-green-700 transition-colors">
                                {detail}
                              </a>
                            ) : (
                              detail
                            )}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* How to Get Here */}
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-xl text-green-800">How to Get Here</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {transportOptions.map((option, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <option.icon className="w-5 h-5 text-blue-700" aria-label={option.title} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{option.title}</h3>
                        <p className="text-gray-600 text-sm mb-1">{option.description}</p>
                        <p className="text-green-700 text-sm font-medium">{option.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Contact */}
            <div className="bg-green-700 rounded-2xl p-6 text-white text-center">
              <h3 className="text-xl font-bold mb-2">Need Immediate Assistance?</h3>
              <p className="mb-4 opacity-90">Our concierge team is available 24/7</p>
              <Button 
                variant="secondary" 
                size="lg"
                className="bg-white text-green-700 hover:bg-green-50"
              >
                Call Now: (555) 123-4567
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}