'use client';

import { Camera, Play, ArrowRight, Eye } from 'lucide-react';

const galleryItems = [
  {
    type: 'image',
    category: 'Accommodations',
    title: 'Luxury Forest Cabin',
    description: 'Cozy interiors with modern amenities'
  },
  {
    type: 'video',
    category: 'Activities',
    title: 'Lake Kayaking Adventure',
    description: 'Peaceful morning paddle on crystal waters'
  },
  {
    type: 'image',
    category: 'Dining',
    title: 'Farm-to-Table Cuisine',
    description: 'Fresh, locally sourced ingredients'
  },
  {
    type: 'image',
    category: 'Nature',
    title: 'Ancient Forest Trail',
    description: 'Walk among towering old-growth trees'
  },
  {
    type: 'image',
    category: 'Activities',
    title: 'Mountain Rock Climbing',
    description: 'Challenge yourself on natural formations'
  },
  {
    type: 'video',
    category: 'Resort',
    title: 'Sunrise at the Lake',
    description: 'Experience the magic of dawn'
  },
  {
    type: 'image',
    category: 'Accommodations',
    title: 'Treehouse Suite',
    description: 'Elevated luxury in the canopy'
  },
  {
    type: 'image',
    category: 'Activities',
    title: 'Campfire Gathering',
    description: 'Evening stories and s&apos;mores'
  },
  {
    type: 'image',
    category: 'Nature',
    title: 'Wildlife Photography',
    description: 'Capture moments with local wildlife'
  }
];

const categories = ['All', 'Accommodations', 'Activities', 'Dining', 'Nature', 'Resort'];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Experience Our <span className="text-green-600">Paradise</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the natural beauty and luxury comfort that awaits you. 
            From breathtaking landscapes to cozy accommodations, see what makes 
            Pine Valley Resort truly special.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                index === 0 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-green-100 hover:text-green-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {galleryItems.map((item, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
            >
              {/* Image placeholder with different gradients */}
              <div className={`aspect-[4/3] relative ${
                index % 4 === 0 ? 'bg-gradient-to-br from-green-400 to-green-600' :
                index % 4 === 1 ? 'bg-gradient-to-br from-blue-400 to-blue-600' :
                index % 4 === 2 ? 'bg-gradient-to-br from-amber-400 to-orange-600' :
                'bg-gradient-to-br from-purple-400 to-purple-600'
              }`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                
                {/* Play button for videos */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
                      <Play className="w-8 h-8 text-green-600 ml-1" aria-label="Play video" />
                    </div>
                  </div>
                )}

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 text-gray-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {item.category}
                  </span>
                </div>

                {/* View icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                    <Eye className="w-5 h-5 text-gray-700" aria-label="View" />
                  </div>
                </div>

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                  <p className="text-sm text-white/90">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 text-center">
          <div>
            <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
            <div className="text-gray-600">Photos</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
            <div className="text-gray-600">Videos</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600 mb-2">25+</div>
            <div className="text-gray-600">Virtual Tours</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600 mb-2">1000+</div>
            <div className="text-gray-600">Guest Photos</div>
          </div>
        </div>

        {/* Instagram Feed CTA */}
        <div className="bg-gradient-to-r from-green-900 to-green-700 rounded-3xl p-8 md:p-12 text-white text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-6">
            <Camera className="w-8 h-8" aria-label="Camera" />
          </div>
          <h3 className="text-3xl font-bold mb-4">Share Your Experience</h3>
          <p className="text-green-100 text-lg mb-6 max-w-2xl mx-auto">
            Tag us @pinevalleyresort in your photos and become part of our community gallery. 
            We love seeing our resort through your eyes!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-900 hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition-colors inline-flex items-center justify-center space-x-2">
              <span>Follow @pinevalleyresort</span>
              <ArrowRight className="w-4 h-4" aria-label="Arrow right" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-green-900 px-8 py-3 rounded-full font-semibold transition-colors">
              Upload Your Photos
            </button>
          </div>
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors inline-flex items-center space-x-2">
            <span>View Full Gallery</span>
            <ArrowRight className="w-5 h-5" aria-label="Arrow right" />
          </button>
        </div>
      </div>
    </section>
  );
}