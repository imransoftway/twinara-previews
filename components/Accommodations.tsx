'use client';

import { Bed, Users, Wifi, Coffee, TreePine, Waves, ArrowRight } from 'lucide-react';

const accommodations = [
  {
    name: 'Forest Cabin',
    type: 'Standard',
    guests: 2,
    beds: 1,
    price: 150,
    image: 'cabin-1',
    features: ['Private Deck', 'Forest View', 'Fireplace', 'Wi-Fi'],
    description: 'Cozy cabin nestled among towering pines, perfect for a romantic getaway.'
  },
  {
    name: 'Family Lodge',
    type: 'Premium',
    guests: 6,
    beds: 3,
    price: 280,
    image: 'lodge-1',
    features: ['Private Kitchen', 'Lake View', 'Hot Tub', 'Game Room'],
    description: 'Spacious lodge with panoramic lake views, ideal for family adventures.'
  },
  {
    name: 'Luxury Treehouse',
    type: 'Deluxe',
    guests: 4,
    beds: 2,
    price: 350,
    image: 'treehouse-1',
    features: ['Elevated Views', 'Private Bathroom', 'Breakfast Included', 'Spa Access'],
    description: 'Unique treehouse experience with unparalleled canopy views.'
  },
  {
    name: 'Lakeside Suite',
    type: 'Premium',
    guests: 4,
    beds: 2,
    price: 320,
    image: 'lakeside-1',
    features: ['Waterfront Access', 'Private Dock', 'Kayak Included', 'Mini Bar'],
    description: 'Wake up to serene lake waters right outside your window.'
  },
  {
    name: 'Mountain View Chalet',
    type: 'Deluxe',
    guests: 8,
    beds: 4,
    price: 450,
    image: 'chalet-1',
    features: ['Mountain Views', 'Full Kitchen', 'Fireplace', 'Hot Tub'],
    description: 'Elegant chalet with breathtaking mountain vistas and luxury amenities.'
  },
  {
    name: 'Glamping Tent',
    type: 'Adventure',
    guests: 2,
    beds: 1,
    price: 120,
    image: 'glamping-1',
    features: ['Canvas Shelter', 'Shared Facilities', 'Campfire Pit', 'Star Gazing'],
    description: 'Experience nature up close with all the comfort you need.'
  }
];

export default function Accommodations() {
  return (
    <section id="accommodations" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose Your <span className="text-green-600">Perfect Retreat</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From cozy cabins to luxury treehouses, find the perfect accommodation 
            for your forest escape. Each space is thoughtfully designed to blend 
            comfort with nature&apos;s beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accommodations.map((accommodation, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              {/* Image placeholder with gradient */}
              <div className="h-64 bg-gradient-to-br from-green-400 to-green-600 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {accommodation.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    ${accommodation.price}/night
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {accommodation.name}
                </h3>
                <p className="text-gray-600 mb-4">{accommodation.description}</p>

                <div className="flex items-center space-x-4 mb-4 text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" aria-label="Guests" />
                    <span className="text-sm">{accommodation.guests} guests</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Bed className="w-4 h-4" aria-label="Beds" />
                    <span className="text-sm">{accommodation.beds} bed{accommodation.beds > 1 ? 's' : ''}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {accommodation.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2">
                  <span>Book Now</span>
                  <ArrowRight className="w-4 h-4" aria-label="Arrow right" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors">
            View All Accommodations
          </button>
        </div>
      </div>
    </section>
  );
}