export default function Rooms() {
  const rooms = [
    {
      name: "Forest View Suite",
      description: "Luxurious suite with panoramic forest views and private balcony",
      price: "$299",
      features: ["King Size Bed", "Private Balcony", "Forest View", "Fireplace"],
      icon: "🌲"
    },
    {
      name: "Treehouse Villa",
      description: "Elevated luxury living among the treetops",
      price: "$449",
      features: ["Elevated Design", "360° Views", "Hot Tub", "Kitchenette"],
      icon: "🏡"
    },
    {
      name: "Riverside Cabin",
      description: "Cozy cabin with direct access to the crystal-clear river",
      price: "$369",
      features: ["River Access", "Outdoor Deck", "BBQ Area", "Kayak Included"],
      icon: "🏞️"
    },
    {
      name: "Eco Lodge",
      description: "Sustainable accommodation with modern eco-friendly amenities",
      price: "$249",
      features: ["Solar Powered", "Organic Garden", "Wellness Center", "Yoga Deck"],
      icon: "🌱"
    }
  ]

  return (
    <section id="rooms" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Accommodations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully designed rooms and villas, each offering a unique way to experience the forest
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {rooms.map((room, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group">
              {/* Room Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                {room.icon}
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{room.name}</h3>
                <p className="text-gray-600 mb-4">{room.description}</p>
                
                <div className="mb-4">
                  <div className="text-2xl font-bold text-green-600 mb-2">
                    {room.price}<span className="text-sm font-normal text-gray-500">/night</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-2">Features:</h4>
                  <ul className="space-y-1">
                    {room.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-gray-600 flex items-center">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors">
                  Book This Room
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}