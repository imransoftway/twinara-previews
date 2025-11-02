import { Clock, Users, Utensils } from 'lucide-react'

export default function Dining() {
  const restaurants = [
    {
      name: 'The Forest Table',
      type: 'Fine Dining',
      description: 'Elegant dining featuring locally-sourced ingredients and seasonal forest cuisine.',
      hours: '5:30 PM - 10:00 PM',
      capacity: '2-6 guests',
      specialties: ['Wild Game', 'Seasonal Vegetables', 'Craft Cocktails']
    },
    {
      name: 'Treetop Café',
      type: 'Casual Dining',
      description: 'All-day dining with panoramic forest views and comfort food favorites.',
      hours: '7:00 AM - 9:00 PM',
      capacity: '1-8 guests',
      specialties: ['Farm Breakfast', 'Artisan Sandwiches', 'Fresh Salads']
    },
    {
      name: 'Campfire Grill',
      type: 'Outdoor Dining',
      description: 'Rustic outdoor dining experience with grilled specialties and campfire atmosphere.',
      hours: '6:00 PM - 11:00 PM',
      capacity: '4-12 guests',
      specialties: ['BBQ Favorites', 'S\'mores Experience', 'Local Brews']
    }
  ]

  const menuHighlights = [
    {
      category: 'Signature Dishes',
      items: [
        'Pine-Smoked Salmon with Wild Rice',
        'Forest Mushroom Risotto',
        'Herb-Crusted Venison Medallions',
        'Maple Glazed Root Vegetables'
      ]
    },
    {
      category: 'Local Specialties',
      items: [
        'Foraged Berry Compote',
        'Wild Honey Glazed Duck',
        'Acorn-Fed Pork Tenderloin',
        'Seasonal Forest Soup'
      ]
    }
  ]

  return (
    <section id="dining" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Forest-to-Table Dining
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Savor exceptional cuisine crafted from the finest local ingredients, served in breathtaking natural settings.
          </p>
        </div>

        {/* Restaurants */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {restaurants.map((restaurant, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className={`h-48 bg-gradient-to-br ${
                index === 0 ? 'from-green-600 to-green-800' :
                index === 1 ? 'from-green-500 to-green-700' :
                'from-green-700 to-green-900'
              }`}>
                <div className="h-full flex items-center justify-center text-white text-lg font-semibold">
                  {restaurant.name}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">{restaurant.name}</h3>
                  <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">
                    {restaurant.type}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{restaurant.description}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-2" aria-label="Hours" />
                    {restaurant.hours}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Users className="w-4 h-4 mr-2" aria-label="Capacity" />
                    {restaurant.capacity}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.specialties.map((specialty, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200">
                  Make Reservation
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Menu Highlights */}
        <div className="bg-white rounded-xl p-8 shadow-lg">
          <div className="flex items-center justify-center mb-8">
            <Utensils className="w-8 h-8 text-green-600 mr-3" aria-label="Menu" />
            <h3 className="text-2xl font-semibold text-gray-900">Menu Highlights</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {menuHighlights.map((section, index) => (
              <div key={index}>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">{section.category}</h4>
                <ul className="space-y-2">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Special Notice */}
        <div className="bg-green-100 border border-green-200 rounded-lg p-6 mt-8">
          <p className="text-green-800 text-center">
            <strong>Special Dietary Accommodations:</strong> Our chefs are happy to accommodate vegetarian, vegan, gluten-free, and other dietary requirements. Please inform us when making your reservation.
          </p>
        </div>
      </div>
    </section>
  )
}