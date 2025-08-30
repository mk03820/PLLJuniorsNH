
'use client';

import { motion } from 'framer-motion';
import { MapPin, Car, Wifi, Users, Clock, Shield, Phone, Mail, Star } from 'lucide-react';
import { venues } from '@/lib/data';

const amenityIcons = {
  'Indoor Turf': Shield,
  'Outdoor Field': Users,
  'Ample Parking': Car,
  'Food Options': Star,
  'Turf Stadium': Shield,
  'Athletic Training': Users,
  'Streaming': Wifi,
  'Pro Facilities': Star
};

export function FacilitiesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-red-600 via-red-700 to-gray-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <MapPin className="h-16 w-16 chaos-yellow mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Premium <span className="chaos-yellow">Facilities</span>
            </h1>
            <p className="text-xl md:text-2xl mb-6">World-Class Venues for Youth Lacrosse</p>
            <p className="text-lg text-gray-200 max-w-3xl mx-auto">
              Play at top-tier facilities equipped with professional-grade amenities and state-of-the-art infrastructure
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Facilities Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">
            <span className="text-gray-900">Our</span> <span className="chaos-red">Venues</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We partner with premier facilities to provide the best possible experience for our players and families.
          </p>
        </motion.div>

        {/* Main Facilities */}
        <div className="space-y-12">
          {venues.filter(venue => venue.id !== 'kickoff_field').map((venue, index) => (
            <motion.div
              key={venue.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.3 }}
              className="bg-white rounded-lg shadow-xl overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-red-600 to-red-700 p-8 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-3xl font-bold mb-2">{venue.name}</h3>
                    <div className="flex items-center space-x-2 text-red-100">
                      <MapPin className="h-5 w-5" />
                      <span className="text-lg">{venue.city}, {venue.state}</span>
                    </div>
                  </div>
                  <Star className="h-12 w-12 text-yellow-300" />
                </div>
              </div>

              <div className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Details */}
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">About This Facility</h4>
                    <p className="text-gray-600 mb-6">{venue.description}</p>
                    
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <MapPin className="h-5 w-5 chaos-red mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-gray-900">Address</p>
                          <p className="text-gray-600">
                            {venue.address}<br />
                            {venue.city}, {venue.state} {venue.zipCode}
                          </p>
                        </div>
                      </div>
                      
                      {venue.id === 'st_thomas' && (
                        <div className="flex items-start space-x-3">
                          <Phone className="h-5 w-5 chaos-red mt-1 flex-shrink-0" />
                          <div>
                            <p className="font-medium text-gray-900">Contact</p>
                            <p className="text-gray-600">(603) 742-3206</p>
                          </div>
                        </div>
                      )}
                      
                      {venue.id === 'maples_crossing' && (
                        <div className="flex items-start space-x-3">
                          <Phone className="h-5 w-5 chaos-red mt-1 flex-shrink-0" />
                          <div>
                            <p className="font-medium text-gray-900">Contact</p>
                            <p className="text-gray-600">(978) 792-4900</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Amenities */}
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">Amenities & Features</h4>
                    <div className="grid grid-cols-1 gap-4">
                      {venue.amenities?.split(', ').map((amenity, amenityIndex) => {
                        const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons] || Star;
                        return (
                          <div
                            key={amenityIndex}
                            className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                          >
                            <IconComponent className="h-5 w-5 chaos-yellow flex-shrink-0" />
                            <span className="text-gray-700">{amenity}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Special Features */}
                    {venue.id === 'maples_crossing' && (
                      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-semibold text-yellow-800 mb-2">Special Features</h5>
                        <ul className="text-sm text-yellow-700 space-y-1">
                          <li>• Climate-controlled indoor dome with natural lighting</li>
                          <li>• Weather-independent training all year round</li>
                          <li>• Professional-grade turf surfaces</li>
                          <li>• Event hosting capabilities</li>
                        </ul>
                      </div>
                    )}

                    {venue.id === 'st_thomas' && (
                      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Special Features</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Established high school lacrosse programs</li>
                          <li>• Professional athletic training staff</li>
                          <li>• NFHS Network streaming capabilities</li>
                          <li>• Comprehensive safety protocols</li>
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Directions */}
                <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                  <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <MapPin className="h-5 w-5 chaos-red mr-2" />
                    Directions & Parking
                  </h5>
                  <p className="text-gray-600">{venue.directions}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-8 text-white text-center"
        >
          <Shield className="h-12 w-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">Safety & Standards</h3>
          <p className="text-lg mb-4">
            All our facilities meet or exceed safety standards for youth lacrosse play
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <Users className="h-8 w-8 mx-auto mb-2" />
              <div className="font-semibold">Certified Facilities</div>
              <div className="text-sm text-green-100">Professional-grade venues</div>
            </div>
            <div>
              <Shield className="h-8 w-8 mx-auto mb-2" />
              <div className="font-semibold">Safety First</div>
              <div className="text-sm text-green-100">Comprehensive safety protocols</div>
            </div>
            <div>
              <Star className="h-8 w-8 mx-auto mb-2" />
              <div className="font-semibold">Premium Experience</div>
              <div className="text-sm text-green-100">Best-in-class amenities</div>
            </div>
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-8 bg-gray-800 rounded-lg p-6 text-center text-white"
        >
          <h3 className="text-xl font-semibold mb-2">Questions about Our Facilities?</h3>
          <p className="text-gray-300 mb-4">
            Contact us for more information about our venues and amenities
          </p>
          <a
            href="mailto:plljuniorsnh@gmail.com"
            className="inline-flex items-center space-x-2 bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-medium transition-colors duration-300"
          >
            <Mail className="h-4 w-4" />
            <span>Email Us</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
