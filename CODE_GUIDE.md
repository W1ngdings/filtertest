# 📚 CODE GUIDE - Sports Activity Finder

This guide explains the entire codebase structure and how everything works together.

---

## 🏗️ PROJECT STRUCTURE

```
src/
├── data/               # Mock data (will be replaced with Firebase)
│   └── mockData.js    # Locations and posts
│
├── utils/             # Helper functions
│   └── validation.js  # Validation and filtering logic
│
├── components/        # Reusable UI components
│   ├── filter.jsx            # Filter by location/sport
│   ├── PostCard.jsx          # Display a single post
│   └── CreatePostForm.jsx    # Create new posts
│
├── pages/             # Page components
│   └── discoverfilter.jsx   # Main page (combines all components)
│
├── App.jsx           # Root component
└── main.jsx          # App entry point
```

---

## 🎯 CORE CONCEPTS

### 1. **Component Hierarchy**

```
App
 └─ DiscoverFilter (Page)
     ├─ Filter (Sidebar)
     ├─ CreatePostForm (Sidebar - conditional)
     └─ PostCard (Multiple - one per post)
```

### 2. **Data Flow** (Props Down, Events Up)

```
DiscoverFilter (holds state)
    ↓ props (locations, onFilterChange)
  Filter
    ↑ event (user selects filter)
DiscoverFilter (updates state, filters posts)
    ↓ props (post, location, sport)
  PostCard
```

### 3. **State Management**

All state lives in `DiscoverFilter` page:
- `posts` - Array of all posts
- `filters` - Current filter selections
- `showCreateForm` - Show/hide create form

Child components are either:
- **Controlled**: Receive state as props (Filter)
- **Presentational**: Just display data (PostCard)

---

## 📂 FILE EXPLANATIONS

### **src/data/mockData.js**
Contains test data that will be replaced with Firebase.

**LOCATIONS array:**
- Each location has embedded sports
- Sports don't change (tennis court = always tennis)
- Used for dropdowns and validation

**MOCK_POSTS array:**
- Each post references a locationId and sportId
- In Firebase: locationId and sportId will be stored
- Sport MUST exist in the location's sports array

**getAllSports() function:**
- Returns all unique sports from all locations
- Used for "All Locations" filter view

---

### **src/utils/validation.js**
Helper functions for validation and filtering.

**Key Functions:**

1. `isSportAvailableAtLocation(location, sportId)`
   - Checks if sport exists at location
   - Prevents invalid posts (e.g., tennis at skate park)

2. `getAvailableSportsForLocation(location)`
   - Returns sports array from location
   - Used to populate sport dropdown

3. `validatePost(postData, location)`
   - Validates all post fields
   - Checks sport-location compatibility
   - Returns `{ isValid, errors }`

4. `filterPosts(posts, locationId, sportId)`
   - Filters posts by location and/or sport
   - null = show all (no filter)

---

### **src/components/filter.jsx**
Filter component for location and sport selection.

**Features:**
- Two dropdowns: Location and Sport
- Sport dropdown updates based on selected location
- Auto-resets sport if not available at new location
- Reset button to clear filters

**State:**
- `localLocationId` - Selected location
- `localSportId` - Selected sport  
- `availableSports` - Sports at current location

**Props:**
- `locations` - All locations
- `onFilterChange` - Callback when filters change
- `selectedLocation` - Current location (controlled)
- `selectedSport` - Current sport (controlled)

---

### **src/components/PostCard.jsx**
Displays a single post.

**Receives:**
- `post` - Post data
- `location` - Location object
- `sport` - Sport object

**Displays:**
- Sport badge
- Location badge
- Title, author, content
- Participants count
- Activity timestamp

---

### **src/components/CreatePostForm.jsx**
Form for creating new posts.

**Workflow:**
1. User enters name
2. Selects location
3. Sport dropdown populates (only sports at that location)
4. Fills in title, description, max participants
5. Submits → validates → creates post

**State:**
- `formData` - All form field values
- `errors` - Validation error messages
- `availableSports` - Sports at selected location

**Key Feature:**
- Sports dropdown is disabled until location is selected
- Sport options change based on location
- Validates sport is available at location

---

### **src/pages/discoverfilter.jsx**
Main page that combines everything.

**State Management:**
- Holds all application state
- Manages posts array
- Manages filter selections
- Controls create form visibility

**Data Processing:**
1. Filters posts based on current filters
2. Enriches posts with location and sport objects
3. Passes enriched data to PostCard components

**Child Components:**
- Filter (sidebar)
- CreatePostForm (sidebar - conditional)
- PostCard (multiple in grid)

---

## 🔄 HOW IT ALL WORKS TOGETHER

### **Filtering Posts:**

1. User selects "Central Park" in Filter component
2. Filter calls `onFilterChange({ locationId: 1, sportId: null })`
3. DiscoverFilter updates `filters` state
4. Component re-renders
5. `filterPosts()` runs with new filters
6. Only posts at Central Park are shown

### **Creating a Post:**

1. User clicks "Create New Post"
2. `showCreateForm` becomes true
3. CreatePostForm appears
4. User selects "Central Park"
5. `handleLocationChange` runs
6. Sport dropdown shows: Football, Basketball, Running
7. User selects "Football" and fills form
8. User submits
9. `validatePost()` checks: ✅ Football exists at Central Park
10. CreatePostForm calls `onCreatePost(newPost)`
11. DiscoverFilter adds post to `posts` array
12. New post appears at top of list

### **Smart Sport Filtering:**

1. User has "All Locations" selected
2. Sport dropdown shows ALL sports (football, tennis, volleyball, etc.)
3. User selects "Riverside Courts"
4. Sport dropdown updates to: Tennis, Basketball (only these at Riverside)
5. If user had "Football" selected, it auto-resets (not available at Riverside)

---

## 🎨 REACT PATTERNS USED

### **Controlled Components**
Form inputs are controlled by React state:
```jsx
<input 
  value={formData.title}          // Value from state
  onChange={handleChange}          // Updates state
/>
```

### **Lifting State Up**
State lives in parent component, passed to children:
```jsx
// Parent (DiscoverFilter)
const [filters, setFilters] = useState({ locationId: null });

// Child (Filter)
<Filter 
  selectedLocation={filters.locationId}  // Pass down
  onFilterChange={setFilters}            // Callback up
/>
```

### **Conditional Rendering**
Show/hide components based on state:
```jsx
{showCreateForm && <CreatePostForm />}
{posts.length === 0 ? <NoPostsMessage /> : <PostsList />}
```

### **Lists and Keys**
Render arrays of components:
```jsx
{posts.map(post => (
  <PostCard key={post.id} post={post} />
))}
```

---

## 🔑 KEY VALIDATION RULE

**CRITICAL:** A post can only reference a sport that exists at its location.

```javascript
// ✅ VALID
Post {
  locationId: 1 (Central Park),
  sportId: 'football'  // Central Park HAS football
}

// ❌ INVALID
Post {
  locationId: 1 (Central Park),
  sportId: 'tennis'    // Central Park DOESN'T have tennis
}
```

This is enforced by:
1. Sport dropdown only showing available sports
2. `validatePost()` checking `isSportAvailableAtLocation()`
3. Form preventing submission if validation fails

---

## 🔥 FIREBASE MIGRATION READY

Current structure maps directly to Firebase:

**Firestore Collections:**
```javascript
// locations collection
{
  id: 1,
  name: "Central Park",
  sports: [{ id: 'football', name: 'Football' }]
}

// posts collection
{
  id: 1,
  locationId: 1,        // Reference to location
  sportId: 'football',  // Must exist in location.sports
  title: "Game on!",
  ...
}
```

See `FIREBASE_SETUP.md` for migration guide.

---

## 🐛 DEBUGGING TIPS

### **Posts not showing?**
- Check browser console for errors
- Verify `MOCK_POSTS` data is loaded
- Check if filters are too restrictive

### **Sport dropdown empty?**
- Make sure location is selected
- Check location has sports in `mockData.js`

### **Form validation failing?**
- Check console for validation errors
- Ensure sport exists at selected location
- Check all required fields are filled

### **Component not updating?**
- State must be updated with setState
- Never mutate state directly
- Check if props are being passed correctly

---

## 📖 LEARNING RESOURCES

**React Concepts Used:**
- useState (state management)
- useEffect (side effects)
- Props and prop-types
- Event handling
- Conditional rendering
- List rendering with keys
- Controlled components
- Component composition

**Next Steps:**
- Add React Router for multiple pages
- Integrate Firebase (follow FIREBASE_SETUP.md)
- Add user authentication
- Add map integration for locations
- Add image uploads for posts

---

## 💡 QUICK REFERENCE

### **Adding a New Location:**
Edit `src/data/mockData.js`:
```javascript
{
  id: 6,
  name: 'New Location',
  coordinates: { lat: 0, lng: 0 },
  description: '...',
  sports: [
    { id: 'sport-id', name: 'Sport Name', icon: '🎾' }
  ]
}
```

### **Adding a New Post:**
Use the Create Post form in the app, or add to `MOCK_POSTS`:
```javascript
{
  id: 6,
  locationId: 1,        // Must be valid location ID
  sportId: 'football',  // Must exist at that location
  author: 'Name',
  title: 'Title',
  content: 'Description',
  timestamp: new Date(),
  participants: 1,
  maxParticipants: 10
}
```

---

Happy coding! 🚀
