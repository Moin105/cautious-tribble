import React from 'react';

/**
 * ============================================================================
 * COMPREHENSIVE REACT ROUTING GUIDE
 * ============================================================================
 * 
 * This component explains all routing techniques, hooks, and best practices
 * in React using React Router v6 (the most current version).
 * 
 * Key Topics Covered:
 * 1. Routing Basics & Setup
 * 2. React Router Components (BrowserRouter, Routes, Route, Link, NavLink)
 * 3. React Router Hooks (useNavigate, useParams, useLocation, useSearchParams)
 * 4. Advanced Routing Patterns
 * 5. Nested Routes & Lazy Loading
 * 6. Protected Routes & Route Guards
 * 7. Query Parameters & State Passing
 * ============================================================================
 */

function ReactRoutingGuide() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', lineHeight: '1.6' }}>
      <h1>🚀 Complete React Routing Guide</h1>

      {/* ===== SECTION 1: ROUTING BASICS ===== */}
      <section>
        <h2>1. Routing Basics & Concepts</h2>
        <div style={{ backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '5px', marginBottom: '20px' }}>
          <h3>What is Routing?</h3>
          <p>
            Routing is the process of navigating between different components/pages in a single-page application (SPA)
            without requiring a full page reload. React Router is the most popular routing library for React.
          </p>

          <h3>Client-Side vs Server-Side Routing:</h3>
          <ul>
            <li><strong>Server-Side:</strong> Traditional routing where the server handles navigation (full page reloads)</li>
            <li><strong>Client-Side:</strong> Modern SPA approach where JavaScript handles navigation (no page reloads)</li>
          </ul>

          <h3>React Router v6 Features:</h3>
          <ul>
            <li>✅ Component-based routing using &lt;Routes&gt;</li>
            <li>✅ Simplified hooks API (useNavigate, useParams, useLocation)</li>
            <li>✅ Better nested route support</li>
            <li>✅ Relative routing and links</li>
            <li>✅ Automatic route ranking</li>
          </ul>
        </div>
      </section>

      {/* ===== SECTION 2: SETUP & INSTALLATION ===== */}
      <section>
        <h2>2. Installation & Setup</h2>
        <div style={{ backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '5px', marginBottom: '20px' }}>
          <h3>Install React Router:</h3>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`npm install react-router-dom`}
          </pre>

          <h3>Basic App.js Setup:</h3>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;`}
          </pre>

          <h3>Explanation:</h3>
          <ul>
            <li><strong>&lt;Router&gt;</strong> (BrowserRouter): Wraps your entire app and enables routing functionality</li>
            <li><strong>&lt;Routes&gt;</strong>: Container that holds all route definitions</li>
            <li><strong>&lt;Route&gt;</strong>: Defines individual routes with path and element</li>
          </ul>
        </div>
      </section>

      {/* ===== SECTION 3: ROUTING COMPONENTS ===== */}
      <section>
        <h2>3. Core Routing Components</h2>
        
        <div style={{ backgroundColor: '#e3f2fd', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>A. Link Component</h3>
          <p>Creates navigation links without causing page reloads.</p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}`}
          </pre>
          <ul>
            <li><strong>Advantages:</strong> Better performance, no full page reload, preserves scroll position</li>
            <li><strong>Use Case:</strong> Regular navigation links</li>
          </ul>
        </div>

        <div style={{ backgroundColor: '#f3e5f5', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>B. NavLink Component</h3>
          <p>Enhanced Link that automatically adds active state styling.</p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? 'active' : ''}
      >
        Home
      </NavLink>
      <NavLink 
        to="/about"
        style={({ isActive }) => ({
          color: isActive ? 'red' : 'blue'
        })}
      >
        About
      </NavLink>
    </nav>
  );
}`}
          </pre>
          <ul>
            <li><strong>Key Features:</strong> Automatically marks current route as active</li>
            <li><strong>className:</strong> Function that receives isActive boolean</li>
            <li><strong>style:</strong> Function that receives isActive boolean for conditional styling</li>
          </ul>
        </div>

        <div style={{ backgroundColor: '#fff3e0', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>C. Route Component</h3>
          <p>Defines a route mapping path to a component.</p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`// Basic Route
<Route path="/about" element={<About />} />

// Route with dynamic parameters
<Route path="/user/:id" element={<UserProfile />} />

// Route with optional parameters
<Route path="/search/:query?" element={<Search />} />

// Catch-all route (404)
<Route path="*" element={<NotFound />} />`}
          </pre>
        </div>
      </section>

      {/* ===== SECTION 4: ROUTING HOOKS ===== */}
      <section>
        <h2>4. React Router Hooks (Most Important!)</h2>
        
        <div style={{ backgroundColor: '#e8f5e9', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>A. useNavigate Hook</h3>
          <p>Programmatically navigate to different routes.</p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // After successful login
    navigate('/dashboard'); // Forward
    
    // Navigate and replace history (prevent back button to login)
    navigate('/dashboard', { replace: true });
    
    // Go back one page in history
    navigate(-1);
    
    // Go back two pages
    navigate(-2);
    
    // Pass state to next route
    navigate('/dashboard', { 
      state: { user: 'John', message: 'Welcome!' } 
    });
  };

  return <button onClick={handleLogin}>Login</button>;
}

// Accessing state in destination component:
import { useLocation } from 'react-router-dom';

function Dashboard() {
  const location = useLocation();
  const { user, message } = location.state || {};
  
  return <p>{message}, {user}!</p>;
}`}
          </pre>
          <ul>
            <li><strong>navigate(path)</strong>: Navigate to path</li>
            <li><strong>navigate(-1)</strong>: Go back one page (like back button)</li>
            <li><strong>replace: true</strong>: Replace history entry (prevents back navigation)</li>
            <li><strong>state:</strong> Pass data between routes</li>
          </ul>
        </div>

        <div style={{ backgroundColor: '#fce4ec', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>B. useParams Hook</h3>
          <p>Extract URL parameters from the current route.</p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`// Route definition
<Route path="/user/:id/:name" element={<UserProfile />} />

// Component using useParams
import { useParams } from 'react-router-dom';

function UserProfile() {
  const { id, name } = useParams();
  
  return (
    <div>
      <h1>User {name}</h1>
      <p>ID: {id}</p>
    </div>
  );
}

// Example URLs:
// /user/123/john → id = "123", name = "john"
// /user/456/jane → id = "456", name = "jane"`}
          </pre>
          <ul>
            <li><strong>Dynamic segments:</strong> Prefixed with colon (:id)</li>
            <li><strong>Params are strings:</strong> Convert to number if needed (parseInt(id))</li>
            <li><strong>Always defined in Route path:</strong> Match exactly what you access</li>
          </ul>
        </div>

        <div style={{ backgroundColor: '#e0f2f1', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>C. useLocation Hook</h3>
          <p>Get information about the current location/route.</p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { useLocation } from 'react-router-dom';

function CurrentPage() {
  const location = useLocation();
  
  // location object contains:
  // {
  //   pathname: "/about",        // Current path
  //   search: "?sort=name",      // Query string
  //   hash: "#section2",         // Hash fragment
  //   state: { user: 'John' },   // State passed via navigate()
  //   key: "aBasUd"              // Unique key for this location
  // }
  
  return (
    <div>
      <p>Current Page: {location.pathname}</p>
      <p>Query: {location.search}</p>
      {location.state && <p>User: {location.state.user}</p>}
    </div>
  );
}

// Practical example: Track page views
useEffect(() => {
  console.log('User visited:', location.pathname);
  // Send analytics data
}, [location.pathname]);`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#f1f8e9', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>D. useSearchParams Hook</h3>
          <p>Manage and access query parameters in the URL.</p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { useSearchParams } from 'react-router-dom';

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Get query parameters
  const query = searchParams.get('q');
  const page = searchParams.get('page') || '1';
  
  const handleSearch = (term) => {
    // Update URL without page reload
    setSearchParams({ q: term, page: 1 });
  };
  
  const handleNextPage = () => {
    setSearchParams({ q: query, page: parseInt(page) + 1 });
  };
  
  return (
    <div>
      <input 
        value={query || ''} 
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search..."
      />
      <p>Results for: {query}</p>
      <p>Page: {page}</p>
      <button onClick={handleNextPage}>Next Page</button>
    </div>
  );
}

// Example URLs:
// /search?q=react&page=1
// /search?q=routing&page=2`}
          </pre>
          <ul>
            <li><strong>searchParams.get(key)</strong>: Get value of a parameter</li>
            <li><strong>setSearchParams(object)</strong>: Set query parameters</li>
            <li><strong>Preserves page state:</strong> URL updates but component doesn't remount</li>
          </ul>
        </div>

        <div style={{ backgroundColor: '#ede7f6', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>E. useMatch Hook</h3>
          <p>Check if a route matches a specific path pattern.</p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { useMatch } from 'react-router-dom';

function ConditionalNav() {
  // Check if we're on the dashboard
  const dashboardMatch = useMatch('/dashboard');
  
  // Check for dynamic routes
  const userMatch = useMatch('/user/:id');
  
  return (
    <nav>
      {dashboardMatch && <p>You're on the dashboard!</p>}
      {userMatch && (
        <p>Viewing user: {userMatch.params.id}</p>
      )}
    </nav>
  );
}`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#fff9c4', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>F. useOutlet Hook</h3>
          <p>Render nested route components in parent routes.</p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`// Route structure
<Routes>
  <Route path="/dashboard" element={<Dashboard />}>
    <Route path="overview" element={<Overview />} />
    <Route path="analytics" element={<Analytics />} />
  </Route>
</Routes>

// Dashboard component
import { useOutlet } from 'react-router-dom';

function Dashboard() {
  const outlet = useOutlet();
  
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="content">
        {outlet} {/* Renders Overview or Analytics here */}
      </div>
    </div>
  );
}`}
          </pre>
        </div>
      </section>

      {/* ===== SECTION 5: ADVANCED PATTERNS ===== */}
      <section>
        <h2>5. Advanced Routing Patterns</h2>
        
        <div style={{ backgroundColor: '#ffebee', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>A. Nested Routes</h3>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`// Route structure with nesting
<Routes>
  <Route path="/dashboard" element={<Dashboard />}>
    <Route path="overview" element={<Overview />} />
    <Route path="analytics" element={<Analytics />} />
    <Route path="settings" element={<Settings />} />
  </Route>
</Routes>

// Dashboard component
function Dashboard() {
  return (
    <div className="dashboard">
      <nav>
        <Link to="overview">Overview</Link>
        <Link to="analytics">Analytics</Link>
        <Link to="settings">Settings</Link>
      </nav>
      <Outlet /> {/* Renders nested route here */}
    </div>
  );
}`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#f3e5f5', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>B. Protected Routes (Authentication)</h3>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`// ProtectedRoute Component
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ isAuthenticated, children }) {
  return isAuthenticated ? children : <Navigate to="/login" />;
}

// Usage in App.js
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#e8f5e9', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>C. Lazy Loading Routes (Code Splitting)</h3>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy load components
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Suspense>
  );
}

// Benefits: Reduces initial bundle size, faster initial load`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#fce4ec', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>D. Route-Based Code Splitting with Error Boundary</h3>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { lazy, Suspense } from 'react';

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong loading this page.</h1>;
    }
    return this.props.children;
  }
}

// Route with error handling
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

<ErrorBoundary>
  <Suspense fallback={<LoadingSpinner />}>
    <Route path="/admin" element={<AdminDashboard />} />
  </Suspense>
</ErrorBoundary>`}
          </pre>
        </div>
      </section>

      {/* ===== SECTION 6: PRACTICAL EXAMPLES ===== */}
      <section>
        <h2>6. Practical Complete Example</h2>
        <div style={{ backgroundColor: '#eceff1', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <h3>Multi-Page Blog Application</h3>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`// App.js - Main routing setup
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './Navigation';
import Home from './pages/Home';
import BlogList from './pages/BlogList';
import BlogDetail from './pages/BlogDetail';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<BlogList />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

// Navigation.js
import { NavLink } from 'react-router-dom';

export default function Navigation() {
  return (
    <nav style={{ display: 'flex', gap: '20px' }}>
      <NavLink to="/" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue' })}>Home</NavLink>
      <NavLink to="/blogs">Blog</NavLink>
    </nav>
  );
}

// pages/BlogList.js
import { useNavigate } from 'react-router-dom';

export default function BlogList() {
  const navigate = useNavigate();
  const blogs = [
    { id: 1, title: 'React Basics' },
    { id: 2, title: 'React Routing' },
  ];
  
  return (
    <div>
      {blogs.map(blog => (
        <div key={blog.id}>
          <h3>{blog.title}</h3>
          <button onClick={() => navigate(\`/blog/\${blog.id}\`)}>Read</button>
        </div>
      ))}
    </div>
  );
}

// pages/BlogDetail.js
import { useParams, useNavigate } from 'react-router-dom';

export default function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  return (
    <div>
      <h1>Blog Post #{id}</h1>
      <p>Blog content here...</p>
      <button onClick={() => navigate('/blogs')}>Back to Blog List</button>
    </div>
  );
}`}
          </pre>
        </div>
      </section>

      {/* ===== SECTION 7: BEST PRACTICES ===== */}
      <section>
        <h2>7. Best Practices & Tips</h2>
        <div style={{ backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <ol style={{ fontSize: '16px', lineHeight: '1.8' }}>
            <li><strong>Use &lt;Link&gt; for navigation:</strong> Better performance than regular &lt;a&gt; tags</li>
            <li><strong>Extract params with useParams:</strong> Always validate and type-check params</li>
            <li><strong>Handle 404 routes:</strong> Always include catch-all &lt;Route path="*"&gt;</li>
            <li><strong>Lazy load heavy components:</strong> Use React.lazy() for code splitting</li>
            <li><strong>Protect sensitive routes:</strong> Implement authentication checks</li>
            <li><strong>Use useSearchParams for filters:</strong> Enables bookmarkable filtered views</li>
            <li><strong>Avoid unnecessary re-renders:</strong> Memoize route components if needed</li>
            <li><strong>Use useNavigate for programmatic navigation:</strong> Better than window.location</li>
            <li><strong>Pass data via state:</strong> Use navigate{`(path, { state: data })`} instead of URL</li>
            <li><strong>Structure nested routes properly:</strong> Use &lt;Outlet&gt; for layout components</li>
          </ol>
        </div>
      </section>

      {/* ===== SECTION 8: HOOKS COMPARISON TABLE ===== */}
      <section>
        <h2>8. React Router Hooks Quick Reference</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#333', color: 'white' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Hook</th>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Purpose</th>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}><strong>useNavigate</strong></td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>Navigate programmatically</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>navigate('/about')</td>
            </tr>
            <tr style={{ backgroundColor: '#f9f9f9' }}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}><strong>useParams</strong></td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>Extract URL parameters</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{'{id} = useParams()'}</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}><strong>useLocation</strong></td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>Get current route info</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>location.pathname</td>
            </tr>
            <tr style={{ backgroundColor: '#f9f9f9' }}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}><strong>useSearchParams</strong></td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>Manage query parameters</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>searchParams.get('q')</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}><strong>useMatch</strong></td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>Check if route matches</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>useMatch('/user/:id')</td>
            </tr>
            <tr style={{ backgroundColor: '#f9f9f9' }}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}><strong>useOutlet</strong></td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>Render nested routes</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{'{useOutlet()}'}</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* ===== CONCLUSION ===== */}
      <section style={{ backgroundColor: '#e3f2fd', padding: '15px', borderRadius: '5px' }}>
        <h2>Summary</h2>
        <p>
          React Router v6 provides a powerful and flexible routing system for building single-page applications.
          Master the core hooks (useNavigate, useParams, useLocation, useSearchParams) and you'll have everything
          you need to build complex multi-page experiences in React!
        </p>
        <p style={{ marginTop: '10px', fontStyle: 'italic' }}>
          💡 Pro Tip: Start simple with basic routes, then gradually add complexity (nested routes, lazy loading,
          protected routes) as your application grows.
        </p>
      </section>
    </div>
  );
}

export default ReactRoutingGuide;
