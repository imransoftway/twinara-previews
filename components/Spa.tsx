'use client';

import { Waves, Flower, Sparkles, Heart } from 'lucide-react';

export default function Spa() {
  const treatments = [
    {
      name: "Forest Rejuvenation",
      duration: "90 minutes",
      price: "$280",
      description: "Full body massage using organic forest botanicals and essential oils, followed by a nourishing body wrap.",
      image: "bg-gradient-to-br from-green-500 to-emerald-600",
      icon: Flower
    },
    {
      name: "Mountain Stone Therapy",
      duration: "75 minutes", 
      price: "$220",
      description: "Hot stone massage with locally sourced river stones to release deep tension and restore balance.",
      image: "bg-gradient-to-br from-gray-500 to-slate-600",
      icon: Waves
    },
    {
      name: "Wilderness Facial",
      duration: "60 minutes",
      price: "$180",
      description: "Revitalizing facial treatment using natural forest extracts and mineral-rich clay from local sources.",
      image: "bg-gradient-to-br from-purple-500 to-indigo-600",
      icon: Sparkles
    },
    {
      name: "Couples Retreat",
      duration: "120 minutes",
      price: "$450",
      description: "Romantic couples massage in a private suite with champagne and chocolate-covered strawberries.",
      image: "bg-gradient-to-br from-rose-500 to-pink-600",
      icon: Heart
    }
  ];

  const facilities = [
    {
      name: "Outdoor Hot Springs",
      description: "Natural mineral hot springs surrounded by ancient pines"
    },
    {
      name: "Steam Sauna",
      description: "Cedar-lined Finnish sauna with panoramic forest views"
    },
    {
      name: "Meditation Garden", 
      description: "Tranquil garden space perfect for mindfulness and reflection"
    },
    {
      name: "Infinity Pool",
      description: "Heated pool that appears to blend into the forest landscape"
    },
    {
      name: "Fitness Center",
      description: "State-of-the-art equipment with floor-to-ceiling windows"
    },
    {
      name: "Yoga Pavilion",
      description: "Open-air pavilion for yoga classes and wellness sessions"
    }
  ];

  return (
    <section id="spa" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Spa &amp; Wellness
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Reconnect with your inner peace at our world-class spa. Experience treatments 
            inspired by nature&apos;s healing power in a serene forest setting.
          </p>
        </div>

        {/* Featured Treatments */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {treatments.map((treatment, index) => {
            const IconComponent = treatment.icon;
            return (
              <div key={index} className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
                <div className={`h-40 ${treatment.image} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                  <IconComponent size={48} className="text-white z-10 group-hover:scale-110 transition-transform" />
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{treatment.name}</h3>
                    <span className="text-2xl font-bold text-green-600">{treatment.price}</span>
                  </div>
                  
                  <p className="text-sm text-gray-500 mb-3">{treatment.duration}</p>
                  <p className="text-gray-600 mb-4">{treatment.description}</p>
                  
                  <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                    Book Treatment
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Spa Facilities */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">Wellness Facilities</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="text-lg font-bold text-gray-900 mb-2">{facility.name}</h4>
                <p className="text-gray-600">{facility.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Spa Packages */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Day Spa Package</h3>
            <p className="text-green-100 mb-6">
              Full day of relaxation including spa treatment, access to all facilities, 
              healthy lunch, and welcome amenities.
            </p>
            <div className="flex justify-between items-center mb-6">
              <span className="text-3xl font-bold">$380</span>
              <span className="text-green-200">8 hours of bliss</span>
            </div>
            <button className="w-full bg-white text-green-600 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
              Book Day Package
            </button>
          </div>
          
          <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Weekend Wellness Retreat</h3>
            <p className="text-purple-100 mb-6">
              Two-day comprehensive wellness experience with multiple treatments, 
              yoga classes, meditation sessions, and healthy gourmet meals.
            </p>
            <div className="flex justify-between items-center mb-6">
              <span className="text-3xl font-bold">$850</span>
              <span className="text-purple-200">2-day retreat</span>
            </div>
            <button className="w-full bg-white text-purple-600 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
              Book Retreat
            </button>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Unwind?</h3>
            <p className="text-xl mb-6 opacity-90">
              Let our wellness experts create a personalized spa journey tailored to your needs.
            </p>
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}