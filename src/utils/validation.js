/**
 * VALIDATION UTILITIES
 * 
 * This file contains helper functions for:
 * - Validating posts before creation
 * - Checking if sports are available at locations
 * - Filtering posts by location and sport
 * 
 * These functions ensure data integrity throughout the app
 */

// ============================================================================
// SPORT-LOCATION VALIDATION
// ============================================================================

/**
 * Checks if a specific sport is available at a given location
 * 
 * IMPORTANT: This prevents users from creating invalid posts
 * (e.g., trying to create a tennis post at a location without tennis courts)
 * 
 * @param {Object} location - The location object with sports array
 * @param {string} sportId - The sport ID to check (e.g., 'football', 'tennis')
 * @returns {boolean} - true if sport exists at location, false otherwise
 * 
 * Example:
 * const centralPark = { id: 1, sports: [{ id: 'football' }, { id: 'basketball' }] }
 * isSportAvailableAtLocation(centralPark, 'football') // returns true
 * isSportAvailableAtLocation(centralPark, 'tennis')   // returns false
 */
export const isSportAvailableAtLocation = (location, sportId) => {
  // Safety check: make sure location exists and has a sports array
  if (!location || !location.sports) {
    return false;
  }
  
  // Check if any sport in the location's sports array matches the sportId
  // .some() returns true if at least one sport matches
  return location.sports.some(sport => sport.id === sportId);
};

/**
 * Gets all sports available at a specific location
 * 
 * Used to populate sport dropdown when a location is selected
 * 
 * @param {Object} location - The location object
 * @returns {Array} - Array of sport objects available at this location
 * 
 * Example:
 * const centralPark = { id: 1, sports: [{ id: 'football', name: 'Football' }] }
 * getAvailableSportsForLocation(centralPark) // returns [{ id: 'football', name: 'Football' }]
 */
export const getAvailableSportsForLocation = (location) => {
  // Safety check
  if (!location || !location.sports) {
    return []; // Return empty array if no location or no sports
  }
  
  // Return the sports array directly (sports are embedded in location)
  return location.sports;
};

// ============================================================================
// POST VALIDATION
// ============================================================================

/**
 * Validates all post data before creating a new post
 * 
 * Checks:
 * - Title is not empty
 * - Content is not empty
 * - Sport is selected
 * - Sport is available at the selected location (KEY VALIDATION!)
 * - Max participants is valid
 * 
 * @param {Object} postData - The post data to validate
 * @param {Object} location - The location where post will be created
 * @returns {Object} - { isValid: boolean, errors: Array<string> }
 * 
 * Example:
 * const post = { title: 'Game', sportId: 'tennis', ... }
 * const location = { id: 1, sports: [{ id: 'football' }] }
 * validatePost(post, location)
 * // returns { isValid: false, errors: ['Selected sport is not available at Central Park'] }
 */
export const validatePost = (postData, location) => {
  const errors = []; // Array to collect all validation errors

  // Check if title exists and is not just whitespace
  if (!postData.title || postData.title.trim().length === 0) {
    errors.push('Title is required');
  }

  // Check if content exists and is not just whitespace
  if (!postData.content || postData.content.trim().length === 0) {
    errors.push('Content is required');
  }

  // Check sport selection and availability
  if (!postData.sportId) {
    errors.push('Sport selection is required');
  } else if (!isSportAvailableAtLocation(location, postData.sportId)) {
    // This is the KEY validation - ensures sport exists at location
    errors.push(`Selected sport is not available at ${location.name}`);
  }

  // Check max participants is a valid number
  if (postData.maxParticipants && postData.maxParticipants < 1) {
    errors.push('Maximum participants must be at least 1');
  }

  // Return validation result
  return {
    isValid: errors.length === 0, // true if no errors found
    errors // array of error messages
  };
};

// ============================================================================
// POST FILTERING
// ============================================================================

/**
 * Filters posts by location and/or sport
 * 
 * Used by the Filter component to show only relevant posts
 * 
 * @param {Array} posts - Array of all posts
 * @param {number|null} locationId - Filter by location ID (null = show all locations)
 * @param {string|null} sportId - Filter by sport ID (null = show all sports)
 * @returns {Array} - Filtered array of posts
 * 
 * Examples:
 * filterPosts(allPosts, 1, null)         // All posts at location 1 (any sport)
 * filterPosts(allPosts, null, 'football') // All football posts (any location)
 * filterPosts(allPosts, 1, 'football')    // Football posts at location 1
 * filterPosts(allPosts, null, null)       // All posts (no filter)
 */
export const filterPosts = (posts, locationId = null, sportId = null) => {
  // Use .filter() to return only posts that match our criteria
  return posts.filter(post => {
    // Check location match
    // If locationId is null, matchesLocation is always true (show all)
    // Otherwise, only true if post's locationId matches filter
    const matchesLocation = locationId === null || post.locationId === locationId;
    
    // Check sport match
    // If sportId is null, matchesSport is always true (show all)
    // Otherwise, only true if post's sportId matches filter
    const matchesSport = sportId === null || post.sportId === sportId;
    
    // Post is included if BOTH conditions are true
    return matchesLocation && matchesSport;
  });
};
