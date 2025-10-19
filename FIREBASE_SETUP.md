# Firebase Integration Guide

This project is currently using mock data but is structured to easily migrate to Firebase.

## Current Structure

### Data Model
- **Locations**: Stored with sports directly attached (won't change)
- **Posts**: Reference a locationId and sportId
- Sports are embedded in location documents (not a separate collection)

## Firebase Migration Steps

### 1. Install Firebase
```bash
npm install firebase
```

### 2. Firebase Configuration

Create `src/config/firebase.js`:
```javascript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
```

### 3. Firestore Structure

#### Collections:

**locations** (collection)
```json
{
  "id": 1,
  "name": "Central Park",
  "coordinates": {
    "lat": 40.785091,
    "lng": -73.968285
  },
  "description": "Large urban park...",
  "sports": [
    {
      "id": "football",
      "name": "Football",
      "icon": "⚽"
    },
    {
      "id": "basketball",
      "name": "Basketball",
      "icon": "🏀"
    }
  ]
}
```

**posts** (collection)
```json
{
  "id": 1,
  "locationId": 1,
  "sportId": "football",
  "author": "John Doe",
  "title": "Looking for players",
  "content": "Need 4 more players...",
  "timestamp": "2025-10-15T10:00:00",
  "participants": 6,
  "maxParticipants": 10
}
```

### 4. Create Firebase Service

Create `src/services/firebaseService.js`:
```javascript
import { db } from '../config/firebase';
import { 
  collection, 
  getDocs, 
  addDoc, 
  query, 
  where,
  orderBy,
  Timestamp 
} from 'firebase/firestore';

// Fetch all locations
export const fetchLocations = async () => {
  const locationsCol = collection(db, 'locations');
  const snapshot = await getDocs(locationsCol);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Fetch all posts
export const fetchPosts = async () => {
  const postsCol = collection(db, 'posts');
  const q = query(postsCol, orderBy('timestamp', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ 
    id: doc.id, 
    ...doc.data(),
    timestamp: doc.data().timestamp.toDate()
  }));
};

// Fetch posts by location
export const fetchPostsByLocation = async (locationId) => {
  const postsCol = collection(db, 'posts');
  const q = query(postsCol, where('locationId', '==', locationId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ 
    id: doc.id, 
    ...doc.data(),
    timestamp: doc.data().timestamp.toDate()
  }));
};

// Create a new post
export const createPost = async (postData) => {
  const postsCol = collection(db, 'posts');
  const docRef = await addDoc(postsCol, {
    ...postData,
    timestamp: Timestamp.fromDate(postData.timestamp)
  });
  return { id: docRef.id, ...postData };
};
```

### 5. Update Components

In `discoverfilter.jsx`, replace mock data with Firebase:
```javascript
import { useState, useEffect } from 'react';
import { fetchLocations, fetchPosts, createPost } from '../services/firebaseService';

const DiscoverFilter = () => {
  const [locations, setLocations] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [locationsData, postsData] = await Promise.all([
          fetchLocations(),
          fetchPosts()
        ]);
        setLocations(locationsData);
        setPosts(postsData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleCreatePost = async (newPost) => {
    try {
      const createdPost = await createPost(newPost);
      setPosts([createdPost, ...posts]);
      setShowCreateForm(false);
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  // ... rest of component
};
```

### 6. Seed Initial Data

Create a script to upload initial location data:
```javascript
// src/scripts/seedLocations.js
import { db } from '../config/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { LOCATIONS } from '../data/mockData';

const seedLocations = async () => {
  const locationsCol = collection(db, 'locations');
  
  for (const location of LOCATIONS) {
    await addDoc(locationsCol, location);
    console.log(`Added location: ${location.name}`);
  }
  
  console.log('All locations seeded!');
};

seedLocations();
```

## Why Sports Are Embedded in Locations

1. **Sports don't change** - They're fixed attributes of each location
2. **Better performance** - No need for additional queries/joins
3. **Data consistency** - Sports are always in sync with their location
4. **Simpler validation** - Check if sport exists in location.sports array
5. **Reduced reads** - Fewer Firestore document reads (cheaper!)

## Querying Examples

### Get posts for a specific location
```javascript
const posts = await fetchPostsByLocation(locationId);
```

### Filter posts by sport (client-side)
```javascript
const footballPosts = posts.filter(post => post.sportId === 'football');
```

### Get location with its sports
```javascript
const location = locations.find(loc => loc.id === locationId);
const availableSports = location.sports;
```

## Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Locations are read-only (set by admin)
    match /locations/{locationId} {
      allow read: if true;
      allow write: if false; // Only admins via console
    }
    
    // Posts can be created by anyone, read by anyone
    match /posts/{postId} {
      allow read: if true;
      allow create: if request.resource.data.author is string &&
                      request.resource.data.title is string &&
                      request.resource.data.content is string;
      allow update, delete: if request.auth != null; // Only authenticated users
    }
  }
}
```

## Next Steps

1. Set up Firebase project
2. Install Firebase SDK
3. Add Firebase config
4. Create firebaseService.js
5. Update components to use Firebase
6. Seed location data
7. Deploy security rules
8. Test!
