/**
 * ============================================================================
 * FETCH API - QUICK REFERENCE CHEAT SHEET FOR STUDENTS
 * ============================================================================
 * 
 * Save this file for quick lookup while coding!
 * Copy and paste code snippets as needed.
 * 
 * ============================================================================
 */

// ============================================================================
// 1. BASIC FETCH TEMPLATE
// ============================================================================

/**
 * COPY-PASTE: Basic Fetch Get Request
 */
const basicFetchExample = async () => {
  try {
    const response = await fetch('https://api.example.com/data');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    console.log('Data:', data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};

// ============================================================================
// 2. FETCH WITH LOADING & ERROR STATES
// ============================================================================

/**
 * COPY-PASTE: React Component with Fetch
 */
const FetchTemplate = () => {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('https://api.example.com/data');
        if (!response.ok) throw new Error(`Status ${response.status}`);
        const data = await response.json();
        setData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <div>{JSON.stringify(data)}</div>;
};

// ============================================================================
// 3. HTTP METHODS - QUICK REFERENCE
// ============================================================================

/**
 * GET - Fetch data
 */
const getRequest = async (url) => {
  const response = await fetch(url);
  return response.json();
};

/**
 * POST - Send data
 */
const postRequest = async (url, data) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

/**
 * PUT - Replace entire resource
 */
const putRequest = async (url, data) => {
  const response = await fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

/**
 * PATCH - Update specific fields
 */
const patchRequest = async (url, data) => {
  const response = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

/**
 * DELETE - Remove resource
 */
const deleteRequest = async (url) => {
  const response = await fetch(url, { method: 'DELETE' });
  return response.json();
};

// ============================================================================
// 4. STATUS CODE QUICK LOOKUP
// ============================================================================

/**
 * Quick reference for what status codes mean
 * 
 * Status: 200 - OK (Success!)
 * Status: 201 - Created (New resource created)
 * Status: 400 - Bad Request (Malformed request)
 * Status: 401 - Unauthorized (Need to login)
 * Status: 403 - Forbidden (No permission)
 * Status: 404 - Not Found (Resource doesn't exist)
 * Status: 500 - Server Error (Server problem)
 * Status: 503 - Service Unavailable (Server down)
 */

const checkStatus = (status) => {
  if (status >= 200 && status < 300) return 'Success';
  if (status >= 300 && status < 400) return 'Redirect';
  if (status >= 400 && status < 500) return 'Client Error';
  if (status >= 500) return 'Server Error';
};

// ============================================================================
// 5. COMMON FETCH PATTERNS
// ============================================================================

/**
 * Pattern: Fetch with .then() (Older syntax)
 */
const thenPattern = () => {
  fetch('/api/users')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));
};

/**
 * Pattern: Fetch with async/await (Modern syntax)
 */
const asyncAwaitPattern = async () => {
  try {
    const response = await fetch('/api/users');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
};

/**
 * Pattern: Fetch with AbortController (Timeout)
 */
const timeoutPattern = async (url, timeoutMs = 5000) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    return response.json();
  } catch (error) {
    if (error.name === 'AbortError') console.error('Request timeout');
    throw error;
  }
};

// ============================================================================
// 6. DATA TRANSFORMATION
// ============================================================================

/**
 * Map API response to application format
 */
const transformData = async (url) => {
  const response = await fetch(url);
  const data = await response.json();

  // Transform the data
  return data.map(item => ({
    id: item.id,
    name: item.full_name, // Rename field
    email: item.email_address, // Rename field
    formatted: `${item.full_name} (${item.email_address})`, // Create new field
  }));
};

// ============================================================================
// 7. QUERY PARAMETERS
// ============================================================================

/**
 * Method 1: String concatenation (simple)
 */
const withQueryString = () => {
  const userId = 1;
  const limit = 10;
  fetch(`/api/posts?userId=${userId}&limit=${limit}`);
};

/**
 * Method 2: URLSearchParams (recommended)
 */
const withURLSearchParams = () => {
  const params = new URLSearchParams();
  params.append('userId', 1);
  params.append('limit', 10);
  params.append('sort', 'date');
  fetch(`/api/posts?${params.toString()}`);
};

// ============================================================================
// 8. HEADERS
// ============================================================================

/**
 * Common headers to send
 */
const withHeaders = () => {
  const token = 'your-token-here';
  fetch('/api/users', {
    headers: {
      'Content-Type': 'application/json', // What we're sending
      'Authorization': `Bearer ${token}`, // Auth token
      'Accept': 'application/json', // What we want back
    },
  });
};

/**
 * Reading response headers
 */
const readHeaders = async (url) => {
  const response = await fetch(url);
  console.log('Content-Type:', response.headers.get('content-type'));
  console.log('Date:', response.headers.get('date'));
  console.log('All headers:', response.headers);
};

// ============================================================================
// 9. ERROR HANDLING PATTERNS
// ============================================================================

/**
 * Pattern: Check response.ok
 */
const checkResponseOk = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

/**
 * Pattern: Different error types
 */
const handleDifferentErrors = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Resource not found');
      } else if (response.status === 401) {
        throw new Error('Please login first');
      } else if (response.status === 500) {
        throw new Error('Server error, try again later');
      }
    }
    return response.json();
  } catch (error) {
    if (error instanceof TypeError) {
      console.error('Network error - cannot reach server');
    } else {
      console.error('Error:', error.message);
    }
  }
};

