/**
 * ============================================================================
 * FETCH API & DATA HANDLING - THEORY & BEST PRACTICES GUIDE
 * ============================================================================
 * 
 * This document provides:
 * - Theoretical concepts of API calling
 * - Data handling best practices
 * - Common patterns and anti-patterns
 * - Real-world scenarios
 * 
 * ============================================================================
 */

// ============================================================================
// PART 1: UNDERSTANDING APIs AND HTTP
// ============================================================================

/**
 * WHAT IS AN API?
 * ================================================================================
 * 
 * API = Application Programming Interface
 * - A set of rules for how software applications communicate
 * - Allows frontend to request/send data to backend
 * - Works over HTTP/HTTPS protocol
 * 
 * Example Flow:
 * 1. Client (Browser) sends request to API
 * 2. Server receives and processes request
 * 3. Server sends response back to client
 * 4. Client displays/uses the data
 * 
 * REST API (Representational State Transfer)
 * - Uses standard HTTP methods for operations
 * - URLs represent resources (nouns, not verbs)
 * 
 * Bad URL:  /getUsers, /createPost, /deleteComment
 * Good URL: /users, /posts, /comments
 * 
 * ============================================================================
 */

// ============================================================================
// PART 2: HTTP METHODS - When to Use What
// ============================================================================

/**
 * GET - RETRIEVE DATA
 * ================================================================================
 * Purpose: Fetch/read data from server
 * Safe: Yes (doesn't change data)
 * Idempotent: Yes (same result every time)
 * Body: No
 * Cache: Yes (responses are cached by default)
 * 
 * Examples:
 * - Get user profile: GET /users/123
 * - Get all posts: GET /posts
 * - Get filtered data: GET /posts?userId=1&limit=10
 * 
 * ================================================================================
 */

/**
 * POST - CREATE DATA
 * ================================================================================
 * Purpose: Create new resource on server
 * Safe: No (changes data)
 * Idempotent: No (creates new resource each time)
 * Body: Yes (contains data to create)
 * Cache: No
 * 
 * Examples:
 * - Create new user: POST /users
 * - Create new post: POST /posts
 * - Submit form: POST /contacts
 * 
 * Request body example:
 * {
 *   "title": "My First Post",
 *   "content": "Hello World",
 *   "authorId": 1
 * }
 * 
 * ================================================================================
 */

/**
 * PUT - REPLACE ENTIRE RESOURCE
 * ================================================================================
 * Purpose: Replace entire resource with new data
 * Safe: No (changes data)
 * Idempotent: Yes (same result every time - complete replacement)
 * Body: Yes (must include all fields)
 * Cache: No
 * 
 * Difference from PATCH:
 * - PUT: Replace ENTIRE record (must include all fields)
 * - PATCH: Update SPECIFIC fields only
 * 
 * Example: Update user profile completely
 * PUT /users/123
 * {
 *   "id": 123,
 *   "name": "Jane Doe",
 *   "email": "jane@example.com",
 *   "age": 30,
 *   "address": "123 Main St",
 *   "phone": "555-1234"
 * }
 * 
 * ================================================================================
 */

/**
 * PATCH - PARTIAL UPDATE
 * ================================================================================
 * Purpose: Update only specified fields of resource
 * Safe: No (changes data)
 * Idempotent: Yes (same result every time)
 * Body: Yes (only changed fields needed)
 * Cache: No
 * 
 * Example: Update only user's name
 * PATCH /users/123
 * {
 *   "name": "Jane Doe"
 * }
 * 
 * Server keeps other fields unchanged (email, age, etc.)
 * 
 * ================================================================================
 */

/**
 * DELETE - REMOVE RESOURCE
 * ================================================================================
 * Purpose: Delete resource from server
 * Safe: No (changes data)
 * Idempotent: Yes (resource is deleted, subsequent calls get 404)
 * Body: Usually no
 * Cache: No
 * 
 * Example: Delete user
 * DELETE /users/123
 * 
 * ================================================================================
 */

// ============================================================================
// PART 3: HTTP STATUS CODES - What They Mean
// ============================================================================

/**
 * 2xx - SUCCESS (Request succeeded)
 * ================================================================================
 * 200 OK              - Request successful, data returned
 * 201 Created         - Resource created successfully
 * 204 No Content      - Request successful, no content to return
 * 
 * Example: GET request returns 200 with user data
 * ================================================================================
 */

/**
 * 3xx - REDIRECTION (Further action needed)
 * ================================================================================
 * 301 Moved Permanently - Resource moved to new URL permanently
 * 302 Found             - Resource temporarily at different URL
 * 304 Not Modified      - Cached version still valid
 * 
 * Example: Old API endpoint redirects to new URL
 * ================================================================================
 */

/**
 * 4xx - CLIENT ERROR (Bad request from client)
 * ================================================================================
 * 400 Bad Request             - Malformed request syntax
 * 401 Unauthorized            - Authentication required
 * 403 Forbidden               - Authenticated but no permission
 * 404 Not Found               - Resource doesn't exist
 * 409 Conflict                - Request conflicts with current state
 * 429 Too Many Requests       - Rate limit exceeded
 * 
 * Examples:
 * - GET /users/999 returns 404 (user doesn't exist)
 * - POST without auth token returns 401
 * - POST with invalid data returns 400
 * ================================================================================
 */

/**
 * 5xx - SERVER ERROR (Server failed to process valid request)
 * ================================================================================
 * 500 Internal Server Error   - Server encountered error
 * 503 Service Unavailable     - Server temporarily down
 * 
 * Examples:
 * - Database connection error returns 500
 * - Server under maintenance returns 503
 * ================================================================================
 */

// ============================================================================
// PART 4: HEADERS - Communication Metadata
// ============================================================================

/**
 * REQUEST HEADERS - Information about the request
 * ================================================================================
 * 
 * Content-Type
 * - Tells server what format data is in
 * - Most common: 'application/json'
 * - Also: 'text/html', 'text/plain', 'application/x-www-form-urlencoded'
 * 
 * Authorization
 * - Provides authentication credentials
 * - Common formats:
 *   - Bearer token: 'Authorization: Bearer abc123token'
 *   - Basic auth: 'Authorization: Basic username:password'
 *   - API key: 'Authorization: ApiKey abc123'
 * 
 * Accept
 * - Tells server what format client expects in response
 * - Usually 'application/json'
 * 
 * User-Agent
 * - Identifies what client is making request
 * - Example: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
 * 
 * Custom Headers
 * - API-specific headers defined by server
 * - Example: 'X-API-Version: 2.0'
 * 
 * ================================================================================
 */

/**
 * RESPONSE HEADERS - Information from server
 * ================================================================================
 * 
 * Content-Type
 * - Format of response data
 * - 'application/json', 'text/html', etc.
 * 
 * Content-Length
 * - Size of response body in bytes
 * 
 * Cache-Control
 * - How long to cache response
 * - 'max-age=3600' means cache for 1 hour
 * - 'no-cache' means always validate with server
 * 
 * Set-Cookie
 * - Server tells browser to store cookie
 * - Used for session management
 * 
 * CORS Headers
 * - Control cross-origin requests
 * - 'Access-Control-Allow-Origin: *'
 * - Determines if browser can access response
 * 
 * ================================================================================
 */

// ============================================================================
// PART 5: DATA HANDLING PATTERNS
// ============================================================================

/**
 * PATTERN 1: Simple Request/Response
 * ================================================================================
 * 
 * // Get user data
 * fetch('/api/users/1')
 *   .then(response => response.json())
 *   .then(data => console.log(data))
 *   .catch(error => console.error(error));
 * 
 * When to use:
 * - Simple data retrieval
 * - No complex error handling needed
 * - No loading states
 * 
 * ================================================================================
 */

/**
 * PATTERN 2: Request with Loading State
 * ================================================================================
 * 
 * // In React component
 * const [data, setData] = useState(null);
 * const [loading, setLoading] = useState(false);
 * 
 * useEffect(() => {
 *   setLoading(true);
 *   fetch('/api/users')
 *     .then(res => res.json())
 *     .then(data => {
 *       setData(data);
 *       setLoading(false);
 *     });
 * }, []);
 * 
 * if (loading) return <p>Loading...</p>;
 * if (!data) return <p>No data</p>;
 * 
 * When to use:
 * - User interface needs to show loading state
 * - Better user experience
 * - Prevents state confusion
 * 
 * ================================================================================
 */

/**
 * PATTERN 3: Request with Error Handling
 * ================================================================================
 * 
 * const [data, setData] = useState(null);
 * const [loading, setLoading] = useState(false);
 * const [error, setError] = useState(null);
 * 
 * useEffect(() => {
 *   setLoading(true);
 *   setError(null);
 *   
 *   fetch('/api/users')
 *     .then(res => {
 *       if (!res.ok) throw new Error('Failed to fetch');
 *       return res.json();
 *     })
 *     .then(data => setData(data))
 *     .catch(err => setError(err.message))
 *     .finally(() => setLoading(false));
 * }, []);
 * 
 * When to use:
 * - Production applications
 * - Need to handle failures gracefully
 * - User needs to know about errors
 * 
 * ================================================================================
 */

/**
 * PATTERN 4: Data Transformation/Mapping
 * ================================================================================
 * 
 * // API returns: { id: 1, first_name: "John", last_name: "Doe" }
 * // App needs: { id: 1, fullName: "John Doe" }
 * 
 * fetch('/api/users')
 *   .then(res => res.json())
 *   .then(users => 
 *     users.map(user => ({
 *       id: user.id,
 *       fullName: `${user.first_name} ${user.last_name}`,
 *       email: user.email
 *     }))
 *   )
 *   .then(transformedUsers => setUsers(transformedUsers));
 * 
 * Why transform data:
 * - API format may differ from UI needs
 * - Reduce component complexity
 * - Consistent data structure in app
 * 
 * ================================================================================
 */

/**
 * PATTERN 5: Filtering/Searching
 * ================================================================================
 * 
 * // Method 1: Server-side filtering (recommended)
 * fetch(`/api/posts?userId=1&category=tech&limit=10`)
 *   .then(res => res.json())
 *   .then(data => setFilteredPosts(data));
 * 
 * // Method 2: Client-side filtering (for small datasets)
 * fetch('/api/posts')
 *   .then(res => res.json())
 *   .then(posts => 
 *     posts.filter(post => 
 *       post.userId === 1 && 
 *       post.category === 'tech'
 *     )
 *   )
 *   .then(filtered => setFilteredPosts(filtered));
 * 
 * When to use:
 * - Server-side: Large datasets, better performance
 * - Client-side: Small datasets, instant filtering
 * 
 * ================================================================================
 */

/**
 * PATTERN 6: Pagination
 * ================================================================================
 * 
 * const [page, setPage] = useState(1);
 * const [posts, setPosts] = useState([]);
 * 
 * const fetchPage = async (pageNum) => {
 *   const limit = 10;
 *   const offset = (pageNum - 1) * limit;
 *   
 *   const response = await fetch(
 *     `/api/posts?limit=${limit}&offset=${offset}`
 *   );
 *   const data = await response.json();
 *   setPosts(data);
 *   setPage(pageNum);
 * };
 * 
 * When to use:
 * - Large datasets
 * - Prevent loading entire dataset at once
 * - Better performance and UX
 * 
 * ================================================================================
 */

// ============================================================================
// PART 6: ERROR HANDLING STRATEGIES
// ============================================================================

/**
 * ERROR TYPES IN FETCH
 * ================================================================================
 * 
 * 1. NETWORK ERROR
 *    - No internet connection
 *    - Server unreachable
 *    - Type: TypeError
 *    
 * 2. HTTP ERROR
 *    - Server responds with error status (404, 500, etc.)
 *    - response.ok is false
 *    
 * 3. PARSING ERROR
 *    - Response body is not valid JSON
 *    - Throws error on response.json()
 *    
 * 4. TIMEOUT
 *    - Request takes too long
 *    - Network latency or server slow
 *    
 * 5. ABORT ERROR
 *    - Request was cancelled
 *    - Component unmounted while fetching
 * 
 * ================================================================================
 */

/**
 * DEFENSIVE PROGRAMMING - Best Practices
 * ================================================================================
 * 
 * ✅ DO:
 * - Check response.ok before using response
 * - Always use try/catch with async/await
 * - Validate data before using it
 * - Provide user-friendly error messages
 * - Implement timeout for long requests
 * - Log errors for debugging
 * 
 * ❌ DON'T:
 * - Assume fetch succeeded without checking response
 * - Leave errors unhandled (causes silent failures)
 * - Display raw error messages to users
 * - Make requests without error boundaries
 * - Ignore network errors
 * 
 * ================================================================================
 */

/**
 * TIMEOUT IMPLEMENTATION
 * ================================================================================
 * 
 * const fetchWithTimeout = async (url, timeout = 5000) => {
 *   const controller = new AbortController();
 *   const timeoutId = setTimeout(() => controller.abort(), timeout);
 *   
 *   try {
 *     const response = await fetch(url, {
 *       signal: controller.signal
 *     });
 *     clearTimeout(timeoutId);
 *     return response.json();
 *   } catch (error) {
 *     if (error.name === 'AbortError') {
 *       console.error('Request timeout');
 *     }
 *     throw error;
 *   }
 * };
 * 
 * Usage:
 * try {
 *   const data = await fetchWithTimeout('/api/users', 3000);
 * } catch (error) {
 *   console.error('Failed to fetch:', error);
 * }
 * 
 * ================================================================================
 */

// ============================================================================
// PART 7: SECURITY CONSIDERATIONS
// ============================================================================

/**
 * AUTHENTICATION
 * ================================================================================
 * 
 * Tokens should be:
 * - Stored securely (NOT in localStorage for sensitive data)
 * - Sent in Authorization header, NOT in URL
 * - Refreshed before expiration
 * - Revoked when user logs out
 * 
 * Example:
 * fetch('/api/users', {
 *   headers: {
 *     'Authorization': `Bearer ${getToken()}`
 *   }
 * });
 * 
 * ================================================================================
 */

/**
 * PREVENTING COMMON ATTACKS
 * ================================================================================
 * 
 * 1. SQL Injection
 *    - Backend should validate/sanitize input
 *    - Use parameterized queries
 *    
 * 2. CSRF (Cross-Site Request Forgery)
 *    - Include CSRF token in requests
 *    - Server validates token
 *    
 * 3. XSS (Cross-Site Scripting)
 *    - Escape user input before displaying
 *    - Use innerText instead of innerHTML
 *    
 * 4. API Key Exposure
 *    - Never commit API keys to version control
 *    - Use environment variables
 *    - Rotate keys regularly
 * 
 * ================================================================================
 */

// ============================================================================
// PART 8: PERFORMANCE OPTIMIZATION
// ============================================================================

/**
 * CACHING STRATEGIES
 * ================================================================================
 * 
 * 1. Browser Caching
 *    - Automatic via HTTP Cache-Control headers
 *    - Backend sets: 'Cache-Control: max-age=3600'
 *    - Browser doesn't re-fetch for 1 hour
 *    
 * 2. Application Caching
 *    - Store in state/context
 *    - Prevent duplicate requests
 *    
 * 3. Local Storage
 *    - Persist data across page reloads
 *    - Good for non-sensitive data
 * 
 * ================================================================================
 */

/**
 * OPTIMIZATION TIPS
 * ================================================================================
 * 
 * ✅ Use query parameters for filtering (not fetching all, then filtering)
 * ✅ Limit response data (e.g., ?fields=name,email)
 * ✅ Use pagination instead of fetching all items
 * ✅ Debounce search requests
 * ✅ Cancel previous requests when making new ones
 * ✅ Use HTTP compression (gzip)
 * ✅ Batch multiple requests when possible
 * 
 * ================================================================================
 */

/**
 * DEBOUNCING SEARCH
 * ================================================================================
 * 
 * // Prevent fetching on every keystroke
 * const [searchTerm, setSearchTerm] = useState('');
 * const [results, setResults] = useState([]);
 * 
 * useEffect(() => {
 *   // Set delay of 500ms before making request
 *   const timeoutId = setTimeout(() => {
 *     if (searchTerm.trim()) {
 *       fetch(`/api/search?q=${searchTerm}`)
 *         .then(res => res.json())
 *         .then(data => setResults(data));
 *     }
 *   }, 500);
 *   
 *   // Clear timeout if user types again
 *   return () => clearTimeout(timeoutId);
 * }, [searchTerm]);
 * 
 * ================================================================================
 */

// ============================================================================
// PART 9: COMMON MISTAKES & HOW TO AVOID THEM
// ============================================================================

/**
 * MISTAKE 1: Not checking response.ok
 * ================================================================================
 * 
 * ❌ BAD:
 * fetch('/api/users')
 *   .then(res => res.json())
 *   .then(data => console.log(data)); // Doesn't check for errors
 * 
 * ✅ GOOD:
 * fetch('/api/users')
 *   .then(res => {
 *     if (!res.ok) throw new Error(`Status ${res.status}`);
 *     return res.json();
 *   })
 *   .then(data => console.log(data));
 * 
 * ================================================================================
 */

/**
 * MISTAKE 2: Assuming fetch catches HTTP errors
 * ================================================================================
 * 
 * ❌ BAD:
 * // Fetch does NOT reject on 404 or 500
 * // It only rejects on network errors
 * fetch('/api/users')
 *   .catch(err => console.log('Only network errors caught'));
 * 
 * ✅ GOOD:
 * // Must manually check response.ok
 * fetch('/api/users')
 *   .then(res => {
 *     if (!res.ok) throw new Error('HTTP Error');
 *     return res.json();
 *   })
 *   .catch(err => console.log('Network or HTTP errors caught'));
 * 
 * ================================================================================
 */

/**
 * MISTAKE 3: Using async directly in useEffect
 * ================================================================================
 * 
 * ❌ BAD:
 * useEffect(async () => { // ERROR: useEffect can't be async
 *   const data = await fetch('/api/users');
 * }, []);
 * 
 * ✅ GOOD:
 * useEffect(() => {
 *   const fetchData = async () => {
 *     const data = await fetch('/api/users');
 *   };
 *   fetchData();
 * }, []);
 * 
 * ================================================================================
 */

/**
 * MISTAKE 4: Not handling aborts on unmount
 * ================================================================================
 * 
 * ❌ BAD:
 * useEffect(() => {
 *   fetch('/api/users')
 *     .then(res => res.json())
 *     .then(data => setData(data)); // Error if component unmounts
 * }, []);
 * 
 * ✅ GOOD:
 * useEffect(() => {
 *   const controller = new AbortController();
 *   
 *   fetch('/api/users', { signal: controller.signal })
 *     .then(res => res.json())
 *     .then(data => setData(data))
 *     .catch(err => {
 *       if (err.name !== 'AbortError') console.error(err);
 *     });
 *   
 *   return () => controller.abort();
 * }, []);
 * 
 * ================================================================================
 */

/**
 * MISTAKE 5: Storing sensitive data insecurely
 * ================================================================================
 * 
 * ❌ BAD:
 * // API key/token exposed in code
 * const token = 'my-secret-token-12345';
 * 
 * ❌ BAD:
 * // Sensitive data in localStorage (vulnerable to XSS)
 * localStorage.setItem('apiToken', token);
 * 
 * ✅ GOOD:
 * // Use environment variables
 * const token = process.env.REACT_APP_API_TOKEN;
 * 
 * ✅ GOOD:
 * // Use httpOnly cookies (server-set, not accessible via JS)
 * // Sent automatically with requests
 * 
 * ================================================================================
 */

