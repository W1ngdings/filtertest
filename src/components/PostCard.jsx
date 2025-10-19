/**
 * POST CARD COMPONENT
 * 
 * Displays a single post in a card format.
 * Shows all post information including location, sport, author, and participants.
 * 
 * This is a "presentational" or "dumb" component - it just displays data
 * and doesn't manage any state or logic.
 */

/**
 * PostCard Component
 * 
 * @param {Object} post - The post object to display
 * @param {Object} location - The location where this post's activity happens
 * @param {Object} sport - The sport for this post's activity
 */
const PostCard = ({ post, location, sport }) => {
  
  /**
   * Formats a Date object into a readable string
   * Example: "Oct 15, 2:00 PM"
   * 
   * @param {Date} date - The date to format
   * @returns {string} - Formatted date string
   */
  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      month: 'short',  // Short month name (Oct, Nov, etc.)
      day: 'numeric',  // Day of month (15, 16, etc.)
      hour: '2-digit', // Hour (01, 02, etc.)
      minute: '2-digit' // Minutes (00, 15, etc.)
    });
  };

  return (
    <div className="post-card">
      {/* HEADER - Shows sport and location badges */}
      <div className="post-header">
        {/* Sport badge with icon */}
        <div className="post-sport-badge">
          {sport?.icon} {sport?.name}
        </div>
        
        {/* Location badge with pin icon */}
        <div className="post-location-badge">
          📍 {location?.name}
        </div>
      </div>
      
      {/* POST TITLE */}
      <h3 className="post-title">{post.title}</h3>
      
      {/* AUTHOR NAME */}
      <p className="post-author">by {post.author}</p>
      
      {/* POST CONTENT/DESCRIPTION */}
      <p className="post-content">{post.content}</p>
      
      {/* FOOTER - Shows participants and time */}
      <div className="post-footer">
        {/* Participant count - shows current/max */}
        <div className="post-participants">
          👥 {post.participants}/{post.maxParticipants} participants
        </div>
        
        {/* Activity time */}
        <div className="post-time">
          🕐 {formatDate(post.timestamp)}
        </div>
      </div>
    </div>
  );
};

export default PostCard;
