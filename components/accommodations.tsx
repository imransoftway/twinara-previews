import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Bed, Users, Wifi, Coffee, TreePine, Star } from 'lucide-react'

export function Accommodations() {
  const rooms = [
    {
      id: 1,
      name: 'Forest View Suite',
      description: 'Spacious suite with panoramic forest views and private balcony',
      price: '$299',
      capacity: '2 guests',
      size: '450 sq ft',
      amenities: ['King bed', 'Private balcony', 'Forest views', 'Mini bar'],
      rating: 4.9,
      image: 'bg-gradient-to-br from-green-600 to-green-800'
    },
    {
      id: 2,
      name: 'Treetop Villa',
      description: 'Elevated villa nestled among the treetops for ultimate privacy',
      price: '$499',
      capacity: '4 guests',
      size: '750 sq ft',
      amenities: ['2 bedrooms', 'Treetop deck', 'Fireplace', 'Kitchenette'],
      rating: 5.0,
      image: 'bg-gradient-to-br from-emerald-600 to-emerald-800'
    },
    {
      id: 3,
      name: 'Woodland Cabin',
      description: 'Rustic cabin with modern amenities in a secluded forest clearing',
      price: '$199',
      capacity: '3 guests',
      size: '350 sq ft',
      amenities: ['Queen bed + sofa', 'Fire pit', 'Nature trails', 'Outdoor shower'],
      rating: 4.8,
      image: 'bg-gradient-to-br from-green-700 to-green-900'
    }
  ]

  return (
    <section id="accommodations" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Forest Accommodations
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully crafted accommodations, each designed to immerse 
            you in the natural beauty of the forest while providing luxurious comfort.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Card key={room.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-0 shadow-lg">
              {/* Image placeholder with gradient */}
              <div className={`h-48 ${room.image} relative`}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" aria-label="Rating" />
                    <span className="text-sm font-medium">{room.rating}</span>
                  </div>
                </div>
              </div>

              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl">{room.name}</CardTitle>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-700">{room.price}</div>
                    <div className="text-sm text-gray-500">per night</div>
                  </div>
                </div>
                <CardDescription className="text-gray-600">
                  {room.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                {/* Room details */}
                <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" aria-label="Capacity" />
                    <span>{room.capacity}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Bed className="w-4 h-4" aria-label="Room size" />
                    <span>{room.size}</span>
                  </div>
                </div>

                {/* Amenities */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Amenities</h4>
                  <div className="grid grid-cols-2 gap-1">
                    {room.amenities.map((amenity, index) => (
                      <div key={index} className="text-sm text-gray-600 flex items-center space-x-1">
                        <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button className="w-full bg-green-700 hover:bg-green-800">
                  Reserve Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-16 bg-green-50 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">All Accommodations Include</h3>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Wifi className="w-6 h-6 text-green-700" aria-label="WiFi" />
              </div>
              <h4 className="font-semibold mb-1">Free WiFi</h4>
              <p className="text-sm text-gray-600">High-speed internet throughout</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Coffee className="w-6 h-6 text-green-700" aria-label="Breakfast" />
              </div>
              <h4 className="font-semibold mb-1">Daily Breakfast</h4>
              <p className="text-sm text-gray-600">Farm-to-table morning meals</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <TreePine className="w-6 h-6 text-green-700" aria-label="Nature access" />
              </div>
              <h4 className="font-semibold mb-1">Trail Access</h4>
              <p className="text-sm text-gray-600">Private hiking trails</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-green-700" aria-label="Concierge" />
              </div>
              <h4 className="font-semibold mb-1">Concierge Service</h4>
              <p className="text-sm text-gray-600">24/7 guest assistance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}