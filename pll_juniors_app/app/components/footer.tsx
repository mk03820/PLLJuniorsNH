
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Mail, Calendar, Trophy, Shield, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const navigation = [
  { name: 'Schedule', href: '/schedule', icon: Calendar },
  { name: 'Jamboree', href: '/jamboree', icon: Trophy },
  { name: 'Rules', href: '/rules', icon: Shield },
  { name: 'Facilities', href: '/facilities', icon: MapPin },
];

export function Footer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="chaos-red font-bold text-xl">PLL & WLL</div>
                <div className="text-white font-semibold">JUNIORS NH</div>
              </div>
              <p className="text-gray-300 max-w-md">
                Premier and Women's Lacrosse League Juniors serving New Hampshire and Massachusetts 
                with competitive youth lacrosse programs across multiple age groups and divisions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6"
            >
              <h3 className="text-lg font-semibold mb-3">Contact Information</h3>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 chaos-yellow" />
                <a 
                  href="mailto:plljuniorsnh@gmail.com" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  plljuniorsnh@gmail.com
                </a>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <nav className="space-y-3">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
                    >
                      <Icon className="h-4 w-4 group-hover:chaos-yellow transition-colors" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          </div>

          {/* Season Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold mb-4">Season 2025</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-gray-400">Age Groups</div>
                  <div className="text-white">U10, U12, U14</div>
                </div>
                <div>
                  <div className="text-gray-400">Divisions</div>
                  <div className="text-white">Boys & Girls</div>
                </div>
                <div>
                  <div className="text-gray-400">Season Dates</div>
                  <div className="text-white">Nov - Dec 2025</div>
                </div>
                <div>
                  <div className="text-gray-400">Format</div>
                  <div className="text-white">6v6 PLL Rules</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="border-t border-gray-800 mt-8 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 PLL & WLL Juniors NH. All rights reserved.
            </div>
            <div className="text-gray-400 text-sm">
              Powered by Premier & Women's Lacrosse League
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
