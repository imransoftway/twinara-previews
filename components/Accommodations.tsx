import { Bed, Wifi, Car, Coffee, Users, Star } from 'lucide-react';

export default function Accommodations() {
  const accommodations = [
    {
      name: 'Forest Cabin',
      type: 'Rustic Luxury',
      price: '$299',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      features: ['King Bed', 'Fireplace', 'Private Deck', 'Forest Views'],
      capacity: '2 Guests',
      rating: 4.8
    },
    {
      name: 'Treehouse Suite',
      type: 'Elevated Experience',
      price: '$449',
      image: 'https://images.unsplash.com/photo-1520637836862-4d197d17c13a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
      features: ['Queen Bed', 'Canopy Views', 'Private Bathroom', 'Breakfast Included'],
      capacity: '2 Guests',
      rating: 4.9
    },
    {
      name: 'Family Lodge',
      type: 'Spacious Comfort',
      price: '$599',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80',
      features: ['2 Bedrooms', 'Full Kitchen', 'Living Area', 'Mountain Views'],
      capacity: '6 Guests',
      rating: 4.7
    },
    {
      name: 'Luxury Villa',
      type: 'Premium Experience',
      price: '$899',
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2065&q=80',
      features: ['3 Bedrooms', 'Private Hot Tub', 'Chef Service', 'Panoramic Views'],
      capacity: '8 Guests',
      rating: 5.0
    }
  ];

  const amenities = [
    { icon: Wifi, name: 'Free WiFi' },
    { icon: Car, name: 'Free Parking' },
    { icon: Coffee, name: 'Coffee Maker' },
    { icon: Bed, name: 'Premium Bedding' }
  ];

  return (
    <section id="accommodations" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Forest Accommodations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully crafted accommodations, each designed to provide 
            comfort while maintaining harmony with the natural surroundings.
          </p>
        </div>

        {/* Accommodations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          {accommodations.map((accommodation, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={accommodation.image}
                  alt={accommodation.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" aria-label="Rating" />
                    <span className="text-sm font-medium">{accommodation.rating}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{accommodation.name}</h3>
                    <p className="text-green-600 font-medium">{accommodation.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-gray-900">{accommodation.price}</p>
                    <p className="text-gray-500">per night</p>
                  </div>
                </div>

                <div className="flex items-center mb-4">
                  <Users className="h-5 w-5 text-gray-400 mr-2" aria-label="Capacity" />
                  <span className="text-gray-600">{accommodation.capacity}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {accommodation.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="text-sm text-gray-600">
                      • {feature}
                    </div>
                  ))}
                </div>

                <button className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Amenities */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            All Accommodations Include
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {amenities.map((amenity, index) => {
              const Icon = amenity.icon;
              return (
                <div key={index} className="flex items-center space-x-3">
                  <Icon className="h-6 w-6 text-green-600" aria-label={amenity.name} />
                  <span className="text-gray-700 font-medium">{amenity.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}