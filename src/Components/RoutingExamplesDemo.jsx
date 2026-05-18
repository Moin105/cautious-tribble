import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, useNavigate, useParams, useLocation, useSearchParams, Navigate } from 'react-router-dom';

/**
 * ============================================================================
 * INTERACTIVE ROUTING EXAMPLES & DEMONSTRATIONS
 * ============================================================================
 * 
 * This component demonstrates practical routing implementations with
 * working examples that you can test and modify.
 */

// ========== EXAMPLE 1: PRODUCT LISTING WITH DYNAMIC ROUTES ==========
function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();

  // Mock product data
  const products = {
    1: { id: 1, name: 'Laptop', price: '$999', description: 'High-performance laptop' },
    2: { id: 2, name: 'Phone', price: '$699', description: 'Latest smartphone' },
    3: { id: 3, name: 'Tablet', price: '$399', description: 'Portable device' },
  };

  const product = products[productId];

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
      <h2>Product Details</h2>
      <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '5px' }}>
        <h3>{product.name}</h3>
        <p><strong>ID:</strong> {product.id}</p>
        <p><strong>Price:</strong> {product.price}</p>
        <p><strong>Description:</strong> {product.description}</p>
        <button onClick={() => navigate('/products')} style={{ marginRight: '10px' }}>
          ← Back to Products
        </button>
        <button onClick={() => navigate(-1)}>
          ← Previous Page
        </button>
      </div>
    </div>
  );
}

function ProductList() {
  const navigate = useNavigate();
  const products = [
    { id: 1, name: 'Laptop', price: '$999' },
    { id: 2, name: 'Phone', price: '$699' },
    { id: 3, name: 'Tablet', price: '$399' },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>📦 Products</h2>
      <div style={{ display: 'grid', gap: '10px' }}>
        {products.map(product => (
          <div key={product.id} style={{ backgroundColor: '#f5f5f5', padding: '10px', borderRadius: '5px' }}>
            <h4>{product.name} - {product.price}</h4>
            <button onClick={() => navigate(`/products/${product.id}`)}>
              View Details →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========== EXAMPLE 2: SEARCH WITH QUERY PARAMETERS ==========
function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [inputValue, setInputValue] = useState(query);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchParams({ q: inputValue });
    }
  };

  const mockResults = [
    { id: 1, title: 'React Basics', relevance: '95%' },
    { id: 2, title: 'React Hooks', relevance: '88%' },
    { id: 3, title: 'React Routing', relevance: '92%' },
    { id: 4, title: 'React Context API', relevance: '85%' },
  ];

  const filteredResults = query
    ? mockResults.filter(item => item.title.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div style={{ padding: '20px' }}>
      <h2>🔍 Search Example</h2>
      <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search for React topics..."
          style={{ padding: '8px', width: '300px', marginRight: '10px' }}
        />
        <button type="submit">Search</button>
      </form>

      {query && (
        <div>
          <h3>Results for "{query}":</h3>
          {filteredResults.length > 0 ? (
            <ul>
              {filteredResults.map(result => (
                <li key={result.id}>
                  <strong>{result.title}</strong> - Relevance: {result.relevance}
                </li>
              ))}
            </ul>
          ) : (
            <p>No results found for "{query}"</p>
          )}
        </div>
      )}
    </div>
  );
}

// ========== EXAMPLE 3: LOCATION TRACKING ==========
function LocationTracker() {
  const location = useLocation();

  return (
    <div style={{ padding: '20px', backgroundColor: '#fff9c4', borderRadius: '5px' }}>
      <h2>📍 Current Location Info</h2>
      <div style={{ fontFamily: 'monospace', fontSize: '12px', backgroundColor: '#f5f5f5', padding: '10px', borderRadius: '5px' }}>
        <p><strong>Pathname:</strong> {location.pathname}</p>
        <p><strong>Search:</strong> {location.search || '(none)'}</p>
        <p><strong>Hash:</strong> {location.hash || '(none)'}</p>
        <p><strong>State:</strong> {JSON.stringify(location.state) || '(none)'}</p>
        <p><strong>Key:</strong> {location.key}</p>
      </div>
    </div>
  );
}

// ========== EXAMPLE 4: USER PROFILE WITH PROTECTED ROUTE ==========
function UserProfile() {
  const { username } = useParams();
  const location = useLocation();

  return (
    <div style={{ padding: '20px', backgroundColor: '#e8f5e9', borderRadius: '5px' }}>
      <h2>👤 User Profile</h2>
      <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '5px' }}>
        <h3>@{username}</h3>
        <p><strong>Email:</strong> {username}@example.com</p>
        <p><strong>Member Since:</strong> 2024</p>
        {location.state?.role && (
          <p><strong>Role:</strong> {location.state.role}</p>
        )}
      </div>
    </div>
  );
}

function UsersList() {
  const navigate = useNavigate();
  const users = ['john', 'jane', 'bob', 'alice'];

  return (
    <div style={{ padding: '20px' }}>
      <h2>👥 Users</h2>
      <div style={{ display: 'grid', gap: '10px' }}>
        {users.map(user => (
          <button
            key={user}
            onClick={() => navigate(`/users/${user}`, {
              state: { role: 'Member' }
            })}
            style={{ padding: '10px', backgroundColor: '#e3f2fd', border: 'none', cursor: 'pointer', borderRadius: '5px' }}
          >
            View {user}'s profile →
          </button>
        ))}
      </div>
    </div>
  );
}

// ========== EXAMPLE 5: PROTECTED ROUTE COMPONENT ==========
function ProtectedRoute({ isLoggedIn, children }) {
  return isLoggedIn ? children : <Navigate to="/login-demo" />;
}

function ProtectedDashboard() {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f3e5f5', borderRadius: '5px' }}>
      <h2>🔒 Protected Dashboard</h2>
      <p style={{ color: 'green' }}>✓ You are logged in and can see this protected page!</p>
      <p>This page would not be accessible without authentication.</p>
    </div>
  );
}

function LoginDemo() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Simulate login
    alert('Login successful!');
    navigate('/dashboard-demo', { replace: true });
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#ffebee', borderRadius: '5px' }}>
      <h2>🔑 Login Required</h2>
      <p>This route is protected. Please login to continue.</p>
      <button onClick={handleLogin} style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px' }}>
        Simulate Login
      </button>
    </div>
  );
}

// ========== MAIN ROUTING EXAMPLE COMPONENT ==========
function RoutingExamplesDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <div style={{ fontFamily: 'Arial, sans-serif' }}>
        {/* Navigation Header */}
        <div style={{ backgroundColor: '#333', color: 'white', padding: '15px', display: 'flex', gap: '20px', alignItems: 'center' }}>
          <h1 style={{ margin: 0 }}>🚀 React Routing Examples</h1>
          <div style={{ display: 'flex', gap: '15px', marginLeft: 'auto' }}>
            <NavLink
              to="/"
              style={({ isActive }) => ({
                color: isActive ? '#ffeb3b' : 'white',
                textDecoration: 'none',
                cursor: 'pointer',
                fontWeight: isActive ? 'bold' : 'normal'
              })}
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              style={({ isActive }) => ({
                color: isActive ? '#ffeb3b' : 'white',
                textDecoration: 'none',
                cursor: 'pointer',
                fontWeight: isActive ? 'bold' : 'normal'
              })}
            >
              Products
            </NavLink>
            <NavLink
              to="/search"
              style={({ isActive }) => ({
                color: isActive ? '#ffeb3b' : 'white',
                textDecoration: 'none',
                cursor: 'pointer',
                fontWeight: isActive ? 'bold' : 'normal'
              })}
            >
              Search
            </NavLink>
            <NavLink
              to="/users"
              style={({ isActive }) => ({
                color: isActive ? '#ffeb3b' : 'white',
                textDecoration: 'none',
                cursor: 'pointer',
                fontWeight: isActive ? 'bold' : 'normal'
              })}
            >
              Users
            </NavLink>
            <NavLink
              to="/dashboard-demo"
              style={({ isActive }) => ({
                color: isActive ? '#ffeb3b' : 'white',
                textDecoration: 'none',
                cursor: 'pointer',
                fontWeight: isActive ? 'bold' : 'normal'
              })}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/location"
              style={({ isActive }) => ({
                color: isActive ? '#ffeb3b' : 'white',
                textDecoration: 'none',
                cursor: 'pointer',
                fontWeight: isActive ? 'bold' : 'normal'
              })}
            >
              Location
            </NavLink>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            {/* Home Route */}
            <Route
              path="/"
              element={
                <div>
                  <h1>Welcome to Routing Examples</h1>
                  <p>This app demonstrates all React Router v6 hooks and patterns in action.</p>
                  <div style={{ backgroundColor: '#e3f2fd', padding: '15px', borderRadius: '5px', marginTop: '20px' }}>
                    <h3>📚 Try These Examples:</h3>
                    <ul>
                      <li><Link to="/products">View Products</Link> - Uses <code>useNavigate</code> and <code>useParams</code></li>
                      <li><Link to="/search?q=react">Search</Link> - Uses <code>useSearchParams</code></li>
                      <li><Link to="/users">Browse Users</Link> - Uses nested routes and state passing</li>
                      <li><Link to="/location">View Current Location</Link> - Uses <code>useLocation</code></li>
                      <li><Link to="/dashboard-demo">Protected Route Demo</Link> - Shows authentication example</li>
                    </ul>
                  </div>
                </div>
              }
            />

            {/* Products Routes */}
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:productId" element={<ProductDetail />} />

            {/* Search Route */}
            <Route path="/search" element={<SearchResults />} />

            {/* Users Routes */}
            <Route path="/users" element={<UsersList />} />
            <Route path="/users/:username" element={<UserProfile />} />

            {/* Location Route */}
            <Route path="/location" element={<LocationTracker />} />

            {/* Protected Route */}
            <Route
              path="/dashboard-demo"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <ProtectedDashboard />
                </ProtectedRoute>
              }
            />

            {/* Login Route */}
            <Route path="/login-demo" element={<LoginDemo />} />

            {/* 404 Not Found */}
            <Route
              path="*"
              element={
                <div style={{ padding: '20px' }}>
                  <h2>❌ 404 - Page Not Found</h2>
                  <p>The page you're looking for doesn't exist.</p>
                  <Link to="/">← Go Back Home</Link>
                </div>
              }
            />
          </Routes>
        </div>

        {/* Footer with Info */}
        <div style={{ backgroundColor: '#f5f5f5', padding: '20px', marginTop: '40px', borderTop: '1px solid #ddd' }}>
          <h3>📖 Hooks Used in This Demo:</h3>
          <ul>
            <li><strong>useNavigate:</strong> Navigate to products and users</li>
            <li><strong>useParams:</strong> Extract product ID and username from URL</li>
            <li><strong>useLocation:</strong> Display current route information</li>
            <li><strong>useSearchParams:</strong> Manage search query parameters</li>
            <li><strong>NavLink:</strong> Highlight active navigation links</li>
            <li><strong>Link:</strong> Create navigation without page reload</li>
          </ul>
        </div>
      </div>
    </Router>
  );
}

export default RoutingExamplesDemo;
