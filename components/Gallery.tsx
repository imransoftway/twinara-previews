'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      id: 1,
      title: 'Forest View Cabin',
      category: 'Accommodations',
      description: 'Cozy cabin nestled among towering pines',
      gradient: 'bg-gradient-to-br from-green-200 via-green-300 to-green-400'
    },
    {
      id: 2,
      title: 'Mountain Stream',
      category: 'Nature',
      description: 'Crystal clear water flowing through ancient rocks',
      gradient: 'bg-gradient-to-br from-blue-200 via-cyan-300 to-teal-400'
    },
    {
      id: 3,
      title: 'Tree House Suite',
      category: 'Accommodations',
      description: 'Luxury elevated among the canopy',
      gradient: 'bg-gradient-to-br from-amber-200 via-orange-300 to-red-400'
    },
    {
      id: 4,
      title: 'Forest Hiking Trail',
      category: 'Activities',
      description: 'Winding paths through pristine wilderness',
      gradient: 'bg-gradient-to-br from-emerald-200 via-green-400 to-forest-500'
    },
    {
      id: 5,
      title: 'Sunrise Over Forest',
      category: 'Nature',
      description: 'Golden hour illuminating the canopy',
      gradient: 'bg-gradient-to-br from-yellow-200 via-orange-300 to-pink-400'
    },
    {
      id: 6,
      title: 'Campfire Dining',
      category: 'Dining',
      description: 'Outdoor culinary experience under the stars',
      gradient: 'bg-gradient-to-br from-red-200 via-orange-400 to-yellow-500'
    },
    {
      id: 7,
      title: 'Wildlife Spotting',
      category: 'Activities',
      description: 'Majestic deer in their natural habitat',
      gradient: 'bg-gradient-to-br from-purple-200 via-indigo-300 to-blue-400'
    },
    {
      id: 8,
      title: 'Forest Restaurant',
      category: 'Dining',
      description: 'Fine dining with panoramic forest views',
      gradient: 'bg-gradient-to-br from-slate-200 via-gray-300 to-zinc-400'
    }
  ];

  const categories = ['All', 'Accommodations', 'Nature', 'Activities', 'Dining'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openModal = (index: number) => {
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Experience Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the beauty and tranquility of Forest Haven Resort through our curated collection 
            of moments captured in nature&apos;s embrace.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center mb-12 gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeCategory === category
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              onClick={() => openModal(index)}
            >
              <div className={`w-full h-full ${image.gradient} flex items-center justify-center`}>
                <Camera className="h-16 w-16 text-white opacity-30" aria-label="Gallery image" />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 text-white w-full">
                  <p className="text-xs uppercase tracking-wide text-green-300 mb-1">
                    {image.category}
                  </p>
                  <h3 className="font-semibold text-lg mb-1">{image.title}</h3>
                  <p className="text-sm opacity-90">{image.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full">
              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 z-10"
                aria-label="Close gallery"
              >
                <X className="h-8 w-8" />
              </button>

              {/* Navigation buttons */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
                aria-label="Next image"
              >
                <ChevronRight className="h-8 w-8" />
              </button>

              {/* Image */}
              <div className="aspect-video rounded-xl overflow-hidden">
                <div className={`w-full h-full ${filteredImages[selectedImage].gradient} flex items-center justify-center`}>
                  <Camera className="h-24 w-24 text-white opacity-50" aria-label="Gallery image" />
                </div>
              </div>

              {/* Image info */}
              <div className="text-white mt-4">
                <p className="text-green-300 text-sm uppercase tracking-wide mb-1">
                  {filteredImages[selectedImage].category}
                </p>
                <h3 className="text-2xl font-bold mb-2">{filteredImages[selectedImage].title}</h3>
                <p className="text-gray-300">{filteredImages[selectedImage].description}</p>
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gray-50 rounded-2xl p-8 inline-block">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Share Your Forest Moments
            </h3>
            <p className="text-gray-700 mb-6 max-w-md">
              Tag us in your photos @ForestHavenResort to be featured in our guest gallery!
            </p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors">
              Upload Your Photos
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}