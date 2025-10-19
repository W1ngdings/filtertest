/**
 * MOCK DATA FILE
 * 
 * This file contains all the test data for the application.
 * In production, this will be replaced with Firebase data.
 * 
 * Data Structure:
 * - LOCATIONS: Array of location objects, each with embedded sports
 * - MOCK_POSTS: Array of post objects that reference locations and sports
 */

// ============================================================================
// LOCATIONS DATA
// ============================================================================
// Each location represents a physical place where sports can be played
// Sports are directly attached to locations because they don't change
// (e.g., a tennis court will always have tennis, it won't become a basketball court)

export const LOCATIONS = [
  {
    id: 1, // Unique identifier for this location
    name: 'Central Park', // Display name
    coordinates: { lat: 40.785091, lng: -73.968285 }, // GPS coordinates for map display
    description: 'Large urban park with multiple sports facilities',
    sports: [ // Array of sports available at THIS location only
      { id: 'football', name: 'Football', icon: '⚽' },
      { id: 'basketball', name: 'Basketball', icon: '🏀' },
      { id: 'running', name: 'Running', icon: '🏃' }
    ]
  },
  {
    id: 2,
    name: 'Riverside Courts',
    coordinates: { lat: 40.712776, lng: -74.005974 },
    description: 'Tennis and basketball courts by the river',
    sports: [
      { id: 'tennis', name: 'Tennis', icon: '🎾' },
      { id: 'basketball', name: 'Basketball', icon: '🏀' }
    ]
  },
  {
    id: 3,
    name: 'Beach Sports Arena',
    coordinates: { lat: 40.574080, lng: -73.983280 },
    description: 'Beach volleyball courts and swimming area',
    sports: [
      { id: 'volleyball', name: 'Volleyball', icon: '🏐' },
      { id: 'swimming', name: 'Swimming', icon: '🏊' },
      { id: 'running', name: 'Running', icon: '🏃' }
    ]
  },
  {
    id: 4,
    name: 'Downtown Skate Park',
    coordinates: { lat: 40.748817, lng: -73.985428 },
    description: 'Urban skate park with basketball courts',
    sports: [
      { id: 'skateboarding', name: 'Skateboarding', icon: '🛹' },
      { id: 'basketball', name: 'Basketball', icon: '🏀' }
    ]
  },
  {
    id: 5,
    name: 'Community Sports Complex',
    coordinates: { lat: 40.689247, lng: -74.044502 },
    description: 'Multi-purpose sports complex with various facilities',
    sports: [
      { id: 'football', name: 'Football', icon: '⚽' },
      { id: 'tennis', name: 'Tennis', icon: '🎾' },
      { id: 'basketball', name: 'Basketball', icon: '🏀' },
      { id: 'volleyball', name: 'Volleyball', icon: '🏐' },
      { id: 'running', name: 'Running', icon: '🏃' }
    ]
  }
];

// ============================================================================
// POSTS DATA
// ============================================================================
// Posts are created by users to organize sports activities
// Each post MUST reference:
// - A valid locationId (from LOCATIONS array above)
// - A valid sportId (that exists in that location's sports array)

export const MOCK_POSTS = [
  {
    id: 1, // Unique post identifier
    locationId: 1, // References Central Park (id: 1)
    sportId: 'football', // References one of Central Park's sports
    author: 'John Doe', // Person who created the post
    title: 'Looking for players this Saturday',
    content: 'Need 4 more players for a friendly match. Starts at 10 AM.',
    timestamp: new Date('2025-10-15T10:00:00'), // When the activity happens
    participants: 6, // Current number of people who joined
    maxParticipants: 10 // Maximum allowed participants
  },
  {
    id: 2,
    locationId: 1, // Also at Central Park
    sportId: 'basketball', // Different sport, but valid for Central Park
    author: 'Jane Smith',
    title: '3v3 Basketball Game',
    content: 'Casual 3v3 game, all skill levels welcome!',
    timestamp: new Date('2025-10-16T14:00:00'),
    participants: 4,
    maxParticipants: 6
  },
  {
    id: 3,
    locationId: 2, // Riverside Courts
    sportId: 'tennis', // Valid sport for Riverside Courts
    author: 'Mike Johnson',
    title: 'Tennis Partner Wanted',
    content: 'Looking for intermediate level tennis partner for doubles.',
    timestamp: new Date('2025-10-17T09:00:00'),
    participants: 2,
    maxParticipants: 4
  },
  {
    id: 4,
    locationId: 3, // Beach Sports Arena
    sportId: 'volleyball', // Valid sport for Beach Sports Arena
    author: 'Sarah Wilson',
    title: 'Beach Volleyball Tournament',
    content: 'Organizing a small beach volleyball tournament. Join us!',
    timestamp: new Date('2025-10-18T16:00:00'),
    participants: 8,
    maxParticipants: 12
  },
  {
    id: 5,
    locationId: 4, // Downtown Skate Park
    sportId: 'skateboarding', // Valid sport for Downtown Skate Park
    author: 'Alex Brown',
    title: 'Skate Session',
    content: 'Afternoon skate session, bringing my camera for some shots.',
    timestamp: new Date('2025-10-19T15:00:00'),
    participants: 3,
    maxParticipants: 8
  }
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Gets all unique sports from all locations
 * Useful for showing a complete list of sports in filter dropdowns
 * 
 * @returns {Array} Array of unique sport objects
 * 
 * Example output:
 * [
 *   { id: 'football', name: 'Football', icon: '⚽' },
 *   { id: 'basketball', name: 'Basketball', icon: '🏀' },
 *   ...
 * ]
 */
export const getAllSports = () => {
  // Use a Map to avoid duplicates (same sport at multiple locations)
  const sportsMap = new Map();
  
  // Loop through each location
  LOCATIONS.forEach(location => {
    // Loop through each sport at this location
    location.sports.forEach(sport => {
      // Only add if we haven't seen this sport ID before
      if (!sportsMap.has(sport.id)) {
        sportsMap.set(sport.id, sport);
      }
    });
  });
  
  // Convert Map to Array and return
  return Array.from(sportsMap.values());
};
