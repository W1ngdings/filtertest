/**
 * FILTER COMPONENT - DEVELOPER DOCUMENTATION
 * 
 * ============================================================================
 * 🏗️ ARCHITECTURE PATTERN: CONTROLLED COMPONENT with LIFTING STATE UP
 * ============================================================================
 * 
 * This component demonstrates a fundamental React pattern where:
 * 1. State lives in the PARENT component (discoverfilter.jsx)
 * 2. Child components are CONTROLLED (receive state as props)
 * 3. Children notify parent of changes via CALLBACK FUNCTIONS
 * 
 * WHY THIS PATTERN?
 * - Multiple components need access to filter state (Filter, PostCard, etc.)
 * - Single source of truth prevents state synchronization bugs
 * - Parent can coordinate between multiple child components
 * 
 * ============================================================================
 * 📡 DATA FLOW: PROPS DOWN, EVENTS UP
 * ============================================================================
 * 
 * PROPS RECEIVED (Data flowing DOWN from parent):
 * - onFilterChange: Function - Callback to notify parent of filter changes
 * - selectedSport: string|null - Current filter value (controlled state)
 * 
 * EVENTS SENT (Data flowing UP to parent):
 * - onFilterChange({ sportId: 'football' }) - When user selects a sport
 * - onFilterChange({ sportId: null }) - When user clears filter
 * 
 * ============================================================================
 * 🔄 COMPLETE TECHNICAL FLOW
 * ============================================================================
 * 
 * STEP 1: EVENT HANDLER EXECUTION
 * ----------------------------------------------------------------------------
 * User clicks button → onClick fires → handleSportClick(sportId) executes
 * 
 * Code:
 * ```
 * <button onClick={() => handleSportClick('football')}>
 * ```
 * 
 * STEP 2: CALLBACK INVOCATION (Child → Parent Communication)
 * ----------------------------------------------------------------------------
 * handleSportClick() calls onFilterChange() which is a reference to
 * handleFilterChange() in the parent component
 * 
 * Code in Filter.jsx:
 * ```
 * onFilterChange({ sportId: 'football' })
 * ```
 * 
 * This invokes in discoverfilter.jsx:
 * ```
 * const handleFilterChange = (newFilters) => {
 *   setFilters(newFilters);  // Updates state
 * }
 * ```
 * 
 * STEP 3: STATE UPDATE & RE-RENDER CYCLE
 * ----------------------------------------------------------------------------
 * Parent calls setFilters() → React queues state update → Re-render triggered
 * 
 * React's reconciliation:
 * 1. Parent re-renders with new filters state
 * 2. New props passed to Filter component
 * 3. Filter re-renders with updated selectedSport prop
 * 4. CSS class changes to highlight selected icon
 * 
 * STEP 4: DERIVED STATE COMPUTATION
 * ----------------------------------------------------------------------------
 * During parent re-render, filteredPosts is recalculated:
 * 
 * ```
 * const filteredPosts = filterPosts(posts, null, filters.sportId);
 * ```
 * 
 * filterPosts() implementation (pure function):
 * ```
 * export const filterPosts = (posts, locationId, sportId) => {
 *   return posts.filter(post => {
 *     const matchesLocation = locationId === null || post.locationId === locationId;
 *     const matchesSport = sportId === null || post.sportId === sportId;
 *     return matchesLocation && matchesSport;
 *   });
 * };
 * ```
 * 
 * STEP 5: CONDITIONAL RENDERING
 * ----------------------------------------------------------------------------
 * Parent component maps over filtered data to render UI:
 * 
 * ```
 * {postsByLocation.map(({ location, posts }) => (
 *   posts.length > 0 ? (
 *     <PostCard key={post.id} post={post} />
 *   ) : (
 *     <p>No activities</p>
 *   )
 * ))}
 * ```
 * 
 * ============================================================================
 * 🎯 KEY REACT CONCEPTS DEMONSTRATED
 * ============================================================================
 * 
 * 1. CONTROLLED COMPONENTS
 *    - Component doesn't manage its own state
 *    - Value comes from props (selectedSport)
 *    - Changes reported via callbacks (onFilterChange)
 *    - Single source of truth
 * 
 * 2. LIFTING STATE UP
 *    - State moved to closest common ancestor
 *    - Enables sibling component communication
 *    - Parent orchestrates child components
 * 
 * 3. UNIDIRECTIONAL DATA FLOW
 *    - Data flows DOWN via props
 *    - Events flow UP via callbacks
 *    - Predictable state management
 * 
 * 4. PURE FUNCTIONS
 *    - filterPosts() has no side effects
 *    - Same inputs → same outputs
 *    - Easy to test and debug
 * 
 * 5. DERIVED STATE
 *    - filteredPosts computed from posts + filters
 *    - No need to store in useState
 *    - Stays in sync automatically
 * 
 * ============================================================================
 * �️ HOW TO REPLICATE THIS PATTERN
 * ============================================================================
 * 
 * STEP 1: Identify Shared State
 * - What data needs to be accessed by multiple components?
 * - Where is the closest common ancestor?
 * 
 * STEP 2: Create State in Parent
 * ```
 * const [filters, setFilters] = useState({ sportId: null });
 * ```
 * 
 * STEP 3: Create Event Handler in Parent
 * ```
 * const handleFilterChange = (newFilters) => {
 *   setFilters(newFilters);
 * };
 * ```
 * 
 * STEP 4: Pass Props to Child
 * ```
 * <Filter 
 *   onFilterChange={handleFilterChange}
 *   selectedSport={filters.sportId}
 * />
 * ```
 * 
 * STEP 5: Child Receives Props and Calls Callback
 * ```
 * const Filter = ({ onFilterChange, selectedSport }) => {
 *   const handleClick = (id) => {
 *     onFilterChange({ sportId: id });
 *   };
 *   return <button onClick={() => handleClick('football')}>Football</button>
 * };
 * ```
 * 
 * STEP 6: Use State to Filter/Transform Data
 * ```
 * const filteredData = data.filter(item => 
 *   filters.sportId === null || item.sportId === filters.sportId
 * );
 * ```
 * 
 * ============================================================================
 * 🔍 DEBUGGING TIPS
 * ============================================================================
 * 
 * Add console.logs to trace data flow:
 * 
 * 1. In handleSportClick:
 *    console.log('Filter clicked:', sportId);
 * 
 * 2. In parent's handleFilterChange:
 *    console.log('Filter updated:', newFilters);
 * 
 * 3. After filtering:
 *    console.log('Filtered posts:', filteredPosts.length);
 * 
 * This shows the complete path: Click → Callback → State → Filter → Render
 * 
 * ============================================================================
 * 📚 FURTHER LEARNING
 * ============================================================================
 * 
 * React Patterns Used:
 * - Controlled Components: https://react.dev/learn/sharing-state-between-components
 * - Lifting State Up: https://react.dev/learn/sharing-state-between-components#lifting-state-up
 * - Thinking in React: https://react.dev/learn/thinking-in-react
 * 
 * Alternative Approaches:
 * - Context API: For deeply nested components (avoids prop drilling)
 * - useReducer: For complex state logic (multiple related state updates)
 * - State Management Libraries: Redux, Zustand, Jotai (for large apps)
 */

// Import helper function to get all unique sports
import { getAllSports } from '../data/mockData';
// Import CSS styles
import '../index.css';

/**
 * Filter Component
 * 
 * WHAT ARE PROPS?
 * Props are like arguments to a function. The parent component passes them to us.
 * 
 * @param {Function} onFilterChange - A function we call when user clicks a sport
 *                                     Think of it like a phone number to call the parent
 * 
 * @param {string|null} selectedSport - Which sport is currently selected
 *                                       null = nothing selected
 *                                       'football' = football is selected
 */
const Filter = ({ onFilterChange, selectedSport }) => {
  // ============================================================================
  // GET DATA
  // ============================================================================
  
  /**
   * Get all the sports from all locations
   * 
   * This gives us an array like:
   * [
   *   { id: 'football', name: 'Football', icon: '⚽' },
   *   { id: 'basketball', name: 'Basketball', icon: '🏀' },
   *   ...
   * ]
   * 
   * We'll loop through this array to create a button for each sport
   */
  const allSports = getAllSports();

  // ============================================================================
  // WHAT HAPPENS WHEN USER CLICKS A SPORT ICON
  // ============================================================================
  
  /**
   * This function runs when you click a sport icon
   * 
   * @param {string} sportId - Which sport was clicked (like 'football' or 'basketball')
   * 
   * SIMPLE EXPLANATION:
   * 1. Check if the clicked sport is already selected
   * 2. If YES → clear the filter (show everything)
   * 3. If NO → set the filter to that sport
   * 4. Tell the parent component about the change by calling onFilterChange
   * 
   * EXAMPLE:
   * - You click Football → handleSportClick('football') runs
   * - We call onFilterChange({ sportId: 'football' })
   * - Parent hears this and updates what it shows
   * - All components re-render to show only football posts
   */
  const handleSportClick = (sportId) => {
    // If clicking the same sport that's already selected
    if (selectedSport === sportId) {
      // Clear the filter (show all sports)
      onFilterChange({ sportId: null });
    } else {
      // Set filter to the sport that was clicked
      onFilterChange({ sportId: sportId });
      // You can also write it as: onFilterChange({ sportId });
      // Both mean the same thing in JavaScript!
    }
  };

  /**
   * This function runs when you click "Clear Filter" button
   * 
   * It just tells the parent to remove the filter by setting sportId to null
   */
  const handleClearFilter = () => {
    onFilterChange({ sportId: null });
  };

  // ============================================================================
  // WHAT GETS DISPLAYED ON THE SCREEN
  // ============================================================================
  
  return (
    <div className="filter-container">
      <h3>Filter by Sport</h3>
      <p className="filter-description">Click a sport to filter activities</p>

        {/*
          CREATE A BUTTON FOR EACH SPORT

          .map() loops through the allSports array and creates a button for each sport
          It's like a for loop but returns a new array of buttons

          For each sport, we create a <button> element
        */}
      <div className="sport-icons-grid">
        {allSports.map(sport => (
          <button
              key={sport.id} // React needs this to keep track of each button
              onClick={() => handleSportClick(sport.id)} // What happens when clicked
            className={`sport-icon-button ${selectedSport === sport.id ? 'active' : ''}`}
            // ↑ This adds 'active' class if this sport is selected (for highlighting)
              title={sport.name} // Tooltip when you hover over the button
          >
            <span className="sport-emoji">{sport.icon}</span>
            <span className="sport-name">{sport.name}</span>
          </button>
        ))}
      </div>

        {/*
        SHOW "CLEAR FILTER" BUTTON ONLY IF A SPORT IS SELECTED

        {selectedSport && ...} means:
        - If selectedSport has a value, show the button
        - If selectedSport is null, don't show anything

        This is called "conditional rendering"
      */}
      {selectedSport && (
        <button onClick={handleClearFilter} className="reset-button">
          ✕ Clear Filter
        </button>
      )}

        {/*
        SHOW WHICH SPORT IS CURRENTLY FILTERED

        .find() looks through allSports array to find the sport object
        ?.name is "optional chaining" - safely gets the name even if undefined
      */}
      {selectedSport && (
        <div className="filter-status">
          Showing: <strong>{allSports.find(s => s.id === selectedSport)?.name}</strong> activities
        </div>
      )}
    </div>
  );
};

export default Filter;