// ============================================================================
// PART 10: TESTING FETCH REQUESTS
// ============================================================================

/**
 * UNIT TESTING WITH MOCK DATA
 * ================================================================================
 * 
 * import { render, screen, waitFor } from '@testing-library/react';
 * 
 * test('fetches and displays data', async () => {
 *   // Mock fetch globally
 *   global.fetch = jest.fn(() =>
 *     Promise.resolve({
 *       ok: true,
 *       json: () => Promise.resolve([
 *         { id: 1, title: 'Post 1' },
 *         { id: 2, title: 'Post 2' }
 *       ])
 *     })
 *   );
 *   
 *   render(<PostsList />);
 *   
 *   // Wait for data to appear
 *   await waitFor(() => {
 *     expect(screen.getByText('Post 1')).toBeInTheDocument();
 *   });
 *   
 *   expect(fetch).toHaveBeenCalledWith('/api/posts');
 * });
 * 
 * ================================================================================
 */

// ============================================================================
// PART 11: REAL-WORLD EXAMPLE - User Management
// ============================================================================

/**
 * SCENARIO: Build a user management interface
 * ================================================================================
 * 
 * Requirements:
 * - List users with pagination
 * - Search users by name
 * - Add new user
 * - Edit user
 * - Delete user
 * - Show loading/error states
 * 
 * ================================================================================
 */

/**
 * API Endpoints structure:
 * 
 * GET    /api/users              - Get all users (with pagination)
 * GET    /api/users?search=name  - Search users
 * GET    /api/users/:id          - Get single user
 * POST   /api/users              - Create user
 * PUT    /api/users/:id          - Update user
 * DELETE /api/users/:id          - Delete user
 * 
 */

/**
 * Implementation considerations:
 * 
 * 1. Use AbortController to cancel pending requests
 * 2. Implement debouncing for search
 * 3. Show optimistic updates (update UI before server confirms)
 * 4. Handle concurrent requests carefully
 * 5. Cache frequently accessed data
 * 6. Validate data before sending to server
 * 7. Show success/error notifications
 * 8. Implement proper error recovery
 * 
 */

// ============================================================================
// SUMMARY & CHECKLIST
// ============================================================================

/**
 * FETCH API MASTERY CHECKLIST
 * ================================================================================
 * 
 * □ Understand HTTP methods (GET, POST, PUT, PATCH, DELETE)
 * □ Know when to use each method
 * □ Handle different response types (.json(), .text(), .blob())
 * □ Check response.ok before processing data
 * □ Use async/await for cleaner code
 * □ Implement try/catch/finally for error handling
 * □ Add loading states to UI
 * □ Display user-friendly error messages
 * □ Use headers for authentication
 * □ Transform/map data to match app needs
 * □ Implement pagination for large datasets
 * □ Use query parameters for filtering
 * □ Debounce search requests
 * □ Cancel requests on component unmount
 * □ Test fetch requests with mock data
 * □ Follow security best practices
 * □ Optimize performance with caching
 * □ Implement proper error recovery
 * □ Log errors for debugging
 * □ Document API endpoints and usage
 * 
 * ================================================================================
 */

export const APIGuideNotes = {
  title: "Complete Fetch API Guide for Students",
  description: "Comprehensive reference for API calling and data handling",
  topics: [
    "Understanding APIs and HTTP",
    "HTTP Methods (GET, POST, PUT, PATCH, DELETE)",
    "HTTP Status Codes",
    "Headers and Metadata",
    "Data Handling Patterns",
    "Error Handling Strategies",
    "Security Considerations",
    "Performance Optimization",
    "Common Mistakes",
    "Testing Approaches",
    "Real-World Examples"
  ]
};
