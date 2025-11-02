import { ChefHat, Coffee, Wine, Utensils, Clock, Award } from 'lucide-react';

export default function Dining() {
  const venues = [
    {
      name: 'The Forest Table',
      type: 'Fine Dining',
      description: 'Farm-to-table cuisine featuring locally sourced ingredients in an elegant treehouse setting.',
      icon: ChefHat,
      hours: '6:00 PM - 10:00 PM',
      specialty: 'Seasonal Tasting Menu',
      price: '$$$'
    },
    {
      name: 'Sunrise Café',
      type: 'Casual Dining',
      description: 'Start your day with freshly roasted coffee, artisan pastries, and healthy breakfast options.',
      icon: Coffee,
      hours: '6:00 AM - 2:00 PM',
      specialty: 'Specialty Coffee & Brunch',
      price: '$$'
    },
    {
      name: 'Fireside Lounge',
      type: 'Bar & Grill',
      description: 'Relax by the fireplace with craft cocktails, local wines, and grilled specialties.',
      icon: Wine,
      hours: '4:00 PM - 12:00 AM',
      specialty: 'Craft Cocktails & BBQ',
      price: '$$'
    }
  ];

  const specialties = [
    'Wild-caught Salmon with forest herbs',
    'Locally-sourced venison with seasonal vegetables',
    'Farm-fresh salads with edible flowers',
    'Artisan cheese board with local honey',
    'House-made pasta with forest mushrooms',
    'Signature forest berry desserts'
  ];

  return (
    <section id="dining" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Culinary Excellence
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Savor exceptional cuisine crafted from the finest local ingredients, 
            where every meal celebrates the bounty of our natural surroundings.
          </p>
        </div>

        {/* Dining Venues */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {venues.map((venue, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <venue.icon size={32} className="text-green-600" aria-label={venue.name} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{venue.name}</h3>
                <span className="inline-block bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {venue.type}
                </span>
              </div>
              
              <p className="text-gray-600 mb-6 text-center">{venue.description}</p>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock size={16} className="text-gray-400" aria-label="Hours" />
                    <span className="text-sm text-gray-600">Hours</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{venue.hours}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Award size={16} className="text-gray-400" aria-label="Specialty" />
                    <span className="text-sm text-gray-600">Specialty</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{venue.specialty}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Utensils size={16} className="text-gray-400" aria-label="Price range" />
                    <span className="text-sm text-gray-600">Price Range</span>
                  </div>
                  <span className="text-sm font-medium text-green-600">{venue.price}</span>
                </div>
              </div>

              <button className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300">
                Make Reservation
              </button>
            </div>
          ))}
        </div>

        {/* Featured Dishes */}
        <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Signature Specialties</h3>
              <p className="text-gray-600 mb-8">
                Our culinary team works closely with local farmers, foragers, and artisans 
                to create dishes that showcase the unique flavors of our region.
              </p>
              
              <div className="grid grid-cols-1 gap-4">
                {specialties.map((specialty, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">{specialty}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
                  View Full Menu
                </button>
                <button className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300">
                  Book Chef&apos;s Table
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl shadow-2xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-white">
                  <div className="text-center">
                    <ChefHat size={80} className="mx-auto mb-4" aria-label="Culinary excellence" />
                    <p className="text-xl font-semibold">Award-Winning Cuisine</p>
                  </div>
                </div>
              </div>
              
              {/* Awards Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl">
                <div className="flex items-center space-x-2">
                  <Award size={24} className="text-yellow-500" aria-label="Award" />
                  <div>
                    <div className="text-sm font-bold text-gray-900">James Beard</div>
                    <div className="text-xs text-gray-600">Nominated 2024</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wine Pairing */}
        <div className="mt-16 text-center">
          <div className="bg-green-600 rounded-2xl p-8 text-white">
            <Wine size={48} className="mx-auto mb-4" aria-label="Wine" />
            <h3 className="text-2xl font-bold mb-4">Wine & Dine Experience</h3>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              Enhance your dining experience with our sommelier&apos;s carefully curated 
              wine pairings featuring boutique wineries from the region.
            </p>
            <button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              Explore Wine Pairings
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}