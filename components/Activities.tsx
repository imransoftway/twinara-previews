import { TreePine, Waves, Camera, Bike, Compass, Flame } from 'lucide-react';

export default function Activities() {
  const activities = [
    {
      icon: TreePine,
      name: 'Hiking Trails',
      description: 'Explore over 20 miles of marked trails through old-growth forest',
      image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    {
      icon: Waves,
      name: 'Lake Activities',
      description: 'Kayaking, fishing, and swimming in pristine mountain lakes',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    {
      icon: Camera,
      name: 'Wildlife Photography',
      description: 'Capture stunning moments with guided photography tours',
      image: 'https://images.unsplash.com/photo-1549366021-9f761d040a94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    {
      icon: Bike,
      name: 'Mountain Biking',
      description: 'Adventure on forest trails with bike rentals available',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80'
    },
    {
      icon: Compass,
      name: 'Guided Tours',
      description: 'Expert-led nature walks and educational programs',
      image: 'https://images.unsplash.com/photo-1473773508845-188df298d2d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80'
    },
    {
      icon: Flame,
      name: 'Campfire Experiences',
      description: 'Evening gatherings with stories and stargazing',
      image: 'https://images.unsplash.com/photo-1496947850313-7743325be9c9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }
  ];

  return (
    <section id="activities" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Forest Adventures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Immerse yourself in nature with our wide range of outdoor activities. 
            From peaceful walks to thrilling adventures, there&apos;s something for everyone.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={activity.image}
                    alt={activity.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-full">
                    <Icon className="h-6 w-6 text-green-600" aria-label={activity.name} />
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{activity.name}</h3>
                  <p className="text-gray-600 mb-4">{activity.description}</p>
                  <button className="text-green-600 font-medium hover:text-green-700 transition-colors duration-200">
                    Learn More →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Activity Schedule */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Daily Activity Schedule
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">7</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Morning</h4>
              <p className="text-gray-600">Sunrise yoga, bird watching, nature photography</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">12</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Afternoon</h4>
              <p className="text-gray-600">Hiking, biking, water activities, guided tours</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">7</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Evening</h4>
              <p className="text-gray-600">Campfire stories, stargazing, night walks</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}