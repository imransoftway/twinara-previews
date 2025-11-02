import { Mountain, Waves, Binoculars, Camera, TreePine, Sun, Moon, Heart } from 'lucide-react';

export default function Activities() {
  const activities = [
    {
      category: 'Adventure',
      icon: Mountain,
      color: 'from-orange-400 to-red-500',
      activities: [
        'Rock Climbing',
        'Mountain Biking',
        'Zip Lining',
        'Rappelling'
      ]
    },
    {
      category: 'Water Sports',
      icon: Waves,
      color: 'from-blue-400 to-cyan-500',
      activities: [
        'Kayaking',
        'Stand-up Paddleboarding',
        'Swimming',
        'Fishing'
      ]
    },
    {
      category: 'Wildlife',
      icon: Binoculars,
      color: 'from-green-400 to-emerald-500',
      activities: [
        'Bird Watching',
        'Wildlife Safari',
        'Nature Photography',
        'Butterfly Garden Tours'
      ]
    },
    {
      category: 'Wellness',
      icon: Heart,
      color: 'from-pink-400 to-rose-500',
      activities: [
        'Forest Yoga',
        'Meditation Retreats',
        'Spa Treatments',
        'Mindfulness Walks'
      ]
    }
  ];

  const featuredExperiences = [
    {
      title: 'Sunrise Forest Hike',
      description: 'Start your day with a guided hike through pristine trails as the forest awakens.',
      icon: Sun,
      duration: '3 hours',
      difficulty: 'Moderate',
      time: '6:00 AM'
    },
    {
      title: 'Stargazing Experience',
      description: 'Discover the wonders of the night sky with our astronomy guides and telescopes.',
      icon: Moon,
      duration: '2 hours',
      difficulty: 'Easy',
      time: '8:00 PM'
    },
    {
      title: 'Photography Workshop',
      description: 'Learn to capture the beauty of nature with professional photography instruction.',
      icon: Camera,
      duration: '4 hours',
      difficulty: 'All Levels',
      time: '10:00 AM'
    }
  ];

  return (
    <section id="activities" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Adventures Await
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From adrenaline-pumping adventures to peaceful wellness activities, 
            discover experiences that will create lasting memories.
          </p>
        </div>

        {/* Activity Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {activities.map((category, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                {/* Header with Icon */}
                <div className={`h-32 bg-gradient-to-br ${category.color} flex items-center justify-center relative overflow-hidden`}>
                  <category.icon size={48} className="text-white z-10" aria-label={category.category} />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{category.category}</h3>
                  <ul className="space-y-2">
                    {category.activities.map((activity, activityIndex) => (
                      <li key={activityIndex} className="flex items-center space-x-2 text-gray-600">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-sm">{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Experiences */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Featured Experiences</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredExperiences.map((experience, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <experience.icon size={24} className="text-green-600" aria-label={experience.title} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{experience.title}</h4>
                    <p className="text-gray-600 mb-4">{experience.description}</p>
                    
                    {/* Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
                      <div className="text-center p-2 bg-gray-50 rounded-lg">
                        <div className="text-xs text-gray-500">Duration</div>
                        <div className="text-sm font-semibold text-gray-900">{experience.duration}</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded-lg">
                        <div className="text-xs text-gray-500">Level</div>
                        <div className="text-sm font-semibold text-gray-900">{experience.difficulty}</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded-lg">
                        <div className="text-xs text-gray-500">Time</div>
                        <div className="text-sm font-semibold text-gray-900">{experience.time}</div>
                      </div>
                    </div>
                    
                    <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium transition-colors duration-300">
                      Book Experience
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 bg-green-600 rounded-2xl p-8 text-white">
          <TreePine size={48} className="mx-auto mb-4" aria-label="Adventure" />
          <h3 className="text-2xl font-bold mb-4">Ready for Your Adventure?</h3>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Our activity coordinators are here to help you plan the perfect itinerary 
            based on your interests and experience level.
          </p>
          <button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
            Plan My Activities
          </button>
        </div>
      </div>
    </section>
  );
}