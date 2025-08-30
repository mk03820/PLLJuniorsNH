
'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Trophy, Users, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { parseScheduleCSV, getVenueName, formatTime, formatDate, type ScheduleGame } from '@/lib/schedule-parser';

export function JamboreePage() {
  const [mounted, setMounted] = useState(false);
  const [jamboreeGames, setJamboreeGames] = useState<ScheduleGame[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    loadJamboreeData();
  }, []);

  const loadJamboreeData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/pll_juniors_jamboree_schedule.csv');
      const csvText = await response.text();
      const gameData = parseScheduleCSV(csvText);
      
      // Sort games by time
      gameData.sort((a, b) => {
        const timeA = new Date(`${a.date} ${a.start_time}`);
        const timeB = new Date(`${b.date} ${b.start_time}`);
        return timeA.getTime() - timeB.getTime();
      });
      
      setJamboreeGames(gameData);
    } catch (error) {
      console.error('Error loading jamboree schedule:', error);
    } finally {
      setLoading(false);
    }
  };

  // Group games by time slot for better organization
  const gamesByTimeSlot = jamboreeGames.reduce((acc, game) => {
    const timeSlot = game.start_time;
    if (!acc[timeSlot]) {
      acc[timeSlot] = [];
    }
    acc[timeSlot].push(game);
    return acc;
  }, {} as Record<string, ScheduleGame[]>);

  if (!mounted) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center items-center gap-3 mb-4">
            <Trophy className="h-12 w-12 chaos-yellow" />
            <h1 className="text-4xl font-bold">
              <span className="text-gray-900">Championship</span>{' '}
              <span className="chaos-red">Jamboree</span>
            </h1>
            <Trophy className="h-12 w-12 chaos-yellow" />
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            The season culminates with our Championship Jamboree at Maple's Crossing - 
            where champions are made and memories are created!
          </p>
        </motion.div>

        {/* Event Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-red-600 to-red-700 rounded-lg shadow-xl p-8 mb-8 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <Calendar className="h-8 w-8 chaos-yellow mb-2" />
              <div className="text-sm opacity-90">Date</div>
              <div className="text-xl font-bold">December 13, 2025</div>
              <div className="text-sm opacity-90">Saturday</div>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="h-8 w-8 chaos-yellow mb-2" />
              <div className="text-sm opacity-90">Venue</div>
              <div className="text-xl font-bold">Maple's Crossing</div>
              <div className="text-sm opacity-90">Amesbury, MA</div>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-8 w-8 chaos-yellow mb-2" />
              <div className="text-sm opacity-90">Time</div>
              <div className="text-xl font-bold">2:00 PM - 8:00 PM</div>
              <div className="text-sm opacity-90">All Day Event</div>
            </div>
          </div>
        </motion.div>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-lg text-gray-600">Loading jamboree schedule...</div>
          </div>
        ) : (
          <>
            {/* Schedule by Time Slot */}
            <div className="space-y-8">
              {Object.entries(gamesByTimeSlot)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([timeSlot, games], index) => (
                  <motion.div
                    key={timeSlot}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-lg shadow-lg overflow-hidden"
                  >
                    <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-4">
                      <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Clock className="h-5 w-5 chaos-yellow" />
                        {formatTime(timeSlot)} Time Slot
                      </h2>
                      <p className="text-gray-300 text-sm">
                        {games.length} game{games.length !== 1 ? 's' : ''} across multiple fields
                      </p>
                    </div>
                    
                    <div className="p-6">
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {games.map((game) => (
                          <Card key={game.id} className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-yellow-500 bg-gradient-to-br from-white to-gray-50">
                            <CardContent className="p-4">
                              <div className="text-center mb-4">
                                <Badge variant="secondary" className="mb-2">
                                  Field {game.field}
                                </Badge>
                                <div className="text-sm text-gray-500 mb-1">
                                  {formatTime(game.start_time)} - {formatTime(game.end_time)}
                                </div>
                              </div>
                              
                              <div className="text-center mb-4">
                                <div className="flex items-center justify-center gap-2 mb-2">
                                  <div className="text-center">
                                    <div className="font-semibold text-gray-900 text-sm">{game.home}</div>
                                  </div>
                                  <Star className="h-4 w-4 chaos-yellow flex-shrink-0" />
                                  <div className="text-center">
                                    <div className="font-semibold text-gray-900 text-sm">{game.away}</div>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="flex flex-wrap gap-1 justify-center">
                                <Badge variant="outline" className="text-xs">
                                  {game.age_group}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {game.gender}
                                </Badge>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>

            {/* Event Information */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 bg-white rounded-lg shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold mb-6 text-center">
                <span className="text-gray-900">Jamboree</span>{' '}
                <span className="chaos-red">Information</span>
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Trophy className="h-5 w-5 chaos-yellow" />
                    Event Highlights
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Championship games across all age groups</li>
                    <li>• Professional-quality fields and facilities</li>
                    <li>• Awards ceremony for all participants</li>
                    <li>• Team photos and memories</li>
                    <li>• Food and refreshments available</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5 chaos-red" />
                    What to Bring
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Full lacrosse equipment and uniform</li>
                    <li>• Water bottles and snacks</li>
                    <li>• Folding chairs for spectators</li>
                    <li>• Camera for team photos</li>
                    <li>• Positive team spirit!</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 text-center bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-2 chaos-red">Questions?</h3>
                <p className="text-gray-700">
                  Contact us at{' '}
                  <a href="mailto:plljuniorsnh@gmail.com" className="chaos-red hover:underline font-medium">
                    plljuniorsnh@gmail.com
                  </a>
                </p>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
