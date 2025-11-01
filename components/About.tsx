import { TreePine, Mountain, Leaf, Sun } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: TreePine,
      title: '500 Acres of Forest',
      description: 'Immerse yourself in our vast private forest with ancient trees and wildlife.'
    },
    {
      icon: Mountain,
      title: 'Mountain Views',
      description: 'Wake up to stunning mountain vistas from every accommodation.'
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly',
      description: 'Sustainable practices that protect and preserve our natural environment.'
    },
    {
      icon: Sun,
      title: 'Year-Round Beauty',
      description: 'Experience the magic of all four seasons in our pristine wilderness.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Wildwood Resort
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nestled in the heart of pristine wilderness, Wildwood Resort offers an unparalleled 
            escape from the everyday. Our commitment to luxury and nature creates an extraordinary 
            experience for every guest.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Where Luxury Meets Nature
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              For over three decades, Wildwood Resort has been a sanctuary for those seeking 
              authentic connection with nature without sacrificing comfort. Our carefully designed 
              accommodations blend seamlessly with the surrounding forest, offering modern amenities 
              while preserving the pristine wilderness that makes this place special.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              From the moment you arrive, you&apos;ll feel the stress of modern life melt away as you 
              breathe in the fresh mountain air and listen to the gentle sounds of the forest. 
              Our dedicated team is committed to creating memories that will last a lifetime.
            </p>
            <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200">
              Learn More
            </button>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Forest resort cabin surrounded by tall trees"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <Icon className="h-8 w-8 text-green-600" aria-label={feature.title} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}