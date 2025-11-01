import { ChefHat, Leaf, Clock, Star } from 'lucide-react';

export default function Dining() {
  const restaurants = [
    {
      name: 'The Forest Table',
      type: 'Fine Dining',
      cuisine: 'Farm-to-Table',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      description: 'Elegant dining featuring locally sourced ingredients and seasonal menus',
      hours: '6:00 PM - 10:00 PM',
      rating: 4.9
    },
    {
      name: 'Treetop Café',
      type: 'Casual Dining',
      cuisine: 'International',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      description: 'Relaxed atmosphere with panoramic forest views and comfort food classics',
      hours: '7:00 AM - 9:00 PM',
      rating: 4.7
    },
    {
      name: 'Campfire Grill',
      type: 'Outdoor Dining',
      cuisine: 'BBQ & Grilled',
      image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      description: 'Outdoor grilling experience with fresh catches and premium meats',
      hours: '5:00 PM - 8:00 PM',
      rating: 4.8
    }
  ];

  const specialties = [
    {
      name: 'Wild Mushroom Risotto',
      description: 'Locally foraged mushrooms with arborio rice and truffle oil',
      price: '$32'
    },
    {
      name: 'Grilled Rainbow Trout',
      description: 'Fresh from local streams, served with seasonal vegetables',
      price: '$28'
    },
    {
      name: 'Forest Berry Tart',
      description: 'Handpicked berries in a vanilla custard with almond crust',
      price: '$14'
    },
    {
      name: 'Venison Medallions',
      description: 'Locally sourced venison with juniper berry sauce',
      price: '$38'
    }
  ];

  return (
    <section id="dining" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Forest Dining
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Savor exceptional cuisine crafted from the finest local ingredients. 
            Our restaurants offer unique dining experiences in harmony with nature.
          </p>
        </div>

        {/* Restaurants */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {restaurants.map((restaurant, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" aria-label="Rating" />
                    <span className="text-sm font-medium">{restaurant.rating}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{restaurant.name}</h3>
                  <p className="text-green-600 font-medium">{restaurant.type} • {restaurant.cuisine}</p>
                </div>

                <p className="text-gray-600 mb-4">{restaurant.description}</p>

                <div className="flex items-center mb-4">
                  <Clock className="h-4 w-4 text-gray-400 mr-2" aria-label="Hours" />
                  <span className="text-sm text-gray-500">{restaurant.hours}</span>
                </div>

                <button className="w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200">
                  Make Reservation
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Signature Dishes */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Signature Forest Specialties
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {specialties.map((dish, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-bold text-gray-900">{dish.name}</h4>
                  <span className="text-xl font-bold text-green-600">{dish.price}</span>
                </div>
                <p className="text-gray-600">{dish.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dining Features */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <ChefHat className="h-8 w-8 text-green-600" aria-label="Expert Chefs" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Expert Chefs</h4>
            <p className="text-gray-600">Award-winning culinary team with passion for local flavors</p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <Leaf className="h-8 w-8 text-green-600" aria-label="Local Ingredients" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Local Ingredients</h4>
            <p className="text-gray-600">Fresh, organic produce sourced from nearby farms and forests</p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <Star className="h-8 w-8 text-green-600" aria-label="Fine Dining" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Fine Dining</h4>
            <p className="text-gray-600">Exceptional service and memorable culinary experiences</p>
          </div>
        </div>
      </div>
    </section>
  );
}