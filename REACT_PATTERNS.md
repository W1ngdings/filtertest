# ⚛️ REACT PATTERNS CHEAT SHEET

Quick reference for React patterns used in this project.

---

## 📦 COMPONENT STRUCTURE

### **Basic Function Component**
```jsx
import { useState } from 'react';

const MyComponent = ({ prop1, prop2 }) => {
  // 1. Hooks (useState, useEffect, etc.)
  const [state, setState] = useState(initialValue);
  
  // 2. Event handlers
  const handleClick = () => {
    setState(newValue);
  };
  
  // 3. Render
  return (
    <div>
      <p>{prop1}</p>
      <button onClick={handleClick}>Click</button>
    </div>
  );
};

export default MyComponent;
```

---

## 🎣 HOOKS

### **useState - Managing State**
```jsx
// Simple value
const [count, setCount] = useState(0);
setCount(count + 1);

// Object state
const [user, setUser] = useState({ name: '', age: 0 });
setUser({ ...user, name: 'John' }); // Spread to preserve other fields

// Array state
const [items, setItems] = useState([]);
setItems([...items, newItem]); // Add item
setItems(items.filter(item => item.id !== id)); // Remove item
```

### **useEffect - Side Effects**
```jsx
// Run once on mount
useEffect(() => {
  fetchData();
}, []); // Empty array = run once

// Run when dependencies change
useEffect(() => {
  console.log('Count changed:', count);
}, [count]); // Runs when count changes

// Cleanup function
useEffect(() => {
  const timer = setInterval(() => console.log('tick'), 1000);
  return () => clearInterval(timer); // Cleanup
}, []);
```

---

## 📤 PROPS

### **Passing Props**
```jsx
// Parent component
<ChildComponent 
  name="John" 
  age={25} 
  isActive={true}
  onClick={handleClick}
/>

// Child component
const ChildComponent = ({ name, age, isActive, onClick }) => {
  return <button onClick={onClick}>{name}</button>;
};
```

### **Prop Types (Validation)**
```jsx
import PropTypes from 'prop-types';

MyComponent.propTypes = {
  name: PropTypes.string.isRequired,        // Required string
  age: PropTypes.number,                    // Optional number
  isActive: PropTypes.bool,                 // Boolean
  items: PropTypes.array,                   // Array
  onClick: PropTypes.func,                  // Function
  
  // Object with shape
  user: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
  }),
  
  // Array of objects
  posts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
    })
  ),
  
  // One of multiple types
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
};

// Default props
MyComponent.defaultProps = {
  age: 0,
  isActive: false,
};
```

---

## 🎨 CONDITIONAL RENDERING

### **If/Else with Ternary**
```jsx
{isLoading ? (
  <LoadingSpinner />
) : (
  <Content />
)}
```

### **Show/Hide with &&**
```jsx
{isLoggedIn && <WelcomeMessage />}
{errors.length > 0 && <ErrorDisplay errors={errors} />}
```

### **Multiple Conditions**
```jsx
{status === 'loading' && <Spinner />}
{status === 'error' && <Error />}
{status === 'success' && <Data />}
```

---

## 📝 FORMS

### **Controlled Input**
```jsx
const [value, setValue] = useState('');

<input 
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>
```

### **Form with Multiple Fields**
```jsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
  age: 0,
});

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData({
    ...formData,
    [name]: value  // Computed property name
  });
};

<form onSubmit={handleSubmit}>
  <input 
    name="name"
    value={formData.name}
    onChange={handleChange}
  />
  <input 
    name="email"
    value={formData.email}
    onChange={handleChange}
  />
</form>
```

### **Form Submission**
```jsx
const handleSubmit = (e) => {
  e.preventDefault(); // Prevent page reload
  
  // Validation
  if (!formData.name) {
    setError('Name is required');
    return;
  }
  
  // Submit data
  onSubmit(formData);
  
  // Reset form
  setFormData({ name: '', email: '' });
};
```

---

## 📋 LISTS

### **Rendering Arrays**
```jsx
const items = ['Apple', 'Banana', 'Cherry'];

{items.map((item, index) => (
  <li key={index}>{item}</li>
))}
```

### **Rendering Objects with Unique Keys**
```jsx
const posts = [
  { id: 1, title: 'Post 1' },
  { id: 2, title: 'Post 2' },
];

{posts.map(post => (
  <PostCard 
    key={post.id}  // Use unique ID, not index
    post={post}
  />
))}
```

### **Empty List Handling**
```jsx
{items.length === 0 ? (
  <p>No items found</p>
) : (
  <ul>
    {items.map(item => <li key={item.id}>{item.name}</li>)}
  </ul>
)}
```

---

## 🔄 STATE UPDATES

### **Never Mutate State Directly**
```jsx
// ❌ WRONG
const [items, setItems] = useState([1, 2, 3]);
items.push(4);  // DON'T DO THIS
setItems(items);

// ✅ CORRECT
setItems([...items, 4]);  // Create new array
```

### **Updating Objects**
```jsx
const [user, setUser] = useState({ name: 'John', age: 25 });

// ❌ WRONG
user.name = 'Jane';
setUser(user);

// ✅ CORRECT
setUser({ ...user, name: 'Jane' });
```

### **Updating Nested Objects**
```jsx
const [data, setData] = useState({
  user: { name: 'John', settings: { theme: 'dark' } }
});

// Update nested property
setData({
  ...data,
  user: {
    ...data.user,
    settings: {
      ...data.user.settings,
      theme: 'light'
    }
  }
});
```

---

## 🎪 EVENT HANDLING

### **Basic Events**
```jsx
// Click
<button onClick={handleClick}>Click</button>

// Change
<input onChange={(e) => console.log(e.target.value)} />

// Submit
<form onSubmit={handleSubmit}>

// Mouse events
<div 
  onMouseEnter={handleEnter}
  onMouseLeave={handleLeave}
>
```

### **Event with Parameters**
```jsx
// ❌ WRONG - This calls the function immediately
<button onClick={deleteItem(item.id)}>Delete</button>

// ✅ CORRECT - Use arrow function
<button onClick={() => deleteItem(item.id)}>Delete</button>

// ✅ ALSO CORRECT - Create handler
const handleDelete = () => deleteItem(item.id);
<button onClick={handleDelete}>Delete</button>
```

---

## 🔀 LIFTING STATE UP

When multiple components need the same state:

```jsx
// ❌ WRONG - Each has own state
const Component1 = () => {
  const [value, setValue] = useState('');
  return <input value={value} onChange={e => setValue(e.target.value)} />;
};

const Component2 = () => {
  const [value, setValue] = useState('');
  return <p>{value}</p>; // Different value!
};

// ✅ CORRECT - Shared state in parent
const Parent = () => {
  const [value, setValue] = useState('');
  
  return (
    <>
      <Component1 value={value} onChange={setValue} />
      <Component2 value={value} />
    </>
  );
};

const Component1 = ({ value, onChange }) => (
  <input value={value} onChange={e => onChange(e.target.value)} />
);

const Component2 = ({ value }) => <p>{value}</p>;
```

---

## 🎯 COMMON PATTERNS IN THIS PROJECT

### **Filter Pattern**
```jsx
// State
const [filters, setFilters] = useState({ location: null, sport: null });

// Filter function
const filteredItems = items.filter(item => {
  const matchesLocation = !filters.location || item.locationId === filters.location;
  const matchesSport = !filters.sport || item.sportId === filters.sport;
  return matchesLocation && matchesSport;
});

// Render
{filteredItems.map(item => <Item key={item.id} item={item} />)}
```

### **Form Reset Pattern**
```jsx
const initialState = { name: '', email: '' };
const [formData, setFormData] = useState(initialState);

const handleSubmit = (e) => {
  e.preventDefault();
  onSubmit(formData);
  setFormData(initialState); // Reset to initial state
};
```

### **Toggle Pattern**
```jsx
const [isOpen, setIsOpen] = useState(false);

// Toggle
<button onClick={() => setIsOpen(!isOpen)}>
  {isOpen ? 'Close' : 'Open'}
</button>

// Show/hide content
{isOpen && <Content />}
```

---

## 🐛 DEBUGGING TIPS

### **Check State Changes**
```jsx
useEffect(() => {
  console.log('State updated:', state);
}, [state]);
```

### **Log Render**
```jsx
const MyComponent = () => {
  console.log('Component rendered');
  return <div>Content</div>;
};
```

### **Check Props**
```jsx
const MyComponent = (props) => {
  console.log('Props:', props);
  // ...
};
```

---

## ⚠️ COMMON MISTAKES

### **1. Missing Dependencies in useEffect**
```jsx
// ❌ WRONG
useEffect(() => {
  doSomething(value);
}, []); // Missing 'value' dependency

// ✅ CORRECT
useEffect(() => {
  doSomething(value);
}, [value]);
```

### **2. Calling setState in Render**
```jsx
// ❌ WRONG - Infinite loop
const MyComponent = () => {
  const [count, setCount] = useState(0);
  setCount(count + 1); // Called every render!
  return <div>{count}</div>;
};

// ✅ CORRECT - Use useEffect or event handler
const MyComponent = () => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    setCount(count + 1);
  }, []); // Only once
  
  return <div>{count}</div>;
};
```

### **3. Not Using Keys in Lists**
```jsx
// ❌ WRONG
{items.map(item => <li>{item}</li>)}

// ✅ CORRECT
{items.map((item, index) => <li key={index}>{item}</li>)}
// Even better with unique ID
{items.map(item => <li key={item.id}>{item.name}</li>)}
```

---

## 📚 ADDITIONAL RESOURCES

- [React Official Docs](https://react.dev)
- [React Hooks Reference](https://react.dev/reference/react)
- [Thinking in React](https://react.dev/learn/thinking-in-react)

---

Happy React coding! ⚛️
