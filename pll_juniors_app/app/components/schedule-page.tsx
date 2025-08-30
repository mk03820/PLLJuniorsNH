
'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Filter, Search, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { parseScheduleCSV, getVenueName, formatTime, formatDate, getWeekOfSeason, type ScheduleGame } from '@/lib/schedule-parser';

export function SchedulePage() {
  const [mounted, setMounted] = useState(false);
  const [games, setGames] = useState<ScheduleGame[]>([]);
  const [filteredGames, setFilteredGames] = useState<ScheduleGame[]>([]);
  const [filters, setFilters] = useState({
    ageGroup: 'all',
    gender: 'all',
    team: 'all',
    venue: 'all'
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    loadScheduleData();
  }, []);

  useEffect(() => {
    if (mounted) {
      filterGames();
    }
  }, [filters, searchTerm, games, mounted]);

  const loadScheduleData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/pll_juniors_schedule.csv');
      const csvText = await response.text();
      const gameData = parseScheduleCSV(csvText);
      
      setGames(gameData);
    } catch (error) {
      console.error('Error loading schedule:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterGames = () => {
    let filtered = games.filter(game => {
      const matchesAge = filters.ageGroup === 'all' || game.age_group === filters.ageGroup;
      const matchesGender = filters.gender === 'all' || game.gender === filters.gender;
      const matchesTeam = filters.team === 'all' || 
        game.home.toLowerCase().includes(filters.team.toLowerCase()) ||
        game.away.toLowerCase().includes(filters.team.toLowerCase());
      const matchesVenue = filters.venue === 'all' || 
        getVenueName(game.venue_id).toLowerCase().includes(filters.venue.toLowerCase());
      const matchesSearch = searchTerm === '' ||
        game.home.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.away.toLowerCase().includes(searchTerm.toLowerCase()) ||
        getVenueName(game.venue_id).toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesAge && matchesGender && matchesTeam && matchesVenue && matchesSearch;
    });
    
    // Sort by date and time
    filtered.sort((a, b) => {
      const dateTimeA = new Date(`${a.date} ${a.start_time}`);
      const dateTimeB = new Date(`${b.date} ${b.start_time}`);
      return dateTimeA.getTime() - dateTimeB.getTime();
    });
    
    setFilteredGames(filtered);
  };

  // Group games by week
  const gamesByWeek = filteredGames.reduce((acc, game) => {
    const week = getWeekOfSeason(game.date);
    if (!acc[week]) {
      acc[week] = [];
    }
    acc[week].push(game);
    return acc;
  }, {} as Record<number, ScheduleGame[]>);

  const uniqueAgeGroups = [...new Set(games.map(g => g.age_group))].sort();
  const uniqueGenders = [...new Set(games.map(g => g.gender))].sort();
  const uniqueTeams = [...new Set([...games.map(g => g.home), ...games.map(g => g.away)])].sort();
  const uniqueVenues = [...new Set(games.map(g => getVenueName(g.venue_id)))].sort();

  if (!mounted) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-gray-900">Game</span> <span className="chaos-red">Schedule</span>
          </h1>
          <p className="text-lg text-gray-600">
            Complete schedule for the 2025 PLL & WLL Juniors NH season
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-lg p-6 mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-gray-500" />
            <h3 className="text-lg font-semibold text-gray-900">Filter Games</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search teams, venues..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age Group</label>
              <Select value={filters.ageGroup} onValueChange={(value) => setFilters({...filters, ageGroup: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="All Ages" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ages</SelectItem>
                  {uniqueAgeGroups.map(age => (
                    <SelectItem key={age} value={age}>{age}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
              <Select value={filters.gender} onValueChange={(value) => setFilters({...filters, gender: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="All Genders" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genders</SelectItem>
                  {uniqueGenders.map(gender => (
                    <SelectItem key={gender} value={gender}>{gender}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Team</label>
              <Select value={filters.team} onValueChange={(value) => setFilters({...filters, team: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="All Teams" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Teams</SelectItem>
                  {uniqueTeams.map(team => (
                    <SelectItem key={team} value={team}>{team}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Venue</label>
              <Select value={filters.venue} onValueChange={(value) => setFilters({...filters, venue: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="All Venues" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Venues</SelectItem>
                  {uniqueVenues.map(venue => (
                    <SelectItem key={venue} value={venue}>{venue}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </motion.div>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-lg text-gray-600">Loading schedule...</div>
          </div>
        ) : (
          <>
            {/* Games by Week */}
            <div className="space-y-8">
              {Object.entries(gamesByWeek)
                .sort(([a], [b]) => parseInt(a) - parseInt(b))
                .map(([week, weekGames]) => (
                  <motion.div
                    key={week}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: parseInt(week) * 0.1 }}
                    className="bg-white rounded-lg shadow-lg overflow-hidden"
                  >
                    <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-4">
                      <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        Week {week}
                      </h2>
                    </div>
                    
                    <div className="p-6">
                      <div className="grid gap-4">
                        {weekGames.map((game) => (
                          <Card key={game.id} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-red-500">
                            <CardContent className="p-4">
                              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                                <div className="flex flex-col">
                                  <div className="text-sm text-gray-500 mb-1">
                                    {formatDate(game.date)}
                                  </div>
                                  <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <Clock className="h-4 w-4" />
                                    {formatTime(game.start_time)} - {formatTime(game.end_time)}
                                  </div>
                                </div>
                                
                                <div className="text-center">
                                  <div className="flex items-center justify-center gap-3">
                                    <div className="text-right">
                                      <div className="font-semibold text-gray-900">{game.home}</div>
                                      <div className="text-sm text-gray-500">Home</div>
                                    </div>
                                    <div className="chaos-red font-bold text-lg">VS</div>
                                    <div className="text-left">
                                      <div className="font-semibold text-gray-900">{game.away}</div>
                                      <div className="text-sm text-gray-500">Away</div>
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="flex flex-col items-center">
                                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                                    <MapPin className="h-4 w-4" />
                                    {getVenueName(game.venue_id)}
                                  </div>
                                  <div className="text-sm font-medium text-gray-700">
                                    Field {game.field}
                                  </div>
                                </div>
                                
                                <div className="flex flex-wrap gap-2 justify-center">
                                  <Badge variant="secondary">
                                    {game.age_group} {game.gender}
                                  </Badge>
                                  <Badge variant="outline" className="chaos-red border-red-500 text-red-700">
                                    {game.division_id.replace('_', ' ').toUpperCase()}
                                  </Badge>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>

            {filteredGames.length === 0 && !loading && (
              <div className="text-center py-12">
                <div className="text-lg text-gray-600 mb-2">No games found</div>
                <div className="text-sm text-gray-500">Try adjusting your filters or search term</div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
