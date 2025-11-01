import { TreePine, Award, Users, Leaf } from 'lucide-react';
import Image from 'next/image';

export default function About() {
  const features = [
    {
      icon: TreePine,
      title: 'Pristine Location',
      description: 'Nestled in 500 acres of untouched forest, offering complete privacy and tranquility',
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized as the best eco-resort for three consecutive years',
    },
    {
      icon: Users,
      title: 'Expert Service',
      description: 'Our dedicated team ensures every moment of your stay is extraordinary',
    },
    {
      icon: Leaf,
      title: 'Sustainable Luxury',
      description: 'Luxury accommodations designed with minimal environmental impact',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Forest Retreat
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Where luxury meets nature in perfect harmony. Experience the ultimate escape from city life 
            in our carefully crafted forest sanctuary.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080&auto=format&fit=crop"
              alt="Forest resort exterior"
              fill
              className="object-cover"
            />
          </div>
          
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              A Sanctuary in the Wilderness
            </h3>
            <p className="text-gray-600 text-lg mb-6">
              Forest Retreat was born from a vision to create a place where guests could reconnect 
              with nature without sacrificing comfort. Our resort seamlessly blends luxury amenities 
              with the raw beauty of the forest, creating an experience that rejuvenates both body and soul.
            </p>
            <p className="text-gray-600 text-lg mb-8">
              Every detail has been thoughtfully designed to minimize our environmental footprint 
              while maximizing your comfort. From solar-powered facilities to locally sourced cuisine, 
              we&apos;re committed to sustainable luxury that respects our natural surroundings.
            </p>
            
            <div className="flex items-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">500+</div>
                <div className="text-gray-600">Acres of Forest</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">25</div>
                <div className="text-gray-600">Luxury Suites</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">98%</div>
                <div className="text-gray-600">Guest Satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <feature.icon className="h-8 w-8 text-green-600" aria-label={feature.title} />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}