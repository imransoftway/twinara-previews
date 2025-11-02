'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      id: 1,
      title: 'Forest Cabin Exterior',
      category: 'Accommodations',
      description: 'Cozy wooden cabin nestled among towering pines'
    },
    {
      id: 2,
      title: 'Mountain Lake View',
      category: 'Nature',
      description: 'Pristine lake surrounded by forest and mountains'
    },
    {
      id: 3,
      title: 'Treehouse Suite Interior',
      category: 'Accommodations',
      description: 'Luxury accommodation with panoramic forest views'
    },
    {
      id: 4,
      title: 'Hiking Trail',
      category: 'Activities',
      description: 'Well-maintained trail through old-growth forest'
    },
    {
      id: 5,
      title: 'The Forest Table',
      category: 'Dining',
      description: 'Fine dining with farm-to-table cuisine'
    },
    {
      id: 6,
      title: 'Sunrise Meditation',
      category: 'Activities',
      description: 'Peaceful morning meditation in forest clearing'
    },
    {
      id: 7,
      title: 'Luxury Villa',
      category: 'Accommodations',
      description: 'Premium villa with private garden and hot tub'
    },
    {
      id: 8,
      title: 'Forest Wildlife',
      category: 'Nature',
      description: 'Local deer family spotted on morning walk'
    },
    {
      id: 9,
      title: 'Garden Terrace',
      category: 'Dining',
      description: 'Al fresco dining with organic garden views'
    }
  ];

  const categories = ['All', 'Accommodations', 'Nature', 'Activities', 'Dining'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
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

  // Generate gradient colors for image placeholders
  const getGradientClass = (id: number) => {
    const gradients = [
      'bg-gradient-to-br from-green-400 to-green-600',
      'bg-gradient-to-br from-blue-400 to-blue-600',
      'bg-gradient-to-br from-emerald-400 to-emerald-600',
      'bg-gradient-to-br from-teal-400 to-teal-600',
      'bg-gradient-to-br from-amber-400 to-amber-600',
      'bg-gradient-to-br from-orange-400 to-orange-600',
      'bg-gradient-to-br from-purple-400 to-purple-600',
      'bg-gradient-to-br from-pink-400 to-pink-600',
      'bg-gradient-to-br from-indigo-400 to-indigo-600'
    ];
    return gradients[(id - 1) % gradients.length];
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
            Gallery
          </h2>
          <p className="text-xl text-green-700 max-w-3xl mx-auto">
            Discover the beauty of our forest resort through stunning photography showcasing our accommodations, activities, and natural surroundings.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 ${
                activeCategory === category
                  ? 'bg-emerald-600 text-white'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300"
              onClick={() => openLightbox(index)}
            >
              {/* Image placeholder with gradient */}
              <div className={`aspect-square ${getGradientClass(image.id)} flex items-center justify-center`}>
                <ImageIcon size={48} className="text-white/70" aria-label="Gallery image" />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300 flex items-end">
                <div className="p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-bold text-lg mb-1">{image.title}</h3>
                  <p className="text-sm text-gray-200">{image.description}</p>
                  <span className="inline-block bg-emerald-600 text-xs px-2 py-1 rounded-full mt-2">
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
              aria-label="Close gallery"
            >
              <X size={32} />
            </button>

            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
              aria-label="Previous image"
            >
              <ChevronLeft size={32} />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
              aria-label="Next image"
            >
              <ChevronRight size={32} />
            </button>

            <div className="max-w-4xl max-h-full">
              <div className={`w-full h-96 md:h-[32rem] rounded-lg ${getGradientClass(filteredImages[selectedImage].id)} flex items-center justify-center mb-4`}>
                <ImageIcon size={64} className="text-white/70" aria-label="Gallery image" />
              </div>
              <div className="text-white text-center">
                <h3 className="text-2xl font-bold mb-2">{filteredImages[selectedImage].title}</h3>
                <p className="text-gray-300 mb-2">{filteredImages[selectedImage].description}</p>
                <span className="inline-block bg-emerald-600 px-3 py-1 rounded-full text-sm">
                  {filteredImages[selectedImage].category}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}