'use client';

import { 
  TreePine, 
  Mountain, 
  Bike, 
  Waves, 
  Camera, 
  Compass, 
  Fish, 
  Flame,
  Heart,
  Star,
  ArrowRight
} from 'lucide-react';

const activities = [
  {
    name: 'Forest Hiking',
    description: 'Explore miles of pristine hiking trails through old-growth forests',
    icon: TreePine,
    difficulty: 'All Levels',
    duration: '2-6 hours',
    season: 'Year-round',
    highlight: true
  },
  {
    name: 'Mountain Biking',
    description: 'Thrilling mountain bike trails for adventure seekers',
    icon: Bike,
    difficulty: 'Intermediate',
    duration: '1-4 hours',
    season: 'Spring-Fall'
  },
  {
    name: 'Lake Kayaking',
    description: 'Peaceful paddling on crystal-clear mountain lakes',
    icon: Waves,
    difficulty: 'Beginner',
    duration: '2-3 hours',
    season: 'Spring-Fall',
    highlight: true
  },
  {
    name: 'Rock Climbing',
    description: 'Challenge yourself on natural rock formations',
    icon: Mountain,
    difficulty: 'Advanced',
    duration: 'Half Day',
    season: 'Spring-Fall'
  },
  {
    name: 'Wildlife Photography',
    description: 'Capture stunning photos of local wildlife and landscapes',
    icon: Camera,
    difficulty: 'All Levels',
    duration: '3-5 hours',
    season: 'Year-round'
  },
  {
    name: 'Guided Nature Tours',
    description: 'Learn about local flora and fauna with expert guides',
    icon: Compass,
    difficulty: 'All Levels',
    duration: '2-3 hours',
    season: 'Year-round',
    highlight: true
  },
  {
    name: 'Fly Fishing',
    description: 'Fish for trout in pristine mountain streams',
    icon: Fish,
    difficulty: 'Intermediate',
    duration: 'Half Day',
    season: 'Spring-Fall'
  },
  {
    name: 'Campfire Experiences',
    description: 'Evening gatherings with s&apos;mores and storytelling',
    icon: Flame,
    difficulty: 'All Levels',
    duration: '2 hours',
    season: 'Year-round'
  }
];

const specialPrograms = [
  {
    name: 'Wellness Retreat',
    description: 'Yoga, meditation, and spa treatments in nature',
    icon: Heart,
    duration: '3-7 days'
  },
  {
    name: 'Astronomy Nights',
    description: 'Stargazing sessions with professional telescopes',
    icon: Star,
    duration: '2-3 hours'
  }
];

export default function Activities() {
  return (
    <section id="activities" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Adventure <span className="text-green-600">Awaits</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From peaceful nature walks to adrenaline-pumping adventures, 
            discover activities that connect you with the great outdoors.
          </p>
        </div>

        {/* Main Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {activities.map((activity, index) => {
            const IconComponent = activity.icon;
            return (
              <div 
                key={index} 
                className={`bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all ${
                  activity.highlight ? 'ring-2 ring-green-200 bg-green-50' : ''
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                  activity.highlight ? 'bg-green-600 text-white' : 'bg-green-100 text-green-600'
                }`}>
                  <IconComponent className="w-6 h-6" aria-label={activity.name} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {activity.name}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {activity.description}
                </p>
                
                <div className="space-y-1 text-xs text-gray-500">
                  <div><strong>Difficulty:</strong> {activity.difficulty}</div>
                  <div><strong>Duration:</strong> {activity.duration}</div>
                  <div><strong>Season:</strong> {activity.season}</div>
                </div>

                {activity.highlight && (
                  <div className="mt-4">
                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Special Programs */}
        <div className="bg-gradient-to-r from-green-900 to-green-700 rounded-3xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">Special Programs</h3>
            <p className="text-green-100 text-lg">
              Unique experiences designed to rejuvenate your mind, body, and soul
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {specialPrograms.map((program, index) => {
              const IconComponent = program.icon;
              return (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-8 h-8" aria-label={program.name} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{program.name}</h4>
                    <p className="text-green-100 mb-2">{program.description}</p>
                    <span className="text-sm text-green-200">Duration: {program.duration}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button className="bg-white text-green-900 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition-colors inline-flex items-center space-x-2">
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4" aria-label="Arrow right" />
            </button>
          </div>
        </div>

        {/* Activity Booking CTA */}
        <div className="text-center mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready for Your Adventure?
          </h3>
          <p className="text-gray-600 mb-6">
            Book activities in advance or speak with our concierge team upon arrival
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors">
              Book Activities
            </button>
            <button className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-3 rounded-full font-semibold transition-colors">
              Download Activity Guide
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}