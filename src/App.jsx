/**
 * APP COMPONENT - ROOT COMPONENT
 * 
 * This is the top-level component of the application.
 * In this simple app, it just renders the DiscoverFilter page.
 * 
 * In a larger app, you would:
 * - Add routing (React Router) for multiple pages
 * - Add global state management (Context API, Redux)
 * - Add authentication
 * - etc.
 */

import './App.css'
import DiscoverFilter from './pages/discoverfilter'

/**
 * App Component
 * Entry point for the React application
 */
function App() {
  return (
    <div className="app">
      {/* Render the main Discover Filter page */}
      <DiscoverFilter />
    </div>
  )
}

export default App
