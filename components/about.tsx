import { Leaf, Award, Users, Heart } from 'lucide-react'

export function About() {
  const features = [
    {
      icon: Leaf,
      title: 'Eco-Friendly',
      description: 'Sustainable practices that protect our beautiful forest environment'
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized for excellence in hospitality and environmental stewardship'
    },
    {
      icon: Users,
      title: 'Expert Guides',
      description: 'Professional naturalists who bring the forest to life'
    },
    {
      icon: Heart,
      title: 'Wellness Focus',
      description: 'Rejuvenate your mind, body, and spirit in nature'
    }
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Where Nature Meets Luxury
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Nestled deep in the heart of an ancient forest, Forest Haven Resort offers an 
              unparalleled escape from the everyday. Our carefully designed accommodations 
              blend seamlessly with the natural environment, providing modern comfort while 
              preserving the wilderness that surrounds us.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              For over two decades, we&apos;ve been the premier destination for those seeking 
              authentic forest experiences, world-class amenities, and memories that last a lifetime.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-700 mb-2">25+</div>
                <div className="text-sm text-gray-600">Years of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-700 mb-2">500+</div>
                <div className="text-sm text-gray-600">Acres of Forest</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-700 mb-2">98%</div>
                <div className="text-sm text-gray-600">Guest Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-6">
            {features.map((feature) => (
              <div 
                key={feature.title}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 border border-green-100"
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-green-700" aria-label={feature.title} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}