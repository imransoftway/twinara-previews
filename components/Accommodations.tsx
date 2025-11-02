import { Wifi, Coffee, TreePine, Mountain, Bath, Star } from 'lucide-react';

export default function Accommodations() {
  const accommodations = [
    {
      name: 'Forest View Cabin',
      description: 'Cozy wooden cabin surrounded by towering pines with panoramic forest views.',
      price: '$180',
      image: 'bg-gradient-to-br from-amber-100 to-amber-200',
      features: ['Forest View', 'Fireplace', 'Private Deck', 'Wifi'],
      rating: 4.9,
      guests: '2-4 guests'
    },
    {
      name: 'Luxury Tree House',
      description: 'Elevated luxury accommodation nestled among ancient oak trees.',
      price: '$280',
      image: 'bg-gradient-to-br from-green-100 to-green-200',
      features: ['Tree Top Views', 'Spa Bath', 'Balcony', 'Room Service'],
      rating: 5.0,
      guests: '2 guests'
    },
    {
      name: 'Riverside Lodge',
      description: 'Spacious lodge overlooking the crystal-clear mountain stream.',
      price: '$220',
      image: 'bg-gradient-to-br from-blue-100 to-blue-200',
      features: ['River View', 'Hot Tub', 'Kitchenette', 'Fishing Access'],
      rating: 4.8,
      guests: '2-6 guests'
    }
  ];

  const getFeatureIcon = (feature: string) => {
    switch (feature.toLowerCase()) {
      case 'wifi':
        return <Wifi className="h-4 w-4" aria-label="Wifi available" />;
      case 'fireplace':
        return <Coffee className="h-4 w-4" aria-label="Fireplace available" />;
      case 'forest view':
        return <TreePine className="h-4 w-4" aria-label="Forest view" />;
      case 'river view':
        return <Mountain className="h-4 w-4" aria-label="River view" />;
      case 'spa bath':
      case 'hot tub':
        return <Bath className="h-4 w-4" aria-label="Spa facilities" />;
      default:
        return <TreePine className="h-4 w-4" aria-label="Feature available" />;
    }
  };

  return (
    <section id="accommodations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Luxury Accommodations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully crafted accommodations, each designed to provide 
            comfort and connection with the natural world around you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accommodations.map((accommodation, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image placeholder with gradient */}
              <div className={`h-64 ${accommodation.image} flex items-center justify-center`}>
                <TreePine className="h-16 w-16 text-green-600 opacity-50" aria-label="Accommodation image" />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{accommodation.name}</h3>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" aria-label="Rating star" />
                    <span className="ml-1 text-sm text-gray-600">{accommodation.rating}</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 text-sm">{accommodation.guests}</p>
                <p className="text-gray-700 mb-4">{accommodation.description}</p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {accommodation.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                      {getFeatureIcon(feature)}
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-green-700">
                    {accommodation.price}
                    <span className="text-sm text-gray-500 font-normal">/night</span>
                  </div>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-semibold transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}