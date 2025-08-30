
'use client';

import { useState, useEffect } from 'react';
import { Users, Trophy, Shield, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

const teams = [
  {
    name: 'Cocheco',
    description: 'Strong defensive team with excellent ball movement and strategic play.',
    color: 'from-blue-600 to-blue-700',
    icon: Shield,
    stats: { wins: 0, games: 0 }
  },
  {
    name: 'Marshwood',
    description: 'Fast-paced offensive team known for quick transitions and scoring.',
    color: 'from-green-600 to-green-700', 
    icon: Target,
    stats: { wins: 0, games: 0 }
  },
  {
    name: 'Noble',
    description: 'Balanced team with strong fundamentals and teamwork.',
    color: 'from-purple-600 to-purple-700',
    icon: Trophy,
    stats: { wins: 0, games: 0 }
  },
  {
    name: 'Free Agent',
    description: 'Developing players gaining experience and building skills.',
    color: 'from-orange-600 to-orange-700',
    icon: Users,
    stats: { wins: 0, games: 0 }
  }
];

export function TeamsOverview() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">
            <span className="text-gray-900">Our</span>{' '}
            <span className="chaos-red">Teams</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            PLL & WLL Juniors NH features four competitive teams across multiple age groups and divisions, 
            each bringing their own unique style and strengths to the field.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teams.map((team, index) => {
            const Icon = team.icon;
            return (
              <motion.div
                key={team.name}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 h-full">
                  <CardContent className="p-6">
                    <div className={`bg-gradient-to-r ${team.color} rounded-lg p-4 mb-4 text-center`}>
                      <Icon className="h-8 w-8 text-white mx-auto mb-2" />
                      <h3 className="text-xl font-bold text-white">{team.name}</h3>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4 text-center">
                      {team.description}
                    </p>
                    
                    <div className="border-t pt-4">
                      <div className="text-center">
                        <div className="text-sm text-gray-500 mb-1">Season Record</div>
                        <div className="font-semibold text-gray-900">
                          Coming Soon
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center bg-gray-50 rounded-lg p-8"
        >
          <h3 className="text-xl font-semibold mb-4">
            <span className="text-gray-900">Join</span>{' '}
            <span className="chaos-red">PLL & WLL Juniors NH</span>
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Ready to be part of the action? Our teams compete across U10, U12, and U14 divisions 
            for both boys and girls. Contact us to learn more about joining our league.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white rounded-lg px-6 py-3 shadow-md">
              <div className="text-sm text-gray-500">Age Groups</div>
              <div className="font-semibold chaos-red">U10 • U12 • U14</div>
            </div>
            <div className="bg-white rounded-lg px-6 py-3 shadow-md">
              <div className="text-sm text-gray-500">Divisions</div>
              <div className="font-semibold chaos-red">Boys • Girls</div>
            </div>
            <div className="bg-white rounded-lg px-6 py-3 shadow-md">
              <div className="text-sm text-gray-500">Season</div>
              <div className="font-semibold chaos-red">Nov 2025 - Dec 2025</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
