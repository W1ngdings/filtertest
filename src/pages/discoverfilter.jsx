/**
 * DISCOVER FILTER PAGE - MAIN APPLICATION PAGE
 * 
 * This is the main page component that brings everything together.
 * It manages the application state and coordinates between components.
 * 
 * COMPONENTS USED:
 * - Filter: For filtering posts by sport (using icons)
 * - PostCard: For displaying each post
 * - CreatePostForm: For creating new posts
 * 
 * STATE MANAGEMENT:
 * - posts: Array of all posts
 * - filters: Current sport filter selection
 * - showCreateForm: Whether to show/hide the create post form
 * 
 * DATA FLOW:
 * 1. User clicks a sport icon → Filter component calls handleFilterChange
 * 2. filters state updates → posts are filtered
 * 3. Filtered posts are displayed as PostCard components
 * 4. User creates post → CreatePostForm calls handleCreatePost
 * 5. New post is added to posts array → displayed immediately
 * 
 * NEW DESIGN:
 * - Locations are ALWAYS visible (not filtered)
 * - Only sport filter is applied
 * - Visual sport icon selection instead of dropdown
 */

import { useState } from 'react';
// Import child components
import Filter from '../components/filter';
import PostCard from '../components/PostCard';
import CreatePostForm from '../components/CreatePostForm';
import Map from '../components/Map';
// Import mock data
import { LOCATIONS, MOCK_POSTS } from '../data/mockData';
// Import utility functions
import { filterPosts } from '../utils/validation';

/**
 * DiscoverFilter - Main Page Component
 * 
 * This is a "smart" or "container" component that:
 * - Manages application state
 * - Handles business logic
 * - Coordinates between child components
 */
const DiscoverFilter = () => {
  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================
  
  /**
   * Posts state - holds all posts
   * In production with Firebase, this would be loaded from the database
   * Initially populated with mock data
   */
  const [posts, setPosts] = useState(MOCK_POSTS);
  
  /**
   * Filters state - holds current sport filter selection
   * No location filter - locations are always visible
   * - sportId: null = all sports, string = specific sport
   */
  const [filters, setFilters] = useState({
    sportId: null,
  });
  
  /**
   * Show/hide state for the create post form
   * true = form is visible, false = form is hidden
   */
  const [showCreateForm, setShowCreateForm] = useState(false);

  // ============================================================================
  // EVENT HANDLERS
  // ============================================================================
  
  /**
   * Handles filter changes from the Filter component
   * Called whenever user clicks a sport icon
   * 
   * @param {Object} newFilters - New filter values { sportId }
   */
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters); // Update filters state
    // This triggers re-render and filtered posts are recalculated
  };

  /**
   * Handles new post creation from CreatePostForm component
   * Adds new post to the beginning of the posts array
   * 
   * @param {Object} newPost - The newly created post object
   */
  const handleCreatePost = (newPost) => {
    // Add new post to the beginning of array (most recent first)
    setPosts([newPost, ...posts]); // Spread operator creates new array
    
    // Hide the create form after successful creation
    setShowCreateForm(false);
  };

  // ============================================================================
  // DATA PROCESSING
  // ============================================================================
  
  /**
   * Filter posts based on current sport filter
   * locationId is always null - we show all locations
   * This runs on every render, but it's fast with small datasets
   */
  const filteredPosts = filterPosts(posts, null, filters.sportId);

  /**
   * Group posts by location for better organization
   * Each location shows all its posts that match the sport filter
   */
  const postsByLocation = LOCATIONS.map(location => {
    // Get posts for this location that match the sport filter
    const locationPosts = filteredPosts.filter(post => post.locationId === location.id);
    
    // Enrich each post with location and sport objects
    const enrichedPosts = locationPosts.map(post => {
      const sport = location.sports.find(s => s.id === post.sportId);
      return { post, location, sport };
    });
    
    return {
      location,
      posts: enrichedPosts,
      hasActivities: enrichedPosts.length > 0
    };
  });

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div className="discover-page">
      {/* PAGE HEADER */}
      <header className="page-header">
        <h1>🏆 Sports Activity Finder</h1>
        <p>Find and join sports activities at various locations</p>
      </header>

      {/* MAIN CONTENT AREA - Two column layout */}
      <div className="page-content">
        
        {/* LEFT SIDEBAR - Sport Filter and Create Form */}
        <aside className="sidebar">
          
          {/* SPORT FILTER COMPONENT (Icon-based) */}
          <Filter
            onFilterChange={handleFilterChange} // Pass callback function
            selectedSport={filters.sportId} // Controlled component
          />

          {/* MAP */}
          <div className="map-section">
            <h3 className="map-title">Location Map</h3>
            <Map 
              locations={LOCATIONS}
              selectedLocationId={null}
            />
          </div>

          {/* CREATE POST TOGGLE BUTTON */}
          <div className="create-post-section">
            <button 
              onClick={() => setShowCreateForm(!showCreateForm)} // Toggle visibility
              className="toggle-form-button"
            >
              {/* Button text changes based on form visibility */}
              {showCreateForm ? '❌ Cancel' : '➕ Create New Post'}
            </button>
          </div>

          {/* CREATE POST FORM - Only shown if showCreateForm is true */}
          {showCreateForm && (
            <CreatePostForm
              locations={LOCATIONS}
              onCreatePost={handleCreatePost} // Pass callback function
            />
          )}
        </aside>

        {/* RIGHT SIDE - Locations and Posts Display */}
        <main className="main-content">
          
          {/* LOCATIONS - Group posts by location */}
          {postsByLocation.map(({ location, posts: locationPosts, hasActivities }) => (
            <div key={location.id} className="location-section">
              
              {/* LOCATION HEADER */}
              <div className="location-header">
                <h2>
                  <span className="location-icon">📍</span>
                  {location.name}
                </h2>
                <div className="location-info">
                  <p className="location-description">{location.description}</p>
                  <div className="location-sports">
                    {location.sports.map(sport => (
                      <span key={sport.id} className="location-sport-badge">
                        {sport.icon} {sport.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* POSTS FOR THIS LOCATION */}
              {hasActivities ? (
                <div className="posts-grid">
                  {locationPosts.map(({ post, location, sport }) => (
                    <PostCard
                      key={post.id} // Unique key for React list rendering
                      post={post}
                      location={location}
                      sport={sport}
                    />
                  ))}
                </div>
              ) : (
                // Show message if no activities at this location (when filter is active)
                filters.sportId && (
                  <div className="no-posts-location">
                    <p>No {LOCATIONS[0].sports.find(s => s.id === filters.sportId)?.name} activities at this location</p>
                  </div>
                )
              )}
            </div>
          ))}

          {/* NO POSTS AT ALL */}
          {filteredPosts.length === 0 && (
            <div className="no-posts">
              <p>No activities found.</p>
              <p>Be the first to create one!</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default DiscoverFilter;
