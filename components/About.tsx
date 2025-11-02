import { Leaf, Award, Heart, Shield } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Leaf,
      title: 'Sustainable Tourism',
      description: 'We&apos;re committed to preserving the natural environment while providing exceptional experiences.'
    },
    {
      icon: Award,
      title: 'Award-Winning Service',
      description: 'Recognized for excellence in hospitality and customer satisfaction year after year.'
    },
    {
      icon: Heart,
      title: 'Wellness Focus',
      description: 'Rejuvenate your mind, body, and soul with our comprehensive wellness programs.'
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Your safety is our priority with 24/7 security and professional guide services.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Where Nature Meets
              <span className="block text-green-700">Luxury</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Nestled in the heart of pristine wilderness, Forest Resort has been 
              providing extraordinary experiences for over two decades. Our commitment 
              to sustainable luxury ensures that every guest enjoys world-class amenities 
              while preserving the natural beauty that surrounds us.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              From sunrise yoga sessions to starlit dining experiences, every moment 
              at Forest Resort is designed to reconnect you with nature and yourself. 
              Whether you&apos;re seeking adventure or tranquility, our expert team is 
              dedicated to crafting the perfect escape for you.
            </p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
              Learn More About Us
            </button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-green-400 to-green-600 rounded-2xl shadow-2xl overflow-hidden">
              <div className="w-full h-full flex items-center justify-center text-white">
                <div className="text-center">
                  <Leaf size={80} className="mx-auto mb-4" aria-label="Nature" />
                  <p className="text-xl font-semibold">Beautiful Forest Views</p>
                </div>
              </div>
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">20+</div>
                <div className="text-sm text-gray-600">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <feature.icon size={32} className="text-green-600" aria-label={feature.title} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}