import { Utensils, Wine, Coffee, Leaf } from 'lucide-react';
import Image from 'next/image';

export default function Dining() {
  const restaurants = [
    {
      name: 'The Canopy',
      type: 'Fine Dining',
      description: 'Elevated cuisine featuring locally sourced ingredients and forest-inspired flavors',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop',
      hours: 'Dinner: 6:00 PM - 10:00 PM',
      specialties: ['Forest Mushroom Risotto', 'Wild Game Selection', 'Artisan Cocktails'],
    },
    {
      name: 'Lakeside Grill',
      type: 'Casual Dining',
      description: 'Relaxed outdoor dining with stunning lake views and fresh grilled specialties',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop',
      hours: 'Lunch: 12:00 PM - 3:00 PM, Dinner: 5:00 PM - 9:00 PM',
      specialties: ['Grilled Salmon', 'Farm-to-Table Salads', 'Craft Beer Selection'],
    },
    {
      name: 'Morning Mist Café',
      type: 'Café & Bakery',
      description: 'Artisanal coffee, fresh pastries, and light bites to start your forest adventure',
      image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2071&auto=format&fit=crop',
      hours: 'Daily: 6:00 AM - 11:00 AM',
      specialties: ['Forest Berry Pancakes', 'Organic Coffee', 'Homemade Granola'],
    },
  ];

  const features = [
    {
      icon: Leaf,
      title: 'Farm-to-Table',
      description: 'Fresh ingredients sourced from local farms and our own organic garden',
    },
    {
      icon: Wine,
      title: 'Curated Wine List',
      description: 'Exceptional wines from regional vineyards and international selections',
    },
    {
      icon: Coffee,
      title: 'Artisan Coffee',
      description: 'Specialty coffee roasted locally with beans from sustainable farms',
    },
    {
      icon: Utensils,
      title: 'Private Dining',
      description: 'Intimate dining experiences in secluded forest settings',
    },
  ];

  return (
    <section id="dining" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Culinary Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Savor exceptional cuisine that celebrates the bounty of the forest and local region, 
            crafted by our award-winning culinary team.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {restaurants.map((restaurant, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-48">
                <Image
                  src={restaurant.image}
                  alt={restaurant.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {restaurant.type}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{restaurant.name}</h3>
                <p className="text-gray-600 mb-4">{restaurant.description}</p>
                
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Hours</p>
                  <p className="text-sm text-gray-600">{restaurant.hours}</p>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Signature Dishes</p>
                  <div className="space-y-1">
                    {restaurant.specialties.map((specialty, idx) => (
                      <p key={idx} className="text-sm text-green-600">• {specialty}</p>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 rounded-lg font-medium transition-colors duration-200">
                  Make Reservation
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <feature.icon className="h-8 w-8 text-green-600" aria-label={feature.title} />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Special Dining Experiences */}
        <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Special Dining Experiences
              </h3>
              <p className="text-gray-600 text-lg mb-6">
                Elevate your stay with our unique dining experiences designed to connect you with nature 
                while enjoying exceptional cuisine.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Treetop Dinner</h4>
                    <p className="text-gray-600">Dine among the canopy with panoramic forest views</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Campfire Cooking</h4>
                    <p className="text-gray-600">Traditional outdoor cooking experience with our chef</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Foraging Tour & Lunch</h4>
                    <p className="text-gray-600">Learn to identify edible plants and enjoy a wild lunch</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=2074&auto=format&fit=crop"
                alt="Special dining experience"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}