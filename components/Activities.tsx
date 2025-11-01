'use client'

import { useState } from 'react'

export default function Activities() {
  const [activeCategory, setActiveCategory] = useState('adventure')

  const categories = {
    adventure: {
      title: "Adventure Activities",
      activities: [
        { name: "Forest Hiking", description: "Guided trails through ancient forests", icon: "🥾" },
        { name: "Tree Climbing", description: "Professional canopy climbing experiences", icon: "🧗" },
        { name: "Mountain Biking", description: "Scenic trails for all skill levels", icon: "🚵" },
        { name: "Rock Climbing", description: "Natural rock formations and climbing walls", icon: "🧗‍♀️" }
      ]
    },
    water: {
      title: "Water Activities",
      activities: [
        { name: "River Rafting", description: "Exciting rapids and calm water sections", icon: "🚣" },
        { name: "Kayaking", description: "Peaceful paddling on crystal-clear waters", icon: "🛶" },
        { name: "Fishing", description: "Catch and release in pristine mountain streams", icon: "🎣" },
        { name: "Swimming", description: "Natural pools and heated outdoor pool", icon: "🏊" }
      ]
    },
    wellness: {
      title: "Wellness & Relaxation",
      activities: [
        { name: "Forest Yoga", description: "Mindful practice surrounded by nature", icon: "🧘" },
        { name: "Meditation", description: "Guided sessions in peaceful settings", icon: "🙏" },
        { name: "Spa Treatments", description: "Natural therapies using forest botanicals", icon: "💆" },
        { name: "Stargazing", description: "Astronomy sessions under dark skies", icon: "⭐" }
      ]
    },
    family: {
      title: "Family Fun",
      activities: [
        { name: "Nature Walks", description: "Easy trails perfect for families", icon: "👨‍👩‍👧‍👦" },
        { name: "Wildlife Watching", description: "Spot local animals in their habitat", icon: "🦌" },
        { name: "Campfire Stories", description: "Evening entertainment under the stars", icon: "🔥" },
        { name: "Arts & Crafts", description: "Create with natural materials", icon: "🎨" }
      ]
    }
  }

  return (
    <section id="activities" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Forest Adventures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover endless possibilities for adventure, relaxation, and connection with nature
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center mb-12 gap-2">
          {Object.entries(categories).map(([key, category]) => (
            <button
              key={key}
              className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                activeCategory === key
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setActiveCategory(key)}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories[activeCategory as keyof typeof categories].activities.map((activity, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {activity.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{activity.name}</h3>
              <p className="text-gray-600 mb-4">{activity.description}</p>
              <button className="text-green-600 font-semibold hover:text-green-700 transition-colors">
                Learn More →
              </button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-green-600 text-white rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready for Your Forest Adventure?
            </h3>
            <p className="text-lg mb-6">
              Book your stay and get access to all our activities and guided experiences
            </p>
            <button className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Plan Your Adventure
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}