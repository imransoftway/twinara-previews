import { Mountain, Waves, Camera, TreePine, Compass, Sun } from 'lucide-react';
import Image from 'next/image';

export default function Activities() {
  const activities = [
    {
      icon: Mountain,
      title: 'Hiking Trails',
      description: 'Explore over 20 miles of scenic forest trails suitable for all skill levels',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=2070&auto=format&fit=crop',
    },
    {
      icon: Waves,
      title: 'Kayaking',
      description: 'Paddle through pristine forest lakes and discover hidden waterfalls',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop',
    },
    {
      icon: Camera,
      title: 'Wildlife Photography',
      description: 'Capture stunning images of local wildlife with our guided photo tours',
      image: 'https://images.unsplash.com/photo-1549366021-9f761d040a94?q=80&w=2070&auto=format&fit=crop',
    },
    {
      icon: TreePine,
      title: 'Forest Bathing',
      description: 'Experience the Japanese art of Shinrin-yoku in our meditation gardens',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop',
    },
    {
      icon: Compass,
      title: 'Adventure Tours',
      description: 'Join expert guides for zip-lining, rock climbing, and survival workshops',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop',
    },
    {
      icon: Sun,
      title: 'Sunrise Yoga',
      description: 'Start your day with peaceful yoga sessions overlooking the forest canopy',
      image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2070&auto=format&fit=crop',
    },
  ];

  return (
    <section id="activities" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Forest Adventures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Immerse yourself in nature with our curated selection of outdoor activities 
            and wellness experiences designed to rejuvenate your spirit.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <div key={index} className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={activity.image}
                  alt={activity.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                    <activity.icon className="h-6 w-6 text-white" aria-label={activity.title} />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{activity.title}</h3>
                <p className="text-gray-600 mb-4">{activity.description}</p>
                <button className="text-green-600 hover:text-green-700 font-medium group-hover:underline transition-colors duration-200">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-green-600 text-white rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Activity Packages Available</h3>
            <p className="text-green-100 mb-6 text-lg">
              Combine multiple activities with our specially designed packages and save up to 30%
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-full font-medium transition-colors duration-200">
                View Packages
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-green-600 text-white px-8 py-3 rounded-full font-medium transition-colors duration-200">
                Custom Itinerary
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}