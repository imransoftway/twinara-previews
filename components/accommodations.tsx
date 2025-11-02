import { Wifi, Car, Coffee, Wind } from 'lucide-react'

export default function Accommodations() {
  const accommodations = [
    {
      title: 'Forest Cabin',
      description: 'Cozy wooden cabin surrounded by towering pines, perfect for couples seeking intimacy with nature.',
      price: '$299/night',
      features: ['2 Guests', 'King Bed', 'Fireplace', 'Private Deck'],
      image: 'cabin'
    },
    {
      title: 'Luxury Tree House',
      description: 'Elevated experience with panoramic forest views and premium amenities.',
      price: '$459/night',
      features: ['4 Guests', '2 Bedrooms', 'Skylight', 'Balcony'],
      image: 'treehouse'
    },
    {
      title: 'Family Lodge',
      description: 'Spacious lodge with multiple bedrooms, ideal for family gatherings.',
      price: '$649/night',
      features: ['8 Guests', '3 Bedrooms', 'Kitchen', 'Living Room'],
      image: 'lodge'
    }
  ]

  const amenities = [
    { icon: Wifi, name: 'Free WiFi' },
    { icon: Car, name: 'Parking' },
    { icon: Coffee, name: 'Coffee Bar' },
    { icon: Wind, name: 'Air Conditioning' }
  ]

  return (
    <section id="accommodations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Luxurious Forest Accommodations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully designed accommodations, each offering a unique way to experience the beauty of the forest.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {accommodations.map((room, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className={`h-64 bg-gradient-to-br ${
                room.image === 'cabin' ? 'from-green-600 to-green-800' :
                room.image === 'treehouse' ? 'from-green-500 to-green-700' :
                'from-green-700 to-green-900'
              }`}>
                <div className="h-full flex items-center justify-center text-white text-lg font-semibold">
                  {room.title} Image
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">{room.title}</h3>
                  <span className="text-2xl font-bold text-green-600">{room.price}</span>
                </div>
                <p className="text-gray-600 mb-4">{room.description}</p>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {room.features.map((feature, idx) => (
                    <span key={idx} className="text-sm text-gray-500">• {feature}</span>
                  ))}
                </div>
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Amenities */}
        <div className="bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">All Accommodations Include</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {amenities.map((amenity, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <amenity.icon className="w-8 h-8 text-green-600 mb-2" aria-label={amenity.name} />
                <span className="text-gray-700 font-medium">{amenity.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}