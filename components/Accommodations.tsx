'use client';

import { Wifi, Car, Coffee, Trees, Users, Bed } from 'lucide-react';

export default function Accommodations() {
  const accommodations = [
    {
      name: 'Forest Cabin',
      description: 'Cozy wooden cabins nestled among towering pines, perfect for couples seeking privacy and tranquility.',
      price: '$180/night',
      capacity: '2 guests',
      beds: '1 King Bed',
      image: 'bg-gradient-to-br from-amber-100 to-amber-200',
      features: ['Private deck', 'Fireplace', 'Forest view', 'Kitchenette']
    },
    {
      name: 'Treehouse Suite',
      description: 'Elevated luxury accommodations with panoramic forest canopy views and modern amenities.',
      price: '$280/night',
      capacity: '4 guests',
      beds: '2 Queen Beds',
      image: 'bg-gradient-to-br from-green-100 to-green-200',
      features: ['Suspended walkway', 'Panoramic windows', 'Private balcony', 'Luxury bath']
    },
    {
      name: 'Family Lodge',
      description: 'Spacious lodges designed for families, featuring multiple bedrooms and common areas.',
      price: '$350/night',
      capacity: '6 guests',
      beds: '3 Bedrooms',
      image: 'bg-gradient-to-br from-emerald-100 to-emerald-200',
      features: ['Full kitchen', 'Game room', 'Multiple bathrooms', 'Large deck']
    },
    {
      name: 'Luxury Villa',
      description: 'Premium villas with private gardens, hot tubs, and exclusive access to resort amenities.',
      price: '$450/night',
      capacity: '8 guests',
      beds: '4 Bedrooms',
      image: 'bg-gradient-to-br from-teal-100 to-teal-200',
      features: ['Private hot tub', 'Garden view', 'Butler service', 'Premium amenities']
    }
  ];

  const amenities = [
    { icon: Wifi, name: 'Free WiFi' },
    { icon: Car, name: 'Parking' },
    { icon: Coffee, name: 'Coffee Bar' },
    { icon: Trees, name: 'Nature Trails' }
  ];

  return (
    <section id="accommodations" className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
            Forest Accommodations
          </h2>
          <p className="text-xl text-green-700 max-w-3xl mx-auto">
            Choose from our carefully designed accommodations, each offering a unique way to experience the forest while enjoying modern comfort and luxury.
          </p>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {amenities.map((amenity) => (
            <div key={amenity.name} className="flex items-center space-x-2 text-green-700">
              <amenity.icon size={24} aria-label={amenity.name} />
              <span className="font-medium">{amenity.name}</span>
            </div>
          ))}
        </div>

        {/* Accommodation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {accommodations.map((accommodation) => (
            <div key={accommodation.name} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Image placeholder with gradient */}
              <div className={`h-64 ${accommodation.image} flex items-center justify-center`}>
                <div className="text-center">
                  <Trees size={48} className="text-green-600 mx-auto mb-2" aria-label="Forest accommodation" />
                  <p className="text-green-700 font-semibold">{accommodation.name}</p>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-green-900">{accommodation.name}</h3>
                  <span className="text-2xl font-bold text-emerald-600">{accommodation.price}</span>
                </div>
                
                <p className="text-green-700 mb-4 leading-relaxed">{accommodation.description}</p>
                
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-green-600">
                  <div className="flex items-center space-x-1">
                    <Users size={16} aria-label="Capacity" />
                    <span>{accommodation.capacity}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Bed size={16} aria-label="Beds" />
                    <span>{accommodation.beds}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-green-900 mb-2">Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {accommodation.features.map((feature) => (
                      <span key={feature} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}