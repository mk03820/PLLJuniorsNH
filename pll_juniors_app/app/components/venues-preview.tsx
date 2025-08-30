
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Clock, Car, Wifi, ArrowRight } from 'lucide-react';

const venues = [
  {
    name: "Maple's Crossing",
    city: 'Amesbury, MA',
    description: 'State-of-the-art indoor and outdoor turf facilities with climate-controlled dome',
    features: ['Indoor Turf', 'Outdoor Field', 'Ample Parking', 'Food Options'],
    icon: Wifi,
    color: 'from-red-500 to-red-600'
  },
  {
    name: 'St. Thomas Aquinas High School',
    city: 'Dover, NH',
    description: 'Multi-purpose turf stadium with professional athletic facilities',
    features: ['Turf Stadium', 'Athletic Training', 'Streaming', 'Pro Facilities'],
    icon: Clock,
    color: 'from-blue-500 to-blue-600'
  }
];

export function VenuesPreview() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gray-900">Premium</span> <span className="chaos-red">Facilities</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Play at top-tier venues equipped with professional-grade facilities and amenities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {venues.map((venue, index) => (
            <motion.div
              key={venue.name}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`bg-gradient-to-r ${venue.color} h-2 group-hover:h-4 transition-all duration-300`} />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{venue.name}</h3>
                    <div className="flex items-center text-gray-600 mt-1">
                      <MapPin className="h-4 w-4 mr-1 chaos-yellow" />
                      <span className="text-sm">{venue.city}</span>
                    </div>
                  </div>
                  <venue.icon className="h-8 w-8 text-gray-400 group-hover:text-yellow-500 transition-colors" />
                </div>
                
                <p className="text-gray-600 mb-4">{venue.description}</p>
                
                <div className="grid grid-cols-2 gap-2">
                  {venue.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-yellow-400 rounded-full" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href="/facilities"
            className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
          >
            <span>Explore All Facilities</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
