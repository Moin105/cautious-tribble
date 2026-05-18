import React from 'react'
import { useNavigate } from 'react-router-dom'
import Counter from '../Components/Counter'
import UserCard from '../Components/UserCard'
import './Home.css'

function Home() {
    const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="hero">
        <h1>🚀 Redux Toolkit Implementation</h1>
        <p>Complete state management with practical examples</p>
      </div>

      <section className="demo-section">
        <h2>✨ Practical Redux Features Implemented</h2>
        <div className="features-grid">
          <div className="feature">
            <h3>📊 Counter</h3>
            <p>Simple synchronous state with increment, decrement, and reset</p>
            <Counter />
          </div>

          <div className="feature">
            <h3>👥 Single User Fetcher</h3>
            <p>Async thunk for fetching single user by ID from API</p>
            <button className="nav-btn" onClick={() => navigate('/user')}>
              View All Users →
            </button>
          </div>

          <div className="feature">
            <h3>✅ Todo Manager</h3>
            <p>Full CRUD operations with filters and state persistence</p>
            <button className="nav-btn" onClick={() => navigate('/abouts')}>
              Manage Todos →
            </button>
          </div>
        </div>
      </section>

      <section className="user-card-section">
        <UserCard />
      </section>

      <section className="code-section">
        <h2>📁 Redux Project Structure</h2>
        <div className="structure">
          <pre>
{`src/
├── redux/
│   ├── store.js              (Store configuration)
│   └── slices/
│       ├── counterSlice.js   (Counter state & actions)
│       ├── userSlice.js      (Single user management)
│       ├── usersSlice.js     (Users list & async thunks)
│       └── todosSlice.js     (Todo CRUD operations)
├── Components/
│   ├── Counter.jsx           (useSelector, useDispatch)
│   ├── UserCard.jsx          (userSlice - Async API call)
│   ├── UsersList.jsx         (usersSlice - Grid of users)
│   ├── UserDetailsCard.jsx   (usersSlice - Single user)
│   └── TodoList.jsx          (todosSlice - Todo manager)
└── Pages/
    ├── Home.jsx              (Counter + UserCard demo)
    ├── User.jsx              (Users list)
    ├── UserDetails.jsx       (User details)
    └── About.jsx             (Todo manager)
`}
          </pre>
        </div>
      </section>

      <section className="slices-section">
        <h2>🧩 Redux Slices Overview</h2>
        <div className="slices-info">
          <div className="slice">
            <h4>counterSlice</h4>
            <p><strong>State:</strong> value (number)</p>
            <p><strong>Actions:</strong> increment, decrement, incrementByAmount, reset</p>
            <p><strong>Type:</strong> Synchronous</p>
          </div>

          <div className="slice">
            <h4>userSlice ⭐ NEW</h4>
            <p><strong>State:</strong> data, loading, error, currentUser</p>
            <p><strong>Thunk:</strong> fetchUserData</p>
            <p><strong>Type:</strong> Asynchronous (Single user)</p>
            <p><strong>Demo:</strong> Shown on Home page</p>
          </div>

          <div className="slice">
            <h4>usersSlice</h4>
            <p><strong>State:</strong> allUsers, selectedUser, loading errors</p>
            <p><strong>Thunks:</strong> fetchAllUsers, fetchUserById</p>
            <p><strong>Type:</strong> Asynchronous (Multiple users)</p>
          </div>

          <div className="slice">
            <h4>todosSlice</h4>
            <p><strong>State:</strong> items[], filter</p>
            <p><strong>Actions:</strong> add, toggle, delete, edit, filter</p>
            <p><strong>Type:</strong> Synchronous (Full CRUD)</p>
          </div>
        </div>
      </section>

      <section className="hooks-section">
        <h2>🎣 Redux Hooks Usage</h2>
        <div className="hooks-grid">
          <div className="hook">
            <h4>useSelector</h4>
            <p>Read state from Redux store</p>
            <code>const count = useSelector(selectCount)</code>
          </div>
          <div className="hook">
            <h4>useDispatch</h4>
            <p>Dispatch actions to Redux</p>
            <code>dispatch(increment())</code>
          </div>
          <div className="hook">
            <h4>Selectors</h4>
            <p>Extract & memoize state</p>
            <code>export const selectCount = (s) => s.counter.value</code>
          </div>
          <div className="hook">
            <h4>createAsyncThunk</h4>
            <p>Handle async operations</p>
            <code>createAsyncThunk('user/fetch', async (id))</code>
          </div>
        </div>
      </section>

      <section className="debugging-section">
        <h2>🐛 Debugging & DevTools</h2>
        <div className="devtools-info">
          <p>✅ <strong>Redux DevTools</strong> is automatically enabled!</p>
          <ul>
            <li>Install the browser extension from Redux DevTools</li>
            <li>Open DevTools (F12) → Redux tab</li>
            <li>See all dispatched actions in real-time</li>
            <li>Time-travel debugging to any previous state</li>
            <li>Inspect action payloads and state changes</li>
          </ul>
        </div>
      </section>

      <section className="next-steps">
        <h2>📚 Next Steps</h2>
        <ol>
          <li>Try the <strong>User Fetcher</strong> above - enter ID 1-10</li>
          <li>Explore the <strong>Users</strong> page to see multiple async thunks</li>
          <li>Try the <strong>Todo Manager</strong> for CRUD operations</li>
          <li>Open Redux DevTools to see state changes</li>
          <li>Modify slices in <code>src/redux/slices/</code> to create new features</li>
          <li>Check <strong>REDUX_PRACTICAL_GUIDE.md</strong> for detailed documentation</li>
        </ol>
      </section>
    </div>
  )
}

export default Home