import { MapPin, Clock, Users, TreePine, Binoculars, Waves, Mountain, Camera } from 'lucide-react';

export default function Activities() {
  const activities = [
    {
      name: 'Guided Forest Hiking',
      description: 'Explore hidden trails with our experienced guides and discover the secrets of the ancient forest.',
      duration: '3-4 hours',
      groupSize: 'Up to 8 people',
      difficulty: 'Easy to Moderate',
      icon: <TreePine className="h-8 w-8" aria-label="Hiking activity" />,
      image: 'bg-gradient-to-br from-green-200 to-green-300'
    },
    {
      name: 'Wildlife Photography',
      description: 'Capture stunning photos of local wildlife with professional photography guidance.',
      duration: '2-3 hours',
      groupSize: 'Up to 6 people',
      difficulty: 'All levels',
      icon: <Camera className="h-8 w-8" aria-label="Photography activity" />,
      image: 'bg-gradient-to-br from-purple-200 to-purple-300'
    },
    {
      name: 'Bird Watching Tours',
      description: 'Spot rare and beautiful bird species in their natural habitat with expert naturalists.',
      duration: '2-4 hours',
      groupSize: 'Up to 10 people',
      difficulty: 'Easy',
      icon: <Binoculars className="h-8 w-8" aria-label="Bird watching activity" />,
      image: 'bg-gradient-to-br from-yellow-200 to-orange-200'
    },
    {
      name: 'Mountain Stream Fishing',
      description: 'Try your luck at catch-and-release fishing in our pristine mountain streams.',
      duration: '4-6 hours',
      groupSize: 'Up to 4 people',
      difficulty: 'Easy to Moderate',
      icon: <Waves className="h-8 w-8" aria-label="Fishing activity" />,
      image: 'bg-gradient-to-br from-blue-200 to-cyan-200'
    },
    {
      name: 'Rock Climbing & Rappelling',
      description: 'Challenge yourself with guided rock climbing on our natural rock formations.',
      duration: '4-5 hours',
      groupSize: 'Up to 6 people',
      difficulty: 'Moderate to Hard',
      icon: <Mountain className="h-8 w-8" aria-label="Rock climbing activity" />,
      image: 'bg-gradient-to-br from-gray-200 to-slate-300'
    },
    {
      name: 'Night Forest Walks',
      description: 'Experience the magic of the forest after dark with guided nocturnal adventures.',
      duration: '2-3 hours',
      groupSize: 'Up to 8 people',
      difficulty: 'Easy',
      icon: <TreePine className="h-8 w-8" aria-label="Night walk activity" />,
      image: 'bg-gradient-to-br from-indigo-200 to-purple-300'
    }
  ];

  return (
    <section id="activities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Forest Adventures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the wilderness through our carefully curated activities. 
            From peaceful nature walks to thrilling adventures, there&apos;s something for everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Activity Image/Icon */}
              <div className={`h-48 ${activity.image} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative z-10 text-white bg-white/20 backdrop-blur-sm rounded-full p-4">
                  {activity.icon}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{activity.name}</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">{activity.description}</p>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-green-600" aria-label="Duration" />
                    <span>{activity.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-green-600" aria-label="Group size" />
                    <span>{activity.groupSize}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-green-600" aria-label="Difficulty level" />
                    <span>{activity.difficulty}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200">
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-full font-semibold transition-colors">
                    Book Activity
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-green-50 rounded-2xl p-8 inline-block">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need Help Planning Your Adventure?
            </h3>
            <p className="text-gray-700 mb-6 max-w-2xl">
              Our expert guides can help you create the perfect itinerary based on your interests and experience level.
            </p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors">
              Contact Our Guides
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}