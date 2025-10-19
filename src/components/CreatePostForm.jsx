/**
 * CREATE POST FORM COMPONENT
 * 
 * Form for creating new sports activity posts.
 * 
 * KEY FEATURES:
 * - Location-first workflow: User must select location before seeing sports
 * - Smart sport filtering: Only shows sports available at selected location
 * - Validation: Ensures all required fields are filled and sport is valid for location
 * - Auto-reset: Clears form after successful submission
 * 
 * WORKFLOW:
 * 1. User enters their name
 * 2. User selects a location
 * 3. Sport dropdown populates with ONLY sports available at that location
 * 4. User fills in post details
 * 5. Form validates and creates post
 */

import { useState } from 'react';
import { validatePost, getAvailableSportsForLocation } from '../utils/validation';

/**
 * CreatePostForm Component
 * 
 * @param {Array} locations - Array of all location objects
 * @param {Function} onCreatePost - Callback function to create a new post
 */
const CreatePostForm = ({ locations, onCreatePost }) => {
  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================
  
  /**
   * Form data state - holds all form field values
   * This is a "controlled component" pattern in React
   */
  const [formData, setFormData] = useState({
    locationId: '',          // Selected location ID
    sportId: '',             // Selected sport ID
    title: '',               // Post title
    content: '',             // Post description
    author: '',              // User's name
    maxParticipants: 10,     // Max number of participants (default: 10)
  });
  
  /**
   * Validation errors state - holds array of error messages
   * Shown to user if form validation fails
   */
  const [errors, setErrors] = useState([]);
  
  /**
   * Available sports state - changes based on selected location
   * Only shows sports that are available at the selected location
   */
  const [availableSports, setAvailableSports] = useState([]);

  // ============================================================================
  // EVENT HANDLERS
  // ============================================================================
  
  /**
   * Handles location dropdown change
   * IMPORTANT: Also updates available sports and resets sport selection
   * 
   * @param {Event} e - Change event from select element
   */
  const handleLocationChange = (e) => {
    const locationId = parseInt(e.target.value); // Convert string to number
    
    // Update form data with new location, but CLEAR sport selection
    // (because the sport might not be available at the new location)
    setFormData({ ...formData, locationId, sportId: '' });
    
    // Find the full location object
    const location = locations.find(loc => loc.id === locationId);
    
    if (location) {
      // Get sports available at this location
      const availSports = getAvailableSportsForLocation(location);
      setAvailableSports(availSports); // Update available sports
    } else {
      setAvailableSports([]); // Clear if no location selected
    }
    
    setErrors([]); // Clear any previous errors
  };

  /**
   * Handles all other form field changes
   * Generic handler for text inputs, textareas, and selects
   * 
   * @param {Event} e - Change event from input element
   */
  const handleChange = (e) => {
    const { name, value } = e.target; // Get field name and new value
    
    // Update form data - spread existing data and update the changed field
    setFormData({ ...formData, [name]: value });
    
    setErrors([]); // Clear errors when user starts typing
  };

  /**
   * Handles form submission
   * Validates data, creates post, and resets form
   * 
   * @param {Event} e - Submit event from form
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission (page reload)
    
    // Find the selected location object (needed for validation)
    const location = locations.find(loc => loc.id === formData.locationId);
    
    // Validate the post data
    const validation = validatePost(formData, location);
    
    // Additional validation: check if author name is provided
    if (!formData.author.trim()) {
      validation.errors.push('Author name is required');
      validation.isValid = false;
    }
    
    // If validation failed, show errors and stop
    if (!validation.isValid) {
      setErrors(validation.errors);
      return; // Exit function early
    }
    
    // Create the new post object
    const newPost = {
      id: Date.now(), // Simple ID generation using timestamp (in production, Firebase will handle this)
      locationId: formData.locationId,
      sportId: formData.sportId,
      author: formData.author,
      title: formData.title,
      content: formData.content,
      timestamp: new Date(), // Current time
      participants: 1, // Start with 1 participant (the creator)
      maxParticipants: parseInt(formData.maxParticipants), // Convert to number
    };
    
    // Call parent component's function to add the post
    onCreatePost(newPost);
    
    // Reset the form to initial state
    setFormData({
      locationId: '',
      sportId: '',
      title: '',
      content: '',
      author: '',
      maxParticipants: 10,
    });
    setAvailableSports([]); // Clear available sports
    setErrors([]); // Clear any errors
  };

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div className="create-post-form">
      <h3>Create New Post</h3>
      
      {/* ERROR MESSAGES - Only shown if there are validation errors */}
      {errors.length > 0 && (
        <div className="error-messages">
          {errors.map((error, index) => (
            <div key={index} className="error-message">⚠️ {error}</div>
          ))}
        </div>
      )}
      
      {/* FORM */}
      <form onSubmit={handleSubmit}>
        
        {/* AUTHOR NAME INPUT */}
        <div className="form-group">
          <label htmlFor="author">Your Name:</label>
          <input
            type="text"
            id="author"
            name="author" // Must match formData key
            value={formData.author} // Controlled input
            onChange={handleChange} // Update state on change
            placeholder="Enter your name"
          />
        </div>

        {/* LOCATION DROPDOWN */}
        <div className="form-group">
          <label htmlFor="locationId">Location:</label>
          <select
            id="locationId"
            name="locationId" // Must match formData key
            value={formData.locationId} // Controlled input
            onChange={handleLocationChange} // Special handler (also updates sports)
            required // HTML5 validation
          >
            <option value="">Select a location</option>
            {/* Map through all locations */}
            {locations.map(location => (
              <option key={location.id} value={location.id}>
                {location.name}
              </option>
            ))}
          </select>
        </div>

        {/* SPORT DROPDOWN */}
        <div className="form-group">
          <label htmlFor="sportId">Sport:</label>
          <select
            id="sportId"
            name="sportId" // Must match formData key
            value={formData.sportId} // Controlled input
            onChange={handleChange}
            // Disabled if no location selected or no sports available
            disabled={!formData.locationId || availableSports.length === 0}
            required
          >
            <option value="">Select a sport</option>
            {/* Map through available sports (filtered by location) */}
            {availableSports.map(sport => (
              <option key={sport.id} value={sport.id}>
                {sport.icon} {sport.name}
              </option>
            ))}
          </select>
          
          {/* Hint message if location has no sports */}
          {formData.locationId && availableSports.length === 0 && (
            <small className="form-hint">No sports available at this location</small>
          )}
        </div>

        {/* TITLE INPUT */}
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter post title"
            required
          />
        </div>

        {/* DESCRIPTION TEXTAREA */}
        <div className="form-group">
          <label htmlFor="content">Description:</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Describe your activity..."
            rows="4"
            required
          />
        </div>

        {/* MAX PARTICIPANTS INPUT */}
        <div className="form-group">
          <label htmlFor="maxParticipants">Max Participants:</label>
          <input
            type="number"
            id="maxParticipants"
            name="maxParticipants"
            value={formData.maxParticipants}
            onChange={handleChange}
            min="1" // Minimum 1 participant
            required
          />
        </div>

        {/* SUBMIT BUTTON */}
        <button type="submit" className="submit-button">
          Create Post
        </button>
      </form>
    </div>
  );
};

export default CreatePostForm;
