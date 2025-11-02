'use client';

import { 
  Coffee, 
  Utensils, 
  Wine, 
  Flame,
  Clock,
  Star,
  Leaf,
  Heart,
  ArrowRight
} from 'lucide-react';

const restaurants = [
  {
    name: 'The Forest Table',
    type: 'Fine Dining',
    cuisine: 'Farm-to-Table',
    hours: '6:00 PM - 10:00 PM',
    description: 'Elegant dining featuring locally sourced ingredients and seasonal menus',
    specialties: ['Wild Game', 'Seasonal Vegetables', 'Craft Cocktails'],
    dress: 'Smart Casual',
    reservations: 'Required',
    rating: 5,
    highlight: true
  },
  {
    name: 'Lakeside Grill',
    type: 'Casual Dining',
    cuisine: 'American Grill',
    hours: '12:00 PM - 9:00 PM',
    description: 'Relaxed waterfront dining with stunning lake views',
    specialties: ['Fresh Trout', 'BBQ Ribs', 'Local Beer'],
    dress: 'Casual',
    reservations: 'Recommended',
    rating: 4
  },
  {
    name: 'Sunrise Café',
    type: 'Café & Bakery',
    cuisine: 'Light Fare',
    hours: '6:00 AM - 3:00 PM',
    description: 'Fresh pastries, artisan coffee, and healthy breakfast options',
    specialties: ['Artisan Coffee', 'Fresh Pastries', 'Smoothie Bowls'],
    dress: 'Casual',
    reservations: 'Walk-in',
    rating: 4
  },
  {
    name: 'Campfire Kitchen',
    type: 'Outdoor Experience',
    cuisine: 'BBQ & S&apos;mores',
    hours: '7:00 PM - 10:00 PM',
    description: 'Authentic outdoor cooking experience around the campfire',
    specialties: ['BBQ Platters', 'S&apos;mores Bar', 'Hot Cocoa'],
    dress: 'Outdoor Wear',
    reservations: 'Group Bookings',
    rating: 5
  }
];

const specialDining = [
  {
    name: 'Chef&apos;s Table Experience',
    description: 'Intimate 6-course tasting menu with wine pairings',
    icon: Utensils,
    price: 'From $125/person',
    duration: '3 hours',
    availability: 'Friday & Saturday'
  },
  {
    name: 'Wine & Forest Walk',
    description: 'Guided forest walk with wine tastings at scenic stops',
    icon: Wine,
    price: 'From $85/person',
    duration: '2.5 hours',
    availability: 'Daily (Weather Permitting)'
  },
  {
    name: 'Sunrise Yoga & Breakfast',
    description: 'Morning yoga session followed by healthy breakfast',
    icon: Heart,
    price: 'From $65/person',
    duration: '2 hours',
    availability: 'Daily'
  }
];

export default function Dining() {
  return (
    <section id="dining" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Culinary <span className="text-green-600">Excellence</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Savor exceptional cuisine crafted from the finest local ingredients. 
            From fine dining to casual lakeside meals, every bite tells a story 
            of our commitment to culinary excellence.
          </p>
        </div>

        {/* Restaurant Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {restaurants.map((restaurant, index) => (
            <div 
              key={index}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow ${
                restaurant.highlight ? 'ring-2 ring-green-200' : ''
              }`}
            >
              {/* Image placeholder with gradient */}
              <div className="h-48 bg-gradient-to-br from-amber-400 to-orange-600 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 text-gray-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {restaurant.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="flex items-center space-x-1 bg-white/90 px-2 py-1 rounded-full">
                    {[...Array(restaurant.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" aria-label="Star" />
                    ))}
                  </div>
                </div>
                {restaurant.highlight && (
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Award Winner
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {restaurant.name}
                  </h3>
                  <span className="text-green-600 font-semibold text-sm">
                    {restaurant.cuisine}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">{restaurant.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" aria-label="Hours" />
                    <span>{restaurant.hours}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Utensils className="w-4 h-4 text-gray-400" aria-label="Dress code" />
                    <span>{restaurant.dress}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.specialties.map((specialty, i) => (
                      <span key={i} className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    Reservations: {restaurant.reservations}
                  </span>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                    View Menu
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Dining Experiences */}
        <div className="bg-green-900 rounded-3xl p-8 md:p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Special Dining Experiences
            </h3>
            <p className="text-green-100 text-lg max-w-2xl mx-auto">
              Elevate your culinary journey with our exclusive dining experiences 
              that combine exceptional food with unforgettable moments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specialDining.map((experience, index) => {
              const IconComponent = experience.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8" aria-label={experience.name} />
                  </div>
                  <h4 className="text-xl font-bold mb-3">{experience.name}</h4>
                  <p className="text-green-100 mb-4">{experience.description}</p>
                  <div className="space-y-2 text-sm">
                    <div className="text-green-200">{experience.price}</div>
                    <div className="text-green-200">Duration: {experience.duration}</div>
                    <div className="text-green-200">Available: {experience.availability}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button className="bg-white text-green-900 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition-colors inline-flex items-center space-x-2">
              <span>Book Dining Experience</span>
              <ArrowRight className="w-4 h-4" aria-label="Arrow right" />
            </button>
          </div>
        </div>

        {/* Sustainability Message */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <Leaf className="w-8 h-8 text-green-600" aria-label="Sustainability" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Sustainably Sourced
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We partner with local farms and producers to bring you the freshest ingredients 
            while supporting our community and minimizing our environmental impact.
          </p>
        </div>
      </div>
    </section>
  );
}