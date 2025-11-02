'use client';

import { Mountain, Compass, Waves, TreePine, Camera, Sun } from 'lucide-react';

export default function Activities() {
  const activities = [
    {
      icon: Mountain,
      name: 'Hiking Trails',
      description: 'Explore over 15 miles of well-maintained trails through old-growth forest, with difficulty levels for every adventurer.',
      duration: '2-6 hours',
      difficulty: 'Easy to Hard'
    },
    {
      icon: Compass,
      name: 'Guided Nature Tours',
      description: 'Join our expert naturalists for educational walks highlighting local flora, fauna, and forest ecosystem.',
      duration: '3 hours',
      difficulty: 'Easy'
    },
    {
      icon: Waves,
      name: 'Lake Activities',
      description: 'Enjoy kayaking, canoeing, fishing, or swimming in our pristine mountain lake surrounded by forest.',
      duration: '2-4 hours',
      difficulty: 'Easy to Moderate'
    },
    {
      icon: TreePine,
      name: 'Forest Yoga',
      description: 'Practice mindfulness and yoga among the trees with certified instructors in our forest clearings.',
      duration: '1.5 hours',
      difficulty: 'All Levels'
    },
    {
      icon: Camera,
      name: 'Wildlife Photography',
      description: 'Capture stunning shots of deer, birds, and forest landscapes with guidance from professional photographers.',
      duration: '4 hours',
      difficulty: 'All Levels'
    },
    {
      icon: Sun,
      name: 'Sunrise Meditation',
      description: 'Start your day with peaceful meditation sessions at scenic forest overlooks as the sun rises.',
      duration: '1 hour',
      difficulty: 'All Levels'
    }
  ];

  const experiences = [
    {
      title: 'Forest Wellness Retreat',
      description: 'Three-day immersive experience combining yoga, meditation, spa treatments, and forest bathing.',
      price: '$450/person',
      duration: '3 days'
    },
    {
      title: 'Adventure Package',
      description: 'Action-packed weekend with hiking, rock climbing, zip-lining, and water sports.',
      price: '$320/person',
      duration: '2 days'
    },
    {
      title: 'Nature Photography Workshop',
      description: 'Learn advanced photography techniques while capturing the beauty of the forest ecosystem.',
      price: '$180/person',
      duration: '1 day'
    }
  ];

  return (
    <section id="activities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
            Forest Adventures
          </h2>
          <p className="text-xl text-green-700 max-w-3xl mx-auto">
            Immerse yourself in nature with our curated selection of outdoor activities and wellness experiences designed to reconnect you with the forest.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {activities.map((activity) => (
            <div key={activity.name} className="bg-green-50 rounded-xl p-6 hover:bg-green-100 transition-colors duration-300">
              <div className="flex items-center mb-4">
                <div className="bg-emerald-600 p-3 rounded-lg mr-4">
                  <activity.icon size={24} className="text-white" aria-label={activity.name} />
                </div>
                <h3 className="text-xl font-bold text-green-900">{activity.name}</h3>
              </div>
              
              <p className="text-green-700 mb-4 leading-relaxed">{activity.description}</p>
              
              <div className="space-y-2 text-sm text-green-600">
                <div className="flex justify-between">
                  <span className="font-medium">Duration:</span>
                  <span>{activity.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Difficulty:</span>
                  <span>{activity.difficulty}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Experiences */}
        <div className="bg-green-900 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Special Experiences
            </h3>
            <p className="text-green-100 text-lg max-w-2xl mx-auto">
              Enhance your stay with our signature multi-day experiences designed to create lasting memories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {experiences.map((experience) => (
              <div key={experience.title} className="bg-green-800 rounded-xl p-6 hover:bg-green-700 transition-colors duration-300">
                <h4 className="text-xl font-bold text-white mb-3">{experience.title}</h4>
                <p className="text-green-100 mb-4 leading-relaxed">{experience.description}</p>
                <div className="flex justify-between items-center text-green-200 text-sm mb-4">
                  <span>{experience.duration}</span>
                  <span className="text-lg font-bold text-emerald-300">{experience.price}</span>
                </div>
                <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-semibold transition-colors duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}