
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, Users, Trophy, Shield } from 'lucide-react';

export function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full aspect-video bg-gray-800">
          <Image
            src="/4x5_SignUp.jpg"
            alt="PLL Juniors CHAOS Team"
            fill
            className="object-cover object-center opacity-40"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="chaos-red">PLL & WLL</span>{' '}
            <span className="text-white">JUNIORS</span>{' '}
            <span className="chaos-yellow">NH</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Premier and Women's Lacrosse League Juniors serving New Hampshire and Massachusetts with competitive play, professional coaching, and championship-level facilities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-12"
        >
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 mx-auto">
            <Play className="h-5 w-5" />
            <span>SIGN UP TO PLAY NOW</span>
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-6 hover:bg-black/50 transition-all duration-300 group">
            <Users className="h-8 w-8 chaos-yellow mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-2xl font-bold text-white">4</div>
            <div className="text-sm text-gray-300">Teams</div>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-6 hover:bg-black/50 transition-all duration-300 group">
            <Trophy className="h-8 w-8 chaos-yellow mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-2xl font-bold text-white">3</div>
            <div className="text-sm text-gray-300">Age Groups</div>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-6 hover:bg-black/50 transition-all duration-300 group">
            <Shield className="h-8 w-8 chaos-yellow mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-2xl font-bold text-white">108+</div>
            <div className="text-sm text-gray-300">Games</div>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-6 hover:bg-black/50 transition-all duration-300 group">
            <Play className="h-8 w-8 chaos-yellow mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-2xl font-bold text-white">2</div>
            <div className="text-sm text-gray-300">Premier Venues</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
