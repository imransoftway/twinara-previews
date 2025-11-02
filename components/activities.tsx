import { Mountain, TreePine, Fish, Camera } from 'lucide-react'

export default function Activities() {
  const activities = [
    {
      icon: Mountain,
      title: 'Hiking Trails',
      description: 'Explore miles of scenic trails through pristine forest landscapes.',
      features: ['5+ Trail Options', 'All Skill Levels', 'Guided Tours Available']
    },
    {
      icon: TreePine,
      title: 'Nature Walks',
      description: 'Peaceful walks through old-growth forests with expert naturalists.',
      features: ['Wildlife Spotting', 'Plant Identification', 'Photography Tips']
    },
    {
      icon: Fish,
      title: 'Fishing',
      description: 'Cast your line in crystal-clear mountain streams and lakes.',
      features: ['Equipment Provided', 'Fly Fishing Lessons', 'Catch & Release']
    },
    {
      icon: Camera,
      title: 'Photography Tours',
      description: 'Capture the beauty of nature with our professional guides.',
      features: ['Golden Hour Sessions', 'Wildlife Photography', 'Landscape Techniques']
    }
  ]

  const experiences = [
    {
      title: 'Morning Forest Yoga',
      time: '7:00 AM - 8:00 AM',
      description: 'Start your day with peaceful yoga sessions surrounded by nature.'
    },
    {
      title: 'Sunset Campfire',
      time: '6:00 PM - 9:00 PM',
      description: 'Gather around the fire for stories, s&apos;mores, and stargazing.'
    },
    {
      title: 'Bird Watching Tour',
      time: '6:30 AM - 9:30 AM',
      description: 'Discover local bird species with our expert ornithologist.'
    }
  ]

  return (
    <section id="activities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Forest Adventures Await
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Immerse yourself in nature with our carefully curated activities designed to reconnect you with the wilderness.
          </p>
        </div>

        {/* Main Activities */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {activities.map((activity, index) => (
            <div key={index} className="text-center group">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors duration-300">
                <activity.icon className="w-10 h-10 text-green-600" aria-label={activity.title} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{activity.title}</h3>
              <p className="text-gray-600 mb-4">{activity.description}</p>
              <ul className="space-y-1">
                {activity.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-green-600">• {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Daily Experiences */}
        <div className="bg-green-50 rounded-xl p-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Daily Experiences</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {experiences.map((experience, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{experience.title}</h4>
                <p className="text-green-600 font-medium mb-3">{experience.time}</p>
                <p className="text-gray-600 text-sm">{experience.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200">
            View Full Activity Calendar
          </button>
        </div>
      </div>
    </section>
  )
}