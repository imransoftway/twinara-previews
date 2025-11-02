'use client';

import { TreePine, Fish, Binoculars, Mountain, Waves, Camera } from 'lucide-react';

export default function Activities() {
  const activities = [
    {
      icon: TreePine,
      title: "Forest Hiking",
      description: "Explore miles of pristine trails through old-growth forests with guided nature walks and self-guided adventures.",
      image: "bg-gradient-to-br from-green-600 to-emerald-700",
      duration: "2-6 hours",
      difficulty: "Easy to Moderate"
    },
    {
      icon: Fish,
      title: "Fly Fishing",
      description: "Cast your line in crystal-clear mountain streams and pristine lakes teeming with native trout.",
      image: "bg-gradient-to-br from-blue-500 to-teal-600",
      duration: "Half or Full Day",
      difficulty: "All Levels"
    },
    {
      icon: Binoculars,
      title: "Wildlife Watching",
      description: "Spot deer, elk, bears, and over 200 bird species in their natural habitat with expert naturalist guides.",
      image: "bg-gradient-to-br from-amber-500 to-orange-600",
      duration: "2-4 hours",
      difficulty: "Easy"
    },
    {
      icon: Mountain,
      title: "Rock Climbing",
      description: "Challenge yourself on natural rock formations with routes for beginners to advanced climbers.",
      image: "bg-gradient-to-br from-gray-600 to-slate-700",
      duration: "3-8 hours",
      difficulty: "Intermediate to Advanced"
    },
    {
      icon: Waves,
      title: "Kayaking",
      description: "Paddle through serene lakes and gentle rivers surrounded by towering pines and mountain vistas.",
      image: "bg-gradient-to-br from-cyan-500 to-blue-600",
      duration: "2-5 hours",
      difficulty: "Easy to Moderate"
    },
    {
      icon: Camera,
      title: "Photography Tours",
      description: "Capture the beauty of wilderness landscapes, wildlife, and stunning sunrises with professional guidance.",
      image: "bg-gradient-to-br from-purple-500 to-indigo-600",
      duration: "3-6 hours",
      difficulty: "All Levels"
    }
  ];

  return (
    <section id="activities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Adventure Activities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Immerse yourself in nature with our wide range of outdoor activities. 
            From peaceful nature walks to thrilling adventures, there&apos;s something for everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => {
            const IconComponent = activity.icon;
            return (
              <div key={index} className="group cursor-pointer">
                <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                  {/* Image with icon */}
                  <div className={`h-48 ${activity.image} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                    <IconComponent size={64} className="text-white z-10 group-hover:scale-110 transition-transform" />
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{activity.title}</h3>
                    <p className="text-gray-600 mb-4">{activity.description}</p>
                    
                    <div className="flex justify-between text-sm text-gray-500 mb-4">
                      <div>
                        <span className="font-semibold text-green-600">Duration:</span> {activity.duration}
                      </div>
                      <div>
                        <span className="font-semibold text-green-600">Level:</span> {activity.difficulty}
                      </div>
                    </div>
                    
                    <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold group-hover:bg-green-700">
                      Book Activity
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Can&apos;t Decide?</h3>
            <p className="text-xl mb-6 opacity-90">
              Let our adventure concierge create a custom itinerary tailored to your interests and skill level.
            </p>
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Plan My Adventure
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}