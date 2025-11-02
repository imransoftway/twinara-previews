'use client';

import { Wifi, Coffee, Car, Utensils, Bath, Mountain } from 'lucide-react';

export default function Accommodations() {
  const accommodations = [
    {
      name: "Forest View Suite",
      image: "bg-gradient-to-br from-emerald-400 to-green-600",
      price: "$299",
      description: "Spacious suite with panoramic forest views, private balcony, and luxury amenities.",
      amenities: ["Forest View", "Private Balcony", "King Bed", "Fireplace"],
      features: [Wifi, Coffee, Bath, Mountain]
    },
    {
      name: "Treetop Cabin",
      image: "bg-gradient-to-br from-green-500 to-emerald-700",
      price: "$399",
      description: "Elevated cabin nestled among the treetops with rustic luxury and modern comforts.",
      amenities: ["Elevated Design", "Hot Tub", "Kitchen", "Hiking Access"],
      features: [Mountain, Utensils, Bath, Coffee]
    },
    {
      name: "Lakeside Villa",
      image: "bg-gradient-to-br from-teal-400 to-green-600",
      price: "$599",
      description: "Premium villa with direct lake access, private dock, and unparalleled luxury.",
      amenities: ["Lake Access", "Private Dock", "Full Kitchen", "Spa Bath"],
      features: [Bath, Utensils, Car, Mountain]
    }
  ];

  return (
    <section id="accommodations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Luxury Accommodations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully designed accommodations, each offering a unique 
            way to experience the natural beauty of our forest resort.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accommodations.map((room, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              {/* Image placeholder with gradient */}
              <div className={`h-64 ${room.image} flex items-center justify-center`}>
                <div className="text-white text-center p-6">
                  <Mountain size={48} className="mx-auto mb-2 opacity-80" />
                  <p className="text-sm opacity-90">Beautiful {room.name} View</p>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{room.name}</h3>
                  <div className="text-right">
                    <span className="text-3xl font-bold text-green-600">{room.price}</span>
                    <p className="text-gray-500 text-sm">per night</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">{room.description}</p>
                
                {/* Features */}
                <div className="flex space-x-4 mb-6">
                  {room.features.map((Icon, idx) => (
                    <div key={idx} className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full">
                      <Icon size={20} className="text-green-600" />
                    </div>
                  ))}
                </div>
                
                {/* Amenities */}
                <div className="space-y-2 mb-6">
                  {room.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">All Accommodations Include</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <Wifi className="mx-auto mb-2 text-green-600" size={32} />
                <p className="font-semibold">Free Wi-Fi</p>
              </div>
              <div className="text-center">
                <Coffee className="mx-auto mb-2 text-green-600" size={32} />
                <p className="font-semibold">Welcome Drinks</p>
              </div>
              <div className="text-center">
                <Car className="mx-auto mb-2 text-green-600" size={32} />
                <p className="font-semibold">Free Parking</p>
              </div>
              <div className="text-center">
                <Bath className="mx-auto mb-2 text-green-600" size={32} />
                <p className="font-semibold">Luxury Amenities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}