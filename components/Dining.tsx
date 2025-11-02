'use client';

import { Utensils, Coffee, Wine, Leaf } from 'lucide-react';

export default function Dining() {
  const restaurants = [
    {
      name: 'The Forest Table',
      type: 'Fine Dining',
      description: 'Our signature restaurant features farm-to-table cuisine with ingredients sourced from local organic farms and our own herb gardens.',
      cuisine: 'Contemporary American',
      hours: '6:00 PM - 10:00 PM',
      icon: Utensils,
      specialties: ['Wild Salmon', 'Forest Mushroom Risotto', 'Herb-Crusted Lamb']
    },
    {
      name: 'Sunrise Café',
      type: 'Casual Dining',
      description: 'Start your day with fresh pastries, artisan coffee, and healthy breakfast options in our bright, airy café overlooking the forest.',
      cuisine: 'Café & Bakery',
      hours: '6:00 AM - 2:00 PM',
      icon: Coffee,
      specialties: ['Forest Berry Pancakes', 'Avocado Toast', 'Specialty Lattes']
    },
    {
      name: 'The Canopy Bar',
      type: 'Bar & Lounge',
      description: 'Unwind with craft cocktails, local wines, and small plates while enjoying panoramic forest views from our elevated bar.',
      cuisine: 'Cocktails & Tapas',
      hours: '4:00 PM - 12:00 AM',
      icon: Wine,
      specialties: ['Forest Old Fashioned', 'Local Wine Selection', 'Artisan Cheese Boards']
    },
    {
      name: 'Garden Terrace',
      type: 'Outdoor Dining',
      description: 'Dine al fresco on our garden terrace, featuring grilled specialties and fresh salads made with herbs from our organic garden.',
      cuisine: 'Grill & Garden',
      hours: '11:00 AM - 9:00 PM (Seasonal)',
      icon: Leaf,
      specialties: ['Wood-Fired Pizza', 'Grilled Vegetables', 'Garden Salads']
    }
  ];

  const features = [
    'Farm-to-table ingredients',
    'Organic herb garden',
    'Local wine selection',
    'Dietary accommodations',
    'Private dining available',
    'Cooking classes offered'
  ];

  return (
    <section id="dining" className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
            Forest Dining
          </h2>
          <p className="text-xl text-green-700 max-w-3xl mx-auto">
            Savor exceptional cuisine crafted with the freshest local ingredients, complemented by stunning forest views and warm hospitality.
          </p>
        </div>

        {/* Dining Features */}
        <div className="bg-white rounded-xl p-8 mb-12 shadow-lg">
          <h3 className="text-2xl font-bold text-green-900 mb-6 text-center">Our Culinary Philosophy</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-center space-x-2 text-green-700">
                <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Restaurants Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {restaurants.map((restaurant) => (
            <div key={restaurant.name} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-emerald-600 p-3 rounded-lg mr-4">
                    <restaurant.icon size={24} className="text-white" aria-label={restaurant.name} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-green-900">{restaurant.name}</h3>
                    <p className="text-emerald-600 font-medium">{restaurant.type}</p>
                  </div>
                </div>

                <p className="text-green-700 mb-4 leading-relaxed">{restaurant.description}</p>

                <div className="space-y-2 text-sm text-green-600 mb-4">
                  <div className="flex justify-between">
                    <span className="font-medium">Cuisine:</span>
                    <span>{restaurant.cuisine}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Hours:</span>
                    <span>{restaurant.hours}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-green-900 mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.specialties.map((specialty) => (
                      <span key={specialty} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300">
                  Make Reservation
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Special Dining Experiences */}
        <div className="mt-16 bg-gradient-to-r from-green-900 to-emerald-900 rounded-2xl p-8 md:p-12">
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Special Dining Experiences
            </h3>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Create unforgettable memories with our unique dining experiences designed to celebrate special occasions.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-green-800/50 rounded-lg p-6">
                <h4 className="text-xl font-bold text-white mb-2">Forest Picnic</h4>
                <p className="text-green-100 text-sm">Gourmet basket delivered to scenic forest locations</p>
              </div>
              <div className="bg-green-800/50 rounded-lg p-6">
                <h4 className="text-xl font-bold text-white mb-2">Chef&apos;s Table</h4>
                <p className="text-green-100 text-sm">Exclusive multi-course tasting menu with wine pairings</p>
              </div>
              <div className="bg-green-800/50 rounded-lg p-6">
                <h4 className="text-xl font-bold text-white mb-2">Campfire Dinner</h4>
                <p className="text-green-100 text-sm">Traditional outdoor cooking experience under the stars</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}