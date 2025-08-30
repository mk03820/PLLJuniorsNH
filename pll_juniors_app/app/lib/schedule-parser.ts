
// Parser for CSV schedule data to ensure exact 1:1 mapping

export interface ScheduleGame {
  id: string;
  date: string;
  start_time: string;
  end_time: string;
  field: string;
  venue_id: string;
  division_id: string;
  age_group: string;
  gender: string;
  home: string;
  away: string;
}

export function parseScheduleCSV(csvText: string): ScheduleGame[] {
  const lines = csvText.split('\n').filter(line => line.trim() && !line.startsWith('|'));
  if (lines.length === 0) return [];
  
  const headers = lines[0].split(',').map(h => h.trim());
  const games: ScheduleGame[] = [];
  
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    if (values.length >= 11) {
      games.push({
        id: values[0],
        date: values[1],
        start_time: values[2],
        end_time: values[3],
        field: values[4],
        venue_id: values[5],
        division_id: values[6],
        age_group: values[7],
        gender: values[8],
        home: values[9],
        away: values[10]
      });
    }
  }
  
  return games;
}

export function getVenueName(venue_id: string): string {
  switch (venue_id) {
    case 'st_thomas':
      return 'St. Thomas High School';
    case 'maples_crossing':
      return "Maple's Crossing";
    case 'kickoff_field':
      return 'Season Kickoff Field';
    default:
      return venue_id;
  }
}

export function formatTime(time: string): string {
  // Convert 24-hour time to 12-hour format
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${minutes} ${ampm}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function getWeekOfSeason(dateString: string): number {
  const gameDate = new Date(dateString);
  const seasonStart = new Date('2025-11-01'); // First game date
  const diffTime = gameDate.getTime() - seasonStart.getTime();
  const diffWeeks = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7));
  return diffWeeks + 1;
}
