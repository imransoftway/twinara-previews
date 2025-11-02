import { Bed, Users, Wifi, Coffee, TreePine, Star } from 'lucide-react';

export default function Accommodations() {
  const accommodations = [
    {
      name: 'Treehouse Suite',
      price: '$350',
      rating: 4.9,
      image: 'treehouse',
      features: ['2 Bedrooms', '2-4 Guests', 'Treetop Views', 'Private Deck'],
      amenities: [
        { icon: Bed, label: 'King Bed' },
        { icon: Users, label: '4 Guests' },
        { icon: Wifi, label: 'Free WiFi' },
        { icon: Coffee, label: 'Coffee Bar' }
      ]
    },
    {
      name: 'Forest Cabin',
      price: '$280',
      rating: 4.8,
      image: 'cabin',
      features: ['1 Bedroom', '1-2 Guests', 'Fireplace', 'Forest Views'],
      amenities: [
        { icon: Bed, label: 'Queen Bed' },
        { icon: Users, label: '2 Guests' },
        { icon: TreePine, label: 'Forest View' },
        { icon: Coffee, label: 'Kitchenette' }
      ]
    },
    {
      name: 'Luxury Lodge',
      price: '$450',
      rating: 5.0,
      image: 'lodge',
      features: ['3 Bedrooms', '6-8 Guests', 'Hot Tub', 'Mountain Views'],
      amenities: [
        { icon: Bed, label: 'Multiple Beds' },
        { icon: Users, label: '8 Guests' },
        { icon: Wifi, label: 'Premium WiFi' },
        { icon: Coffee, label: 'Full Kitchen' }
      ]
    }
  ];

  return (
    <section id="accommodations" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Luxury Accommodations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully crafted accommodations, each designed to 
            provide comfort and connection with the natural world around you.
          </p>
        </div>

        {/* Accommodations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accommodations.map((accommodation, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                {/* Image */}
                <div className="relative h-64 bg-gradient-to-br from-green-400 to-green-600 overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center text-white">
                    <div className="text-center">
                      <TreePine size={60} className="mx-auto mb-2" aria-label="Accommodation" />
                      <p className="text-lg font-semibold">{accommodation.name}</p>
                    </div>
                  </div>
                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                    <Star size={14} className="text-yellow-500 fill-current" aria-label="Rating" />
                    <span className="text-sm font-semibold">{accommodation.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{accommodation.name}</h3>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">{accommodation.price}</div>
                      <div className="text-sm text-gray-500">per night</div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {accommodation.features.map((feature, featureIndex) => (
                        <span 
                          key={featureIndex}
                          className="inline-block bg-green-50 text-green-700 text-xs px-3 py-1 rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {accommodation.amenities.map((amenity, amenityIndex) => (
                      <div key={amenityIndex} className="flex items-center space-x-2 text-gray-600">
                        <amenity.icon size={16} aria-label={amenity.label} />
                        <span className="text-sm">{amenity.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300 group-hover:bg-green-700">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Need help choosing the perfect accommodation?</p>
          <button className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300">
            Contact Our Reservation Team
          </button>
        </div>
      </div>
    </section>
  );
}