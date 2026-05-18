# Redux Toolkit Implementation Guide

## Project Structure

```
src/
  redux/
    store.js           - Redux store configuration
    slices/
      counterSlice.js  - Counter state & actions
      userSlice.js    - User state & async thunks
  Components/
    Counter.jsx       - Counter component (useSelector, useDispatch)
    UserCard.jsx      - User component (async thunks example)
    Header/
      Header.jsx
  Pages/
    Home.jsx
    About.jsx
    User.jsx
    UserDetails.jsx
  App.js
  index.js           - Wrapped with Redux Provider
```

---

## Getting Started with Redux

### 1. Store Setup (`src/redux/store.js`)
- Centralized Redux store created with `configureStore()`
- Includes Redux DevTools automatically
- All reducers registered here

### 2. Creating Slices
A slice contains state, reducers, and actions for one feature:

```javascript
import { createSlice } from '@reduxjs/toolkit';

const mySlice = createSlice({
  name: 'myFeature',
  initialState: { /* ... */ },
  reducers: {
    myAction: (state, action) => {
      // Immer allows direct mutation
      state.someValue = action.payload;
    },
  },
});

export const { myAction } = mySlice.actions;
export default mySlice.reducer;
```

### 3. Using Redux in Components

#### Reading State (useSelector)
```javascript
import { useSelector } from 'react-redux';

function MyComponent() {
  const value = useSelector((state) => state.counter.value);
  // or use a selector function
  const count = useSelector(selectCount);
  
  return <p>Count: {count}</p>;
}
```

#### Dispatching Actions (useDispatch)
```javascript
import { useDispatch } from 'react-redux';
import { increment } from '../redux/slices/counterSlice';

function MyComponent() {
  const dispatch = useDispatch();
  
  return <button onClick={() => dispatch(increment())}>+</button>;
}
```

### 4. Async Operations (createAsyncThunk)
```javascript
export const fetchData = createAsyncThunk(
  'feature/fetchData',
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/data/${id}`);
      if (!response.ok) throw new Error('Failed');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const mySlice = createSlice({
  name: 'feature',
  initialState: { loading: false, error: null, data: null },
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
```

---

## Examples in Your Project

### Counter Example
**File:** `src/Components/Counter.jsx`
- Uses `useSelector` to read count value
- Uses `useDispatch` to increment/decrement
- Simple, synchronous state management

### User Card Example
**File:** `src/Components/UserCard.jsx`
- Uses `createAsyncThunk` to fetch user data
- Demonstrates loading & error states
- Shows how to handle async API calls

---

## Common Tasks

### Adding a New Slice

1. Create `src/redux/slices/newSlice.js`:
```javascript
import { createSlice } from '@reduxjs/toolkit';

const newSlice = createSlice({
  name: 'newFeature',
  initialState: { /* ... */ },
  reducers: { /* ... */ },
});

export const { /* actions */ } = newSlice.actions;
export default newSlice.reducer;
```

2. Update `src/redux/store.js`:
```javascript
import newReducer from './slices/newSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    user: userReducer,
    newFeature: newReducer, // Add here
  },
});
```

### Adding to a Component

```javascript
import { useDispatch, useSelector } from 'react-redux';
import { myAction, selectMyValue } from '../redux/slices/mySlice';

function MyComponent() {
  const dispatch = useDispatch();
  const value = useSelector(selectMyValue);
  
  return (
    <div>
      <p>{value}</p>
      <button onClick={() => dispatch(myAction(newValue))}>Update</button>
    </div>
  );
}
```

---

## Redux DevTools

Debug Redux in your browser:
1. Install Redux DevTools Extension browser extension
2. Open DevTools → Redux tab
3. View all actions, state changes, and time-travel debug

---

## Best Practices

✅ **DO:**
- Keep slices organized by feature
- Use selector functions to avoid direct state access
- Create loading/error states for async operations
- Write pure reducers (Immer handles mutations)
- Use createAsyncThunk for API calls

❌ **DON'T:**
- Access state directly from components
- Mix async logic in reducers
- Create deeply nested state
- Mutate state directly (use Immer)
- Over-use Redux for local component state

---

## Useful Commands

- Start development: `npm start`
- Build: `npm build`
- Test: `npm test`
- Open Redux DevTools: F12 → Redux tab (with extension installed)

---

## Next Steps

1. ✅ Redux Toolkit installed and configured
2. ✅ Store created with sample slices
3. ✅ Example components (Counter, UserCard)
4. Create more slices as needed for your features
5. Connect components to Redux state
6. Add more async thunks for API calls
7. Use Redux DevTools for debugging

---

## Resources

- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [React-Redux Hooks](https://react-redux.js.org/api/hooks)
- [Redux Style Guide](https://redux.js.org/style-guide/style-guide)
