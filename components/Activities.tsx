'use client';

import React from 'react';
import { 
  Mountain, 
  Waves, 
  Camera, 
  TreePine, 
  Sun, 
  Fish,
  Compass,
  Heart
} from 'lucide-react';

const Activities: React.FC = () => {
  const activities = [
    {
      id: 1,
      icon: Mountain,
      name: 'Hiking Trails',
      description: 'Explore over 15 miles of scenic hiking trails through old-growth forests.',
      difficulty: 'All Levels',
      duration: '1-6 hours',
    },
    {
      id: 2,
      icon: Waves,
      name: 'Lake Activities',
      description: 'Kayaking, canoeing, and swimming in our pristine mountain lake.',
      difficulty: 'Beginner+',
      duration: '2-4 hours',
    },
    {
      id: 3,
      icon: Fish,
      name: 'Fishing',
      description: 'Cast your line in well-stocked streams and lakes for trout and bass.',
      difficulty: 'All Levels',
      duration: '3-8 hours',
    },
    {
      id: 4,
      icon: Camera,
      name: 'Wildlife Photography',
      description: 'Guided tours to capture stunning photos of local wildlife and landscapes.',
      difficulty: 'All Levels',
      duration: '2-3 hours',
    },
    {
      id: 5,
      icon: TreePine,
      name: 'Forest Bathing',
      description: 'Mindful nature experiences designed to reduce stress and restore balance.',
      difficulty: 'All Levels',
      duration: '1-2 hours',
    },
    {
      id: 6,
      icon: Sun,
      name: 'Sunrise Yoga',
      description: 'Start your day with peaceful yoga sessions overlooking the forest.',
      difficulty: 'All Levels',
      duration: '1 hour',
    },
  ];

  const seasonalActivities = [
    {
      season: 'Spring',
      activities: ['Wildflower walks', 'Bird watching', 'Photography tours'],
      highlight: 'Wildflower blooms and migrating birds',
    },
    {
      season: 'Summer',
      activities: ['Swimming', 'Kayaking', 'Evening campfires'],
      highlight: 'Perfect weather for all outdoor activities',
    },
    {
      season: 'Fall',
      activities: ['Foliage tours', 'Mushroom foraging', 'Harvest festivals'],
      highlight: 'Spectacular autumn colors',
    },
    {
      season: 'Winter',
      activities: ['Snowshoeing', 'Cross-country skiing', 'Hot cocoa by the fire'],
      highlight: 'Winter wonderland experience',
    },
  ];

  return (
    <section id="activities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Forest Adventures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Immerse yourself in nature with our diverse range of activities designed 
            for all skill levels and interests.
          </p>
        </div>

        {/* Main Activities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="group cursor-pointer">
                <div className="bg-green-50 rounded-2xl p-6 hover:bg-green-100 transition-colors duration-300">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-600 p-3 rounded-xl group-hover:bg-green-700 transition-colors duration-300">
                      <Icon className="h-6 w-6 text-white" aria-label={activity.name} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 ml-4">{activity.name}</h3>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed">{activity.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <Compass className="h-4 w-4 text-green-600" aria-label="Difficulty" />
                      <span className="text-gray-600">{activity.difficulty}</span>
                    </div>
                    <span className="text-green-600 font-semibold">{activity.duration}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Seasonal Activities */}
        <div className="bg-gradient-to-r from-green-800 to-emerald-800 rounded-3xl p-8 md:p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Year-Round Experiences</h3>
            <p className="text-green-100 text-lg max-w-2xl mx-auto">
              Every season brings unique opportunities to connect with nature and create lasting memories.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {seasonalActivities.map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-700/50 rounded-2xl p-6 mb-4">
                  <h4 className="text-2xl font-bold mb-3 text-green-200">{item.season}</h4>
                  <p className="text-green-100 text-sm mb-4 italic">{item.highlight}</p>
                  <ul className="space-y-2">
                    {item.activities.map((activity, actIndex) => (
                      <li key={actIndex} className="text-white text-sm flex items-center justify-center">
                        <Heart className="h-3 w-3 mr-2 text-green-400" aria-label="Activity" />
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 shadow-lg mr-4">
            Plan Your Adventure
          </button>
          <button className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200">
            View Activity Calendar
          </button>
        </div>
      </div>
    </section>
  );
};

export default Activities;