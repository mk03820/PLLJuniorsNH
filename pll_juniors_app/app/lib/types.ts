
export interface Game {
  id: string;
  date: Date;
  startTime: string;
  endTime: string;
  field: string;
  venue: string;
  divisionId: string;
  ageGroup: string;
  gender: string;
  homeTeam: string;
  awayTeam: string;
  isJamboree: boolean;
}

export interface Team {
  id: string;
  name: string;
  description?: string;
  logoUrl?: string;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode?: string;
  description?: string;
  amenities?: string;
  directions?: string;
}

export interface FilterOptions {
  ageGroup: string;
  gender: string;
  team: string;
  venue: string;
}
