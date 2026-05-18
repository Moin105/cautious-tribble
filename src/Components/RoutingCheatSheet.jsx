import React from 'react';

/**
 * ============================================================================
 * REACT ROUTING CHEAT SHEET & QUICK REFERENCE
 * ============================================================================
 * 
 * This component provides a quick reference guide with copy-paste ready code snippets.
 */

function RoutingCheatSheet() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>⚡ React Routing Cheat Sheet</h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>Quick reference for all React Router v6 patterns and hooks</p>

      {/* Installation & Setup */}
      <section style={{ marginBottom: '40px' }}>
        <h2>1️⃣ Installation & Basic Setup</h2>
        <div style={{ backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '5px', marginBottom: '10px' }}>
          <p><strong>Install React Router:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
npm install react-router-dom
          </pre>
        </div>
        <div style={{ backgroundColor: '#fff3e0', padding: '15px', borderRadius: '5px' }}>
          <p><strong>Basic App.js Setup:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}`}
          </pre>
        </div>
      </section>

      {/* Navigation Components */}
      <section style={{ marginBottom: '40px' }}>
        <h2>2️⃣ Navigation Components</h2>
        
        <div style={{ backgroundColor: '#e3f2fd', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <p><strong>&lt;Link&gt; - Basic Navigation:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { Link } from 'react-router-dom';

<Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to={'/products/' + productId}>Product</Link>`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#f3e5f5', padding: '15px', borderRadius: '5px' }}>
          <p><strong>&lt;NavLink&gt; - With Active Styling:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { NavLink } from 'react-router-dom';

// With className function
<NavLink 
  to="/about" 
  className={({ isActive }) => isActive ? 'active' : ''}
>
  About
</NavLink>

// With style function
<NavLink 
  to="/about"
  style={({ isActive }) => ({
    color: isActive ? 'red' : 'blue'
  })}
>
  About
</NavLink>`}
          </pre>
        </div>
      </section>

      {/* Routing Hooks */}
      <section style={{ marginBottom: '40px' }}>
        <h2>3️⃣ Routing Hooks (Most Important)</h2>
        
        <div style={{ backgroundColor: '#e8f5e9', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <p><strong>useNavigate - Programmatic Navigation:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { useNavigate } from 'react-router-dom';

function MyComponent() {
  const navigate = useNavigate();
  
  // Navigate to path
  navigate('/dashboard');
  
  // Navigate with options
  navigate('/dashboard', { replace: true });
  
  // Go back in history
  navigate(-1); // Go back 1 page
  navigate(-2); // Go back 2 pages
  
  // Pass state
  navigate('/dashboard', { state: { user: 'John' } });
  
  // Example button
  return <button onClick={() => navigate('/about')}>Go to About</button>;
}`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#fce4ec', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <p><strong>useParams - Extract URL Parameters:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`// Route definition
<Route path="/user/:id/:name" element={<User />} />

// Component
import { useParams } from 'react-router-dom';

function User() {
  const { id, name } = useParams();
  return <h1>User {name} (ID: {id})</h1>;
}

// URL: /user/123/john
// Output: User john (ID: 123)`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#e0f2f1', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <p><strong>useLocation - Get Route Info:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { useLocation } from 'react-router-dom';

function MyComponent() {
  const location = useLocation();
  
  // location.pathname - current path
  // location.search - query string (?key=value)
  // location.hash - hash fragment (#section)
  // location.state - state passed via navigate()
  
  return (
    <div>
      <p>Current: {location.pathname}</p>
      <p>Query: {location.search}</p>
      {location.state?.user && <p>User: {location.state.user}</p>}
    </div>
  );
}`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#f1f8e9', padding: '15px', borderRadius: '5px' }}>
          <p><strong>useSearchParams - Query Parameters:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { useSearchParams } from 'react-router-dom';

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Get parameter
  const query = searchParams.get('q');
  
  // Set parameter
  setSearchParams({ q: 'react', page: 1 });
  
  // Example
  const page = searchParams.get('page') || '1';
  
  return (
    <div>
      <p>Search: {query}</p>
      <p>Page: {page}</p>
    </div>
  );
}

// URLs:
// /search?q=react&page=1
// /search?q=routing&page=2`}
          </pre>
        </div>
      </section>

      {/* Route Patterns */}
      <section style={{ marginBottom: '40px' }}>
        <h2>4️⃣ Route Patterns</h2>
        
        <div style={{ backgroundColor: '#fff9c4', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <p><strong>Dynamic Routes:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`// Single parameter
<Route path="/user/:id" element={<User />} />

// Multiple parameters
<Route path="/user/:id/post/:postId" element={<UserPost />} />

// Optional parameter
<Route path="/search/:query?" element={<Search />} />

// Wildcard (404)
<Route path="*" element={<NotFound />} />`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#f0f4c3', padding: '15px', borderRadius: '5px' }}>
          <p><strong>Nested Routes:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { Outlet } from 'react-router-dom';

// Route structure
<Routes>
  <Route path="/dashboard" element={<Dashboard />}>
    <Route path="overview" element={<Overview />} />
    <Route path="analytics" element={<Analytics />} />
  </Route>
</Routes>

// Dashboard component
function Dashboard() {
  return (
    <div>
      <Sidebar />
      <Outlet />  {/* Renders Overview or Analytics */}
    </div>
  );
}`}
          </pre>
        </div>
      </section>

      {/* Advanced Patterns */}
      <section style={{ marginBottom: '40px' }}>
        <h2>5️⃣ Advanced Patterns</h2>
        
        <div style={{ backgroundColor: '#ede7f6', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <p><strong>Protected Route (Authentication):</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { Navigate } from 'react-router-dom';

function ProtectedRoute({ isAuth, children }) {
  return isAuth ? children : <Navigate to="/login" />;
}

// Usage
<Route 
  path="/admin" 
  element={
    <ProtectedRoute isAuth={isLoggedIn}>
      <AdminDashboard />
    </ProtectedRoute>
  } 
/>`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#f1f8e9', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <p><strong>Lazy Loading Routes:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { lazy, Suspense } from 'react';

const Home = lazy(() => import('./pages/Home'));
const Admin = lazy(() => import('./pages/Admin'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Suspense>
  );
}`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#fce4ec', padding: '15px', borderRadius: '5px' }}>
          <p><strong>Passing State Between Routes:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`// From component
const navigate = useNavigate();
navigate('/dashboard', { 
  state: { 
    user: 'John', 
    role: 'admin' 
  } 
});

// To component
const location = useLocation();
const { user, role } = location.state || {};`}
          </pre>
        </div>
      </section>

      {/* Common Tasks */}
      <section style={{ marginBottom: '40px' }}>
        <h2>6️⃣ Common Tasks & Solutions</h2>
        
        <div style={{ backgroundColor: '#eceff1', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <p><strong>Redirect After Login:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`const handleLogin = () => {
  setUser(loginData);
  navigate('/dashboard', { replace: true });
  // replace: true removes login from history
}`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#f3e5f5', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <p><strong>Active Link Styling:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`<NavLink 
  to="/about" 
  className={({ isActive }) => isActive ? 'nav-active' : 'nav-link'}
>
  About
</NavLink>

// CSS
.nav-active { color: red; font-weight: bold; }
.nav-link { color: blue; }`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#e3f2fd', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
          <p><strong>Check Current Route:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`import { useMatch } from 'react-router-dom';

function MyComponent() {
  const adminMatch = useMatch('/admin');
  const userMatch = useMatch('/user/:id');
  
  if (adminMatch) {
    return <div>On admin page</div>;
  }
  
  if (userMatch) {
    return <div>Viewing user: {userMatch.params.id}</div>;
  }
}`}
          </pre>
        </div>

        <div style={{ backgroundColor: '#fff3e0', padding: '15px', borderRadius: '5px' }}>
          <p><strong>Filter/Search with Query Params:</strong></p>
          <pre style={{ backgroundColor: '#333', color: '#0f0', padding: '10px', borderRadius: '5px', overflow: 'auto' }}>
{`function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category');
  const sort = searchParams.get('sort') || 'name';
  
  const handleFilter = (cat) => {
    setSearchParams({ category: cat, sort });
  };
  
  return <div>Filtered by {category}</div>;
}

// URL: /products?category=electronics&sort=price`}
          </pre>
        </div>
      </section>

      {/* Quick Comparison */}
      <section style={{ marginBottom: '40px' }}>
        <h2>7️⃣ Hooks Comparison Table</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
          <thead>
            <tr style={{ backgroundColor: '#333', color: 'white' }}>
              <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Hook</th>
              <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Purpose</th>
              <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Returns</th>
              <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Returns</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}><strong>useNavigate</strong></td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Navigate to routes</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Function</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>navigate(path, options)</td>
            </tr>
            <tr>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}><strong>useParams</strong></td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Get URL params</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Object</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>{'{id: "123", name: "john"}'}</td>
            </tr>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}><strong>useLocation</strong></td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Route information</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Object</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>pathname, search, hash, state</td>
            </tr>
            <tr>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}><strong>useSearchParams</strong></td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Query parameters</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Array</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>[params, setParams]</td>
            </tr>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}><strong>useMatch</strong></td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Match route pattern</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Object | null</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>{'{params, pathname}'}</td>
            </tr>
            <tr>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}><strong>useOutlet</strong></td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Render nested routes</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>JSX | null</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>Component or null</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Best Practices */}
      <section style={{ backgroundColor: '#e8f5e9', padding: '20px', borderRadius: '5px' }}>
        <h2>✅ Best Practices</h2>
        <ul style={{ fontSize: '15px', lineHeight: '2' }}>
          <li>✅ Always wrap app with &lt;BrowserRouter&gt; or &lt;Router&gt;</li>
          <li>✅ Use &lt;Link&gt; instead of &lt;a&gt; for better performance</li>
          <li>✅ Handle 404 routes with catch-all &lt;Route path="*"&gt;</li>
          <li>✅ Use &lt;NavLink&gt; for navigation that needs active state</li>
          <li>✅ Validate params before using them (may be undefined)</li>
          <li>✅ Lazy load components to reduce initial bundle</li>
          <li>✅ Use useNavigate for programmatic navigation</li>
          <li>✅ Pass sensitive data via state, not URL params</li>
          <li>✅ Implement protected routes for authenticated pages</li>
          <li>✅ Use useSearchParams for filters/pagination</li>
        </ul>
      </section>
    </div>
  );
}

export default RoutingCheatSheet;
