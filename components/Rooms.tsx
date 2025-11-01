import { Wifi, Coffee, Car, Utensils } from 'lucide-react';
import Image from 'next/image';

export default function Rooms() {
  const rooms = [
    {
      id: 1,
      name: 'Forest View Suite',
      price: '$299',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop',
      features: ['Forest View', 'King Bed', 'Private Balcony', 'Fireplace'],
      amenities: ['Free WiFi', 'Room Service', 'Mini Bar', 'Spa Access'],
    },
    {
      id: 2,
      name: 'Treehouse Villa',
      price: '$459',
      image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1998&auto=format&fit=crop',
      features: ['Elevated Design', 'Panoramic Views', 'Private Deck', 'Hot Tub'],
      amenities: ['Free WiFi', '24/7 Concierge', 'Private Chef', 'Spa Access'],
    },
    {
      id: 3,
      name: 'Luxury Cabin',
      price: '$379',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop',
      features: ['Rustic Luxury', 'Stone Fireplace', 'Private Garden', 'Outdoor Shower'],
      amenities: ['Free WiFi', 'Room Service', 'Hiking Gear', 'Spa Access'],
    },
  ];

  const amenityIcons = {
    'Free WiFi': Wifi,
    'Room Service': Utensils,
    'Mini Bar': Coffee,
    'Spa Access': Car,
    '24/7 Concierge': Utensils,
    'Private Chef': Utensils,
    'Hiking Gear': Car,
  };

  return (
    <section id="rooms" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Luxury Accommodations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully designed rooms and suites, each offering a unique perspective 
            of the surrounding forest while providing ultimate comfort and luxury.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div key={room.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-64">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {room.price}/night
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{room.name}</h3>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Room Features</h4>
                  <div className="flex flex-wrap gap-2">
                    {room.features.map((feature, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Amenities</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {room.amenities.map((amenity, index) => {
                      const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons] || Coffee;
                      return (
                        <div key={index} className="flex items-center space-x-2">
                          <IconComponent className="h-4 w-4 text-green-600" aria-label={amenity} />
                          <span className="text-sm text-gray-600">{amenity}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition-colors duration-200">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Need help choosing the perfect accommodation? Our team is here to help.
          </p>
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-8 py-3 rounded-full font-medium transition-colors duration-200">
            Contact Our Concierge
          </button>
        </div>
      </div>
    </section>
  );
}