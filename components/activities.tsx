import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { 
  TreePine, 
  Binoculars, 
  Mountain, 
  Fish, 
  Camera, 
  Compass,
  Clock,
  MapPin
} from 'lucide-react'

export function Activities() {
  const activities = [
    {
      id: 1,
      name: 'Guided Nature Walks',
      description: 'Explore hidden trails with our expert naturalists and discover local flora and fauna',
      duration: '2-3 hours',
      difficulty: 'Easy',
      icon: TreePine,
      price: 'Included',
      times: ['8:00 AM', '2:00 PM', '5:00 PM'],
      image: 'bg-gradient-to-br from-green-600 to-emerald-600'
    },
    {
      id: 2,
      name: 'Wildlife Photography',
      description: 'Capture stunning wildlife moments with professional photography guidance',
      duration: '4-5 hours',
      difficulty: 'Moderate',
      icon: Camera,
      price: '$89',
      times: ['6:00 AM', '4:00 PM'],
      image: 'bg-gradient-to-br from-emerald-600 to-green-700'
    },
    {
      id: 3,
      name: 'Forest Canopy Tours',
      description: 'Experience the forest from above with our thrilling zipline and canopy walks',
      duration: '3 hours',
      difficulty: 'Moderate',
      icon: Mountain,
      price: '$129',
      times: ['10:00 AM', '2:00 PM'],
      image: 'bg-gradient-to-br from-green-700 to-emerald-800'
    },
    {
      id: 4,
      name: 'Stream Fishing',
      description: 'Try your hand at fly fishing in our pristine mountain streams',
      duration: 'Half/Full day',
      difficulty: 'Easy',
      icon: Fish,
      price: '$149',
      times: ['7:00 AM', '1:00 PM'],
      image: 'bg-gradient-to-br from-blue-600 to-blue-700'
    },
    {
      id: 5,
      name: 'Bird Watching Tours',
      description: 'Spot rare forest birds with high-quality binoculars and expert guides',
      duration: '3-4 hours',
      difficulty: 'Easy',
      icon: Binoculars,
      price: '$69',
      times: ['6:30 AM', '3:30 PM'],
      image: 'bg-gradient-to-br from-amber-600 to-orange-600'
    },
    {
      id: 6,
      name: 'Wilderness Navigation',
      description: 'Learn essential outdoor skills including map reading and compass use',
      duration: '5 hours',
      difficulty: 'Challenging',
      icon: Compass,
      price: '$179',
      times: ['9:00 AM'],
      image: 'bg-gradient-to-br from-slate-600 to-slate-700'
    }
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-700 bg-green-100'
      case 'Moderate': return 'text-yellow-700 bg-yellow-100'
      case 'Challenging': return 'text-red-700 bg-red-100'
      default: return 'text-gray-700 bg-gray-100'
    }
  }

  return (
    <section id="activities" className="py-20 bg-gradient-to-br from-slate-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Forest Adventures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Immerse yourself in nature with our carefully curated activities. From peaceful 
            walks to thrilling adventures, there&apos;s something for every nature enthusiast.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity) => (
            <Card key={activity.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-lg group">
              {/* Activity image/icon header */}
              <div className={`h-40 ${activity.image} relative flex items-center justify-center`}>
                <activity.icon className="w-16 h-16 text-white/90" aria-label={activity.name} />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
              </div>

              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl group-hover:text-green-700 transition-colors">
                    {activity.name}
                  </CardTitle>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-700">{activity.price}</div>
                    {activity.price !== 'Included' && (
                      <div className="text-xs text-gray-500">per person</div>
                    )}
                  </div>
                </div>
                <CardDescription className="text-gray-600 leading-relaxed">
                  {activity.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                {/* Activity details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" aria-label="Duration" />
                      <span>{activity.duration}</span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(activity.difficulty)}`}>
                      {activity.difficulty}
                    </span>
                  </div>
                  
                  <div className="flex items-start space-x-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mt-0.5" aria-label="Available times" />
                    <div>
                      <span className="font-medium">Available: </span>
                      {activity.times.join(', ')}
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-green-700 hover:bg-green-800 group-hover:bg-green-600">
                  Book Activity
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 text-center bg-white rounded-2xl p-8 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Can&apos;t Decide? Let Us Help!
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our activity concierge can create a personalized itinerary based on your interests, 
            fitness level, and the time of year you&apos;re visiting.
          </p>
          <Button size="lg" className="bg-green-700 hover:bg-green-800">
            Get Personal Recommendations
          </Button>
        </div>
      </div>
    </section>
  )
}