/**
 * Pattern: Retry logic
 */
const retryFetch = async (url, maxRetries = 3) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch (error) {
      if (i === maxRetries - 1) throw error; // Last retry failed
      console.log(`Retry ${i + 1}/${maxRetries}`);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second
    }
  }
};

// ============================================================================
// 10. REACT PATTERNS
// ============================================================================

/**
 * Hook: useEffect for fetching
 */
const UseEffectExample = () => {
  const [data, setData] = React.useState(null);

  React.useEffect(() => {
    fetch('/api/data')
      .then(r => r.json())
      .then(data => setData(data));
  }, []); // Empty array = run once on mount

  return <div>{data && JSON.stringify(data)}</div>;
};

/**
 * Hook: Fetch with dependency
 */
const UseFetchWithDependency = ({ userId }) => {
  const [data, setData] = React.useState(null);

  React.useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then(r => r.json())
      .then(data => setData(data));
  }, [userId]); // Re-fetch when userId changes

  return <div>{data && data.name}</div>;
};

/**
 * Hook: Cleanup on unmount
 */
const UseEffectCleanup = () => {
  const [data, setData] = React.useState(null);

  React.useEffect(() => {
    const controller = new AbortController();

    fetch('/api/data', { signal: controller.signal })
      .then(r => r.json())
      .then(data => setData(data));

    return () => controller.abort(); // Cancel fetch on unmount
  }, []);

  return <div>{data && JSON.stringify(data)}</div>;
};

/**
 * Custom Hook: useFetch
 */
const useFetch = (url) => {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    fetch(url)
      .then(r => r.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, [url]);

  return { data, loading, error };
};

// Usage:
const CustomHookExample = () => {
  const { data, loading, error } = useFetch('/api/users');
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return <div>{JSON.stringify(data)}</div>;
};

// ============================================================================
// 11. FORM DATA & FILE UPLOAD
// ============================================================================

/**
 * POST FormData (for file uploads)
 */
const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('name', 'My Document');

  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData, // Don't set Content-Type header!
  });
  return response.json();
};

/**
 * POST with URL-encoded data
 */
const postUrlEncoded = async (data) => {
  const params = new URLSearchParams();
  Object.entries(data).forEach(([key, value]) => {
    params.append(key, value);
  });

  const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params,
  });
  return response.json();
};

// ============================================================================
// 12. CONCURRENT REQUESTS
// ============================================================================

/**
 * Fetch multiple endpoints
 */
const fetchMultiple = async () => {
  try {
    const [users, posts, comments] = await Promise.all([
      fetch('/api/users').then(r => r.json()),
      fetch('/api/posts').then(r => r.json()),
      fetch('/api/comments').then(r => r.json()),
    ]);
    return { users, posts, comments };
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};

/**
 * Fetch with race (first to complete wins)
 */
const fetchFirstComplete = async () => {
  const result = await Promise.race([
    fetch('/api/endpoint1').then(r => r.json()),
    fetch('/api/endpoint2').then(r => r.json()),
  ]);
  return result;
};

// ============================================================================
// 13. RESPONSE TYPES
// ============================================================================

/**
 * JSON response (most common)
 */
const jsonResponse = async (url) => {
  const response = await fetch(url);
  return response.json(); // Parse as JSON object
};

/**
 * Text response
 */
const textResponse = async (url) => {
  const response = await fetch(url);
  return response.text(); // Get as plain text
};

/**
 * Blob response (files, images)
 */
const blobResponse = async (url) => {
  const response = await fetch(url);
  const blob = await response.blob();
  return URL.createObjectURL(blob); // Create download link
};

/**
 * ArrayBuffer response (binary data)
 */
const arrayBufferResponse = async (url) => {
  const response = await fetch(url);
  return response.arrayBuffer(); // Get as binary data
};

// ============================================================================
// 14. DEBUGGING TIPS
// ============================================================================

/**
 * Log all requests and responses
 */
const debugFetch = async (url, options = {}) => {
  console.log('🚀 Request:', { url, ...options });

  try {
    const response = await fetch(url, options);
    console.log('📦 Response:', {
      status: response.status,
      ok: response.ok,
      headers: Object.fromEntries(response.headers),
    });

    const data = await response.json();
    console.log('📄 Data:', data);
    return data;
  } catch (error) {
    console.error('❌ Error:', error);
    throw error;
  }
};

/**
 * Check browser DevTools
 * 1. Open DevTools (F12)
 * 2. Go to Network tab
 * 3. Reload page
 * 4. Click request to see details
 * 5. See request/response headers and body
 */

// ============================================================================
// 15. API TESTING TOOLS (Free)
// ============================================================================

/**
 * Try these tools to test your API:
 * 
 * 1. Postman - Full-featured API testing
 *    - Download: https://www.postman.com/
 *    - Test requests without writing code
 * 
 * 2. Insomnia - Alternative to Postman
 *    - Download: https://insomnia.rest/
 *    - Clean, simple interface
 * 
 * 3. Thunder Client - VS Code extension
 *    - In VS Code extensions: search "Thunder Client"
 *    - Test API right in VS Code
 * 
 * 4. Browser DevTools Network Tab
 *    - Built-in to all browsers
 *    - F12 → Network tab
 *    - See all requests/responses
 */

// ============================================================================
// 16. COMMONLY USED APIS (For Testing)
// ============================================================================

/**
 * JSONPlaceholder - Fake Online REST API
 * Perfect for learning and testing!
 * 
 * - Users: https://jsonplaceholder.typicode.com/users
 * - Posts: https://jsonplaceholder.typicode.com/posts
 * - Comments: https://jsonplaceholder.typicode.com/comments
 * - Todos: https://jsonplaceholder.typicode.com/todos
 * - Albums: https://jsonplaceholder.typicode.com/albums
 * 
 * Example: Get user 1
 * https://jsonplaceholder.typicode.com/users/1
 * 
 * Example: Get first 5 posts
 * https://jsonplaceholder.typicode.com/posts?_limit=5
 */

// ============================================================================
// QUICK DECISION TREE
// ============================================================================

/**
 * Which HTTP method should I use?
 * 
 * Need to READ data? → GET
 * Need to CREATE data? → POST
 * Need to REPLACE entire record? → PUT
 * Need to UPDATE some fields? → PATCH
 * Need to DELETE data? → DELETE
 * 
 * Having errors?
 * 
 * → Check if response.ok
 * → Use browser DevTools Network tab
 * → Test with Postman first
 * → Check API documentation
 * → Look at error message carefully
 * 
 * React + Fetch?
 * 
 * → Use useEffect hook with empty dependency []
 * → Always set loading and error states
 * → Cancel requests on unmount
 * → Consider creating custom useFetch hook
 */

// ============================================================================
// DO'S AND DON'Ts
// ============================================================================

/**
 * ✅ DO:
 * - Check response.ok before using data
 * - Use try/catch for error handling
 * - Provide loading states to users
 * - Cancel requests on component unmount
 * - Use meaningful variable names
 * - Validate data before using it
 * - Log errors for debugging
 * 
 * ❌ DON'T:
 * - Assume fetch succeeded without checking
 * - Store sensitive data in localStorage
 * - Make fetch requests without error handling
 * - Use async directly in useEffect
 * - Ignore CORS errors
 * - Commit API keys to GitHub
 * - Leave console.log statements in production
 */

export const CheatSheet = {
  title: "Fetch API Quick Reference",
  sections: [
    "Basic Fetch Template",
    "HTTP Methods",
    "Status Codes",
    "Common Patterns",
    "Data Transformation",
    "Query Parameters",
    "Headers",
    "Error Handling",
    "React Patterns",
    "File Upload",
    "Concurrent Requests",
    "Response Types",
    "Debugging",
    "Common APIs for Testing",
  ],
};
