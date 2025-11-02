'use client';

import { ChefHat, Coffee, Wine, Utensils } from 'lucide-react';

export default function Dining() {
  const restaurants = [
    {
      name: "The Forest Table",
      type: "Fine Dining",
      description: "Award-winning restaurant featuring locally sourced ingredients and seasonal menus inspired by forest flavors.",
      image: "bg-gradient-to-br from-amber-600 to-orange-700",
      hours: "6:00 PM - 10:00 PM",
      icon: ChefHat,
      specialties: ["Farm-to-Table", "Wine Pairing", "Seasonal Menu"]
    },
    {
      name: "Treetop Café",
      type: "Casual Dining",
      description: "All-day dining with panoramic forest views, serving hearty breakfasts, fresh salads, and comfort food classics.",
      image: "bg-gradient-to-br from-green-500 to-emerald-600",
      hours: "7:00 AM - 9:00 PM",
      icon: Coffee,
      specialties: ["Fresh Pastries", "Local Coffee", "Healthy Options"]
    },
    {
      name: "The Lodge Bar",
      type: "Bar & Lounge",
      description: "Cozy fireside lounge offering craft cocktails, local wines, and small plates in a rustic atmosphere.",
      image: "bg-gradient-to-br from-red-600 to-rose-700",
      hours: "4:00 PM - 12:00 AM",
      icon: Wine,
      specialties: ["Craft Cocktails", "Local Wines", "Artisan Cheeses"]
    }
  ];

  const specialFeatures = [
    {
      icon: Utensils,
      title: "Private Dining",
      description: "Exclusive dining experiences for special occasions with personalized menus and dedicated service."
    },
    {
      icon: Coffee,
      title: "In-Room Dining",
      description: "24-hour room service featuring selections from all our restaurants delivered to your accommodation."
    },
    {
      icon: ChefHat,
      title: "Cooking Classes",
      description: "Learn from our executive chef with hands-on classes featuring local ingredients and traditional techniques."
    }
  ];

  return (
    <section id="dining" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Culinary Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Savor exceptional cuisine crafted from the finest local ingredients. 
            Our restaurants offer diverse dining experiences from casual to fine dining.
          </p>
        </div>

        {/* Main Restaurants */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {restaurants.map((restaurant, index) => {
            const IconComponent = restaurant.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className={`h-48 ${restaurant.image} flex items-center justify-center relative`}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="text-white text-center z-10">
                    <IconComponent size={48} className="mx-auto mb-2" />
                    <h3 className="text-2xl font-bold">{restaurant.name}</h3>
                    <p className="text-lg opacity-90">{restaurant.type}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{restaurant.description}</p>
                  
                  <div className="mb-4">
                    <span className="font-semibold text-green-600">Hours:</span>
                    <span className="text-gray-700 ml-2">{restaurant.hours}</span>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">Specialties:</h4>
                    <div className="flex flex-wrap gap-2">
                      {restaurant.specialties.map((specialty, idx) => (
                        <span key={idx} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                    Make Reservation
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Special Features */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">Special Dining Experiences</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {specialFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <IconComponent size={32} className="text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Taste the Forest</h3>
            <p className="text-xl mb-6 opacity-90">
              Experience our signature tasting menu featuring foraged ingredients and locally sourced delicacies.
            </p>
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Book Tasting Experience
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}