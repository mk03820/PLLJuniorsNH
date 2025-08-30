
import { Game, Venue } from './types';

// Sample venues data
export const venues: Venue[] = [
  {
    id: 'maples_crossing',
    name: "Maple's Crossing",
    address: '12 South Hunt Road',
    city: 'Amesbury',
    state: 'MA',
    zipCode: '01913',
    description: 'State-of-the-art indoor and outdoor turf facilities with climate-controlled dome and professional amenities.',
    amenities: 'Indoor turf field, outdoor field, ample parking, restrooms, fitness area, food options',
    directions: 'Located off Route 495, Exit 54. Easily accessible from Northern Massachusetts and Southern New Hampshire.'
  },
  {
    id: 'st_thomas',
    name: 'St. Thomas Aquinas High School',
    address: '197 Dover Point Road',
    city: 'Dover',
    state: 'NH',
    zipCode: '03820',
    description: 'Multi-purpose turf stadium with professional athletic facilities and established lacrosse programs.',
    amenities: 'Turf stadium, athletic training staff, streaming capabilities, established lacrosse programs',
    directions: 'Located on Dover Point Road. Contact Athletic Director for specific directions and rental information.'
  },
  {
    id: 'kickoff_field',
    name: 'Season Kickoff Field',
    address: 'TBD',
    city: 'TBD',
    state: 'NH',
    description: 'Special venue for season opening games and tournaments.',
    amenities: 'Multiple fields, tournament setup',
    directions: 'Details will be provided closer to event date.'
  }
];

// Rules content extracted from PDF
export const rulesContent = {
  gamePlay: {
    title: 'Game Play',
    content: [
      '12 Players per roster',
      '6 Players on the field (5 runners + 1 goalie per team)',
      'Faceoffs and draws at start of game + half',
      'Goalies clear the ball after every goal',
      'No body checking',
      'No chasing shots',
      'Offside only if the goalie crosses the centerline',
      'Substitutions are made on the fly'
    ]
  },
  equipment: {
    title: 'Equipment',
    content: [
      'Field Stick: 40-72" (Boys: 40-42", Girls: 40-43.5")',
      'Goalie Stick: Regulation size',
      'Required Equipment: Mouthguard, Gloves, Helmet and chinstrap',
      'Boys Additional: Chest protection, Elbow pads',
      'Goalkeeper Additional: Throat guard',
      'Cleats or turf shoes depending on venue'
    ]
  },
  fieldDimensions: {
    title: 'Field Dimensions',
    content: [
      'PLL Juniors Modified: 60 yards long x 30 yards wide',
      '12U+ may play on official sized fields (76 x 39 yards)',
      'Younger ages recommended for modified fields',
      'Leagues may alter dimensions per venue availability'
    ]
  },
  gameTimings: {
    title: 'Game Timings',
    content: [
      'PLL Play Sixes Leagues: 2 x 16 minute running clock halves, 5 minute half time',
      'PLL Play Tournaments: 2 x 12 minute running clock halves, 3 minute half time',
      'Timeouts: One per game per team (30 seconds)',
      'Shot Clock: 30 seconds if available',
      'Start of Play: Face off or draw at game start and halves'
    ]
  }
};
