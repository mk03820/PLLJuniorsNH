
'use client';

import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function ContactCTA() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="py-16 bg-gradient-to-r from-red-600 to-red-700">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Join <span className="chaos-yellow">PLL & WLL Juniors NH</span>?
          </h2>
          <p className="text-xl text-red-100 max-w-3xl mx-auto">
            Get in touch with us for registration information, schedule updates, 
            or any questions about our youth lacrosse programs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-semibold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-yellow-500 rounded-full p-3">
                    <Mail className="h-5 w-5 text-black" />
                  </div>
                  <div>
                    <div className="text-sm text-red-200">Email</div>
                    <a 
                      href="mailto:plljuniorsnh@gmail.com" 
                      className="text-white font-medium hover:chaos-yellow transition-colors"
                    >
                      plljuniorsnh@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="bg-yellow-500 rounded-full p-3">
                    <MapPin className="h-5 w-5 text-black" />
                  </div>
                  <div>
                    <div className="text-sm text-red-200">Primary Venues</div>
                    <div className="text-white font-medium">
                      St. Thomas High School, Dover NH<br />
                      Maple's Crossing, Amesbury MA
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="bg-yellow-500 rounded-full p-3">
                    <Clock className="h-5 w-5 text-black" />
                  </div>
                  <div>
                    <div className="text-sm text-red-200">Season</div>
                    <div className="text-white font-medium">
                      November - December 2025
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Quick Facts</h3>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold chaos-yellow">3</div>
                  <div className="text-sm text-red-200">Age Groups</div>
                  <div className="text-white text-sm">U10, U12, U14</div>
                </div>
                <div>
                  <div className="text-2xl font-bold chaos-yellow">4</div>
                  <div className="text-sm text-red-200">Teams</div>
                  <div className="text-white text-sm">All Divisions</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Get Started Today</h3>
              <p className="text-red-100 mb-8">
                Send us an email and we'll get back to you with all the information 
                you need to get your young athlete on the field!
              </p>
              
              <Button 
                size="lg"
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 text-lg"
                onClick={() => window.open('mailto:plljuniorsnh@gmail.com?subject=PLL & WLL Juniors NH Registration Inquiry', '_blank')}
              >
                <Send className="h-5 w-5 mr-2" />
                Send Email Now
              </Button>
              
              <div className="mt-6 text-sm text-red-200">
                Response time: Usually within 24 hours
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-black/20 rounded-lg p-4 text-center">
                <div className="text-lg font-bold text-white">Boys & Girls</div>
                <div className="text-sm text-red-200">All Welcome</div>
              </div>
              <div className="bg-black/20 rounded-lg p-4 text-center">
                <div className="text-lg font-bold text-white">6v6 Format</div>
                <div className="text-sm text-red-200">PLL Rules</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
