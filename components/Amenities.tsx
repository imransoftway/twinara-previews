export default function Amenities() {
  const amenities = [
    {
      category: "Dining",
      items: [
        { name: "Forest View Restaurant", description: "Fine dining with locally sourced ingredients", icon: "🍽️" },
        { name: "Treehouse Café", description: "Casual dining among the canopy", icon: "☕" },
        { name: "Campfire Kitchen", description: "Outdoor cooking and BBQ facilities", icon: "🔥" },
        { name: "Room Service", description: "24/7 in-room dining available", icon: "🛎️" }
      ]
    },
    {
      category: "Wellness",
      items: [
        { name: "Forest Spa", description: "Natural treatments using local botanicals", icon: "🌿" },
        { name: "Fitness Center", description: "State-of-the-art equipment with forest views", icon: "💪" },
        { name: "Yoga Pavilion", description: "Open-air practice space", icon: "🧘" },
        { name: "Meditation Garden", description: "Peaceful spaces for reflection", icon: "🌸" }
      ]
    },
    {
      category: "Recreation",
      items: [
        { name: "Outdoor Pool", description: "Heated infinity pool with mountain views", icon: "🏊" },
        { name: "Game Room", description: "Indoor entertainment for all ages", icon: "🎮" },
        { name: "Library", description: "Cozy reading nook with nature books", icon: "📚" },
        { name: "Observatory", description: "Stargazing with professional telescopes", icon: "🔭" }
      ]
    },
    {
      category: "Services",
      items: [
        { name: "Concierge", description: "Personal assistance and local expertise", icon: "🎩" },
        { name: "Laundry Service", description: "Daily housekeeping and laundry", icon: "👕" },
        { name: "Transportation", description: "Shuttle service to nearby attractions", icon: "🚐" },
        { name: "Event Planning", description: "Weddings and corporate retreats", icon: "🎉" }
      ]
    }
  ]

  return (
    <section id="amenities" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Resort Amenities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need for a perfect forest getaway, thoughtfully designed for your comfort and enjoyment
          </p>
        </div>

        <div className="space-y-16">
          {amenities.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">
                {category.category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.items.map((item, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-4">{item.icon}</div>
                    <h4 className="text-lg font-bold text-gray-800 mb-2">{item.name}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sustainability Section */}
        <div className="mt-20 bg-green-600 text-white rounded-2xl p-8 md:p-12">
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-6">🌱 Committed to Sustainability</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div>
                <div className="text-4xl mb-3">♻️</div>
                <h4 className="font-bold mb-2">Zero Waste</h4>
                <p className="text-green-100">Comprehensive recycling and composting programs</p>
              </div>
              <div>
                <div className="text-4xl mb-3">⚡</div>
                <h4 className="font-bold mb-2">Clean Energy</h4>
                <p className="text-green-100">100% renewable energy powered facilities</p>
              </div>
              <div>
                <div className="text-4xl mb-3">🌳</div>
                <h4 className="font-bold mb-2">Conservation</h4>
                <p className="text-green-100">Active forest preservation and wildlife protection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}