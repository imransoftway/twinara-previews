import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { 
  Utensils, 
  Coffee, 
  Wine, 
  Clock,
  Star,
  ChefHat,
  Leaf,
  MapPin
} from 'lucide-react'

export function Dining() {
  const restaurants = [
    {
      id: 1,
      name: 'Canopy Restaurant',
      description: 'Fine dining featuring seasonal forest-to-table cuisine with panoramic views',
      cuisine: 'Contemporary American',
      priceRange: '$$$',
      hours: '6:00 PM - 10:00 PM',
      rating: 4.9,
      specialties: ['Wild mushroom risotto', 'Forest berry desserts', 'Local game meats'],
      image: 'bg-gradient-to-br from-amber-600 to-orange-700',
      icon: ChefHat
    },
    {
      id: 2,
      name: 'Fireside Grill',
      description: 'Casual outdoor grilling with communal fire pits and rustic atmosphere',
      cuisine: 'Grilled Specialties',
      priceRange: '$$',
      hours: '5:00 PM - 9:00 PM',
      rating: 4.7,
      specialties: ['Wood-fired steaks', 'Campfire s\'mores', 'Craft beer selection'],
      image: 'bg-gradient-to-br from-red-600 to-red-800',
      icon: Utensils
    },
    {
      id: 3,
      name: 'Morning Meadow Café',
      description: 'Light breakfast and coffee in a sunny meadow setting with fresh pastries',
      cuisine: 'Café & Bakery',
      priceRange: '$',
      hours: '7:00 AM - 11:00 AM',
      rating: 4.8,
      specialties: ['Artisan coffee', 'Fresh croissants', 'Seasonal fruit bowls'],
      image: 'bg-gradient-to-br from-yellow-500 to-orange-500',
      icon: Coffee
    },
    {
      id: 4,
      name: 'The Wine Cellar',
      description: 'Intimate wine bar featuring regional vintages and curated cheese boards',
      cuisine: 'Wine & Tapas',
      priceRange: '$$',
      hours: '4:00 PM - 11:00 PM',
      rating: 4.9,
      specialties: ['Local wines', 'Artisan cheeses', 'Small plates'],
      image: 'bg-gradient-to-br from-purple-600 to-purple-800',
      icon: Wine
    }
  ]

  const getPriceColor = (range: string) => {
    switch (range) {
      case '$': return 'text-green-700'
      case '$$': return 'text-yellow-700'
      case '$$$': return 'text-red-700'
      default: return 'text-gray-700'
    }
  }

  return (
    <section id="dining" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Forest Dining Experiences
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Savor the flavors of the forest with our carefully crafted dining options. 
            From fine dining to casual gatherings, every meal is an adventure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {restaurants.map((restaurant) => (
            <Card key={restaurant.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              {/* Restaurant header with icon */}
              <div className={`h-32 ${restaurant.image} relative flex items-center justify-center`}>
                <restaurant.icon className="w-12 h-12 text-white/90" aria-label={restaurant.name} />
                <div className="absolute inset-0 bg-black/30"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" aria-label="Rating" />
                    <span className="text-sm font-medium">{restaurant.rating}</span>
                  </div>
                </div>
              </div>

              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <CardTitle className="text-2xl mb-1">{restaurant.name}</CardTitle>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <span>{restaurant.cuisine}</span>
                      <span className={`font-bold ${getPriceColor(restaurant.priceRange)}`}>
                        {restaurant.priceRange}
                      </span>
                    </div>
                  </div>
                </div>
                <CardDescription className="text-gray-600 leading-relaxed">
                  {restaurant.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                {/* Restaurant details */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" aria-label="Hours" />
                    <span>{restaurant.hours}</span>
                  </div>

                  {/* Specialties */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-1">
                      <Leaf className="w-4 h-4 text-green-600" aria-label="Specialties" />
                      <span>Specialties</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {restaurant.specialties.map((specialty, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-green-700 hover:bg-green-800">
                  Make Reservation
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional dining information */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {/* Special dining experiences */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Special Experiences
            </h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-green-700" aria-label="Location" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Forest Picnic Experience</h4>
                  <p className="text-gray-600 text-sm">
                    Gourmet picnic baskets delivered to scenic forest locations
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ChefHat className="w-5 h-5 text-green-700" aria-label="Chef" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Chef&apos;s Table Experience</h4>
                  <p className="text-gray-600 text-sm">
                    Exclusive multi-course tasting menu with wine pairings
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Utensils className="w-5 h-5 text-green-700" aria-label="Cooking" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Foraging & Cooking Class</h4>
                  <p className="text-gray-600 text-sm">
                    Learn to identify and cook with wild forest ingredients
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Dietary accommodations */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              We Accommodate All Diets
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-gray-700">Vegetarian & Vegan Options</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-gray-700">Gluten-Free Preparations</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-gray-700">Allergen-Free Modifications</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-gray-700">Kid-Friendly Menus</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-gray-700">Local Sourcing Priority</span>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-amber-200">
              <p className="text-sm text-gray-600 text-center">
                Please inform us of any dietary restrictions when making your reservation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}