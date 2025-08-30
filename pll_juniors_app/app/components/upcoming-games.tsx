
'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { parseScheduleCSV, getVenueName, formatTime, formatDate, type ScheduleGame } from '@/lib/schedule-parser';
import Link from 'next/link';

export function UpcomingGames() {
  const [mounted, setMounted] = useState(false);
  const [upcomingGames, setUpcomingGames] = useState<ScheduleGame[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    loadUpcomingGames();
  }, []);

  const loadUpcomingGames = async () => {
    try {
      setLoading(true);
      const response = await fetch('/pll_juniors_schedule.csv');
      const csvText = await response.text();
      const gameData = parseScheduleCSV(csvText);
      
      // Get current date and filter for upcoming games
      const now = new Date();
      const upcoming = gameData
        .filter(game => {
          const gameDate = new Date(`${game.date} ${game.start_time}`);
          return gameDate > now;
        })
        .sort((a, b) => {
          const dateA = new Date(`${a.date} ${a.start_time}`);
          const dateB = new Date(`${b.date} ${b.start_time}`);
          return dateA.getTime() - dateB.getTime();
        })
        .slice(0, 6); // Show next 6 games
      
      setUpcomingGames(upcoming);
    } catch (error) {
      console.error('Error loading upcoming games:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <section className="py-16 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">
            <span className="text-gray-900">Upcoming</span>{' '}
            <span className="chaos-red">Games</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Don't miss the action! Here are the next games coming up in the PLL & WLL Juniors NH season.
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center py-8">
            <div className="text-lg text-gray-600">Loading upcoming games...</div>
          </div>
        ) : upcomingGames.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {upcomingGames.map((game, index) => (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-red-500 h-full">
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="secondary">
                            {game.age_group} {game.gender}
                          </Badge>
                          <div className="text-sm text-gray-500">
                            Game #{game.id}
                          </div>
                        </div>
                        <div className="text-sm text-gray-600 mb-1">
                          {formatDate(game.date)}
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                          <Clock className="h-4 w-4" />
                          {formatTime(game.start_time)} - {formatTime(game.end_time)}
                        </div>
                      </div>

                      <div className="text-center mb-4">
                        <div className="flex items-center justify-center gap-2">
                          <div className="text-center">
                            <div className="font-semibold text-gray-900">{game.home}</div>
                            <div className="text-xs text-gray-500">Home</div>
                          </div>
                          <div className="chaos-red font-bold">VS</div>
                          <div className="text-center">
                            <div className="font-semibold text-gray-900">{game.away}</div>
                            <div className="text-xs text-gray-500">Away</div>
                          </div>
                        </div>
                      </div>

                      <div className="border-t pt-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600 justify-center">
                          <MapPin className="h-4 w-4" />
                          <span>{getVenueName(game.venue_id)}</span>
                        </div>
                        <div className="text-center text-sm text-gray-500 mt-1">
                          Field {game.field}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <Link href="/schedule">
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white">
                  View Full Schedule
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="text-lg text-gray-600 mb-2">No upcoming games scheduled</div>
            <div className="text-sm text-gray-500">Check back soon for schedule updates!</div>
            <Link href="/schedule" className="inline-block mt-4">
              <Button variant="outline">
                View Full Schedule
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
