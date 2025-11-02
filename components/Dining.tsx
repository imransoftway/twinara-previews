import { Utensils, Leaf, Clock, Award } from 'lucide-react';

export default function Dining() {
  const diningOptions = [
    {
      name: 'The Forest Table',
      type: 'Fine Dining Restaurant',
      description: 'Our signature restaurant featuring locally sourced ingredients and seasonal forest flavors.',
      hours: '6:00 PM - 10:00 PM',
      specialties: ['Wild Game', 'Forest Mushrooms', 'Seasonal Vegetables', 'Artisan Breads'],
      image: 'bg-gradient-to-br from-amber-100 to-orange-200',
      award: 'Michelin Recommended'
    },
    {
      name: 'Canopy Café',
      type: 'Casual Dining',
      description: 'Light meals, coffee, and pastries with panoramic views of the forest canopy.',
      hours: '7:00 AM - 6:00 PM',
      specialties: ['Organic Coffee', 'Fresh Pastries', 'Healthy Bowls', 'Herbal Teas'],
      image: 'bg-gradient-to-br from-green-100 to-emerald-200',
      award: null
    },
    {
      name: 'Campfire Kitchen',
      type: 'Outdoor Dining',
      description: 'Traditional campfire cooking experience under the stars with guided preparation.',
      hours: '7:00 PM - 9:00 PM',
      specialties: ['BBQ Specialties', 'S&apos;mores Experience', 'Grilled Vegetables', 'Local Fish'],
      image: 'bg-gradient-to-br from-red-100 to-orange-200',
      award: 'Guest Favorite'
    }
  ];

  const features = [
    {
      icon: <Leaf className="h-6 w-6" aria-label="Organic ingredients" />,
      title: 'Farm-to-Table',
      description: 'Fresh ingredients sourced from local organic farms and our own garden.'
    },
    {
      icon: <Award className="h-6 w-6" aria-label="Award winning" />,
      title: 'Award-Winning Cuisine',
      description: 'Recognized for excellence in sustainable and innovative forest cuisine.'
    },
    {
      icon: <Utensils className="h-6 w-6" aria-label="Dietary options" />,
      title: 'Special Diets',
      description: 'Accommodating vegetarian, vegan, gluten-free, and other dietary preferences.'
    }
  ];

  return (
    <section id="dining" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Forest-to-Table Dining
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Savor exceptional cuisine inspired by the forest&apos;s bounty. Our chefs create 
            memorable dining experiences using the freshest local and seasonal ingredients.
          </p>
        </div>

        {/* Dining Options */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {diningOptions.map((restaurant, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className={`h-48 ${restaurant.image} flex items-center justify-center relative`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative z-10 text-center">
                  <Utensils className="h-12 w-12 text-white bg-white/20 backdrop-blur-sm rounded-full p-2 mx-auto mb-2" aria-label="Restaurant icon" />
                  {restaurant.award && (
                    <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {restaurant.award}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{restaurant.name}</h3>
                  <p className="text-green-600 font-medium text-sm">{restaurant.type}</p>
                </div>

                <p className="text-gray-700 mb-4">{restaurant.description}</p>

                <div className="flex items-center space-x-2 mb-4 text-sm text-gray-600">
                  <Clock className="h-4 w-4 text-green-600" aria-label="Opening hours" />
                  <span>{restaurant.hours}</span>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Specialties</h4>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.specialties.map((specialty, specialtyIndex) => (
                      <span
                        key={specialtyIndex}
                        className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-full font-semibold transition-colors">
                  Make Reservation
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <div className="text-green-600">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-green-600 text-white rounded-2xl p-8 inline-block">
            <h3 className="text-2xl font-bold mb-4">
              Private Dining Available
            </h3>
            <p className="mb-6 max-w-md">
              Create unforgettable moments with private dining experiences in secluded forest locations.
            </p>
            <button className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Plan Private Event
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}