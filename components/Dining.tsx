'use client';

import React from 'react';
import { 
  Coffee, 
  Utensils, 
  Wine, 
  Clock, 
  MapPin, 
  Star,
  Leaf,
  ChefHat
} from 'lucide-react';

const Dining: React.FC = () => {
  const restaurants = [
    {
      id: 1,
      name: 'The Forest Table',
      type: 'Fine Dining',
      cuisine: 'Farm-to-Table',
      description: 'Elegant dining featuring locally-sourced ingredients and seasonal menus with panoramic forest views.',
      hours: '5:00 PM - 10:00 PM',
      rating: 4.8,
      specialties: ['Grass-fed beef', 'Wild-caught salmon', 'Organic vegetables'],
      priceRange: '$$$',
    },
    {
      id: 2,
      name: 'Lakeside Café',
      type: 'Casual Dining',
      cuisine: 'American Comfort',
      description: 'Relaxed atmosphere perfect for breakfast, lunch, and light dinners with beautiful lake views.',
      hours: '7:00 AM - 9:00 PM',
      rating: 4.6,
      specialties: ['Fresh pastries', 'Artisan coffee', 'Hearty soups'],
      priceRange: '$$',
    },
    {
      id: 3,
      name: 'Campfire Grill',
      type: 'Outdoor Dining',
      cuisine: 'BBQ & Grilled',
      description: 'Open-air dining experience with wood-fired grills and traditional campfire cooking.',
      hours: '6:00 PM - 11:00 PM',
      rating: 4.7,
      specialties: ['Wood-fired pizza', 'BBQ ribs', 'S&apos;mores experience'],
      priceRange: '$$',
    },
  ];

  const menuHighlights = [
    {
      category: 'Breakfast',
      items: [
        'Forest Berry Pancakes with maple syrup',
        'Farm-fresh egg Benedict',
        'Artisan coffee blend',
      ],
    },
    {
      category: 'Dinner',
      items: [
        'Cedar-plank salmon with wild rice',
        'Grass-fed ribeye with forest mushrooms',
        'Vegetarian harvest bowl',
      ],
    },
    {
      category: 'Desserts',
      items: [
        'Chocolate lava cake with berry compote',
        'Seasonal fruit tart',
        'Traditional s&apos;mores kit',
      ],
    },
  ];

  return (
    <section id="dining" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Forest Dining
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Savor exceptional cuisine crafted from the finest local ingredients, 
            served in settings that celebrate the natural beauty around us.
          </p>
        </div>

        {/* Restaurants */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {restaurants.map((restaurant) => (
            <div key={restaurant.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Image placeholder with gradient */}
              <div className="h-48 bg-gradient-to-br from-amber-600 to-orange-700 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-4 left-4 bg-white/90 rounded-full px-3 py-1">
                  <span className="text-sm font-semibold text-gray-800">{restaurant.type}</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-1">{restaurant.name}</h3>
                  <p className="text-amber-100 text-sm">{restaurant.cuisine}</p>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-600 mb-4 leading-relaxed">{restaurant.description}</p>
                
                {/* Rating and Hours */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" aria-label="Rating" />
                    <span className="font-semibold text-gray-800">{restaurant.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Clock className="h-4 w-4" aria-label="Hours" />
                    <span className="text-sm">{restaurant.hours}</span>
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Specialties</h4>
                  <div className="space-y-1">
                    {restaurant.specialties.map((specialty, index) => (
                      <span key={index} className="text-sm text-gray-600 flex items-center">
                        <ChefHat className="h-3 w-3 text-green-600 mr-2" aria-label="Specialty" />
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price and Reservation */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-lg font-bold text-green-600">{restaurant.priceRange}</span>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-200">
                    Reserve Table
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Menu Highlights */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Menu Highlights</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our chef&apos;s signature dishes, crafted with passion and featuring the freshest local ingredients.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {menuHighlights.map((category, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-100 rounded-2xl p-6">
                  <h4 className="text-2xl font-bold text-green-800 mb-4">{category.category}</h4>
                  <ul className="space-y-3">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-gray-700 leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Sustainability Message */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 text-center">
            <div className="flex items-center justify-center mb-3">
              <Leaf className="h-6 w-6 text-green-200 mr-2" aria-label="Sustainability" />
              <h4 className="text-xl font-bold text-white">Sustainably Sourced</h4>
            </div>
            <p className="text-green-100">
              We partner with local farms and suppliers to ensure fresh, sustainable, and ethically sourced ingredients 
              that support our community and minimize our environmental impact.
            </p>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 shadow-lg mr-4">
            View Full Menus
          </button>
          <button className="border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200">
            Make Reservation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Dining;