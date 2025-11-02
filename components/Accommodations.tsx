'use client';

import React from 'react';
import { Wifi, Coffee, TreePine, Waves, Bed, Users } from 'lucide-react';

const Accommodations: React.FC = () => {
  const accommodations = [
    {
      id: 1,
      name: 'Forest Cabin',
      description: 'Cozy wooden cabin perfect for couples seeking intimacy with nature.',
      capacity: '2 Guests',
      size: '450 sq ft',
      price: '$180/night',
      features: ['Private deck', 'Fireplace', 'Forest views', 'Hot tub'],
      amenities: [Wifi, Coffee, TreePine],
    },
    {
      id: 2,
      name: 'Lakeside Lodge',
      description: 'Spacious lodge with stunning lake views and modern amenities.',
      capacity: '4 Guests',
      size: '800 sq ft',
      price: '$280/night',
      features: ['Lake access', 'Full kitchen', 'Living area', 'Boat dock'],
      amenities: [Wifi, Coffee, Waves, Bed],
    },
    {
      id: 3,
      name: 'Family Retreat',
      description: 'Large family-friendly accommodation with multiple bedrooms.',
      capacity: '8 Guests',
      size: '1200 sq ft',
      price: '$420/night',
      features: ['3 bedrooms', 'Game room', 'BBQ area', 'Playground access'],
      amenities: [Wifi, Coffee, Users, TreePine],
    },
  ];

  return (
    <section id="accommodations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Forest Accommodations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully designed accommodations, each offering unique experiences 
            while maintaining the highest standards of comfort and sustainability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accommodations.map((room) => (
            <div key={room.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Image placeholder with gradient */}
              <div className="h-64 bg-gradient-to-br from-green-600 to-emerald-700 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-2">{room.name}</h3>
                  <div className="flex items-center space-x-4 text-green-100">
                    <span className="flex items-center space-x-1">
                      <Users className="h-4 w-4" aria-label="Capacity" />
                      <span className="text-sm">{room.capacity}</span>
                    </span>
                    <span className="text-sm">{room.size}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-600 mb-4 leading-relaxed">{room.description}</p>
                
                {/* Features */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Features</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {room.features.map((feature, index) => (
                      <span key={index} className="text-sm text-gray-600 flex items-center">
                        <span className="w-1.5 h-1.5 bg-green-600 rounded-full mr-2"></span>
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="flex items-center space-x-3 mb-4">
                  {room.amenities.map((Icon, index) => (
                    <Icon key={index} className="h-5 w-5 text-green-600" aria-label="Amenity" />
                  ))}
                </div>

                {/* Price and booking */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-2xl font-bold text-green-600">{room.price}</span>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <button className="bg-green-800 hover:bg-green-900 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 shadow-lg">
            View All Accommodations
          </button>
        </div>
      </div>
    </section>
  );
};

export default Accommodations;