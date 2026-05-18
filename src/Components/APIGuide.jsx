/**
 * ============================================================================
 * COMPREHENSIVE API CALLING & DATA HANDLING GUIDE USING FETCH METHOD
 * ============================================================================
 * 
 * This guide covers:
 * 1. Basic fetch syntax and usage
 * 2. Different HTTP methods (GET, POST, PUT, DELETE)
 * 3. Error handling and status checking
 * 4. Data parsing and transformation
 * 5. Async/await patterns
 * 6. Real-world examples and best practices
 * 
 * Author: Educational Guide for Students
 * ============================================================================
 */

import React, { useState, useEffect } from 'react';

/**
 * ============================================================================
 * SECTION 1: BASIC FETCH CONCEPTS
 * ============================================================================
 */

/**
 * WHAT IS FETCH?
 * - Fetch is a modern JavaScript API for making HTTP requests
 * - It returns a Promise that resolves with the Response object
 * - It's the modern replacement for XMLHttpRequest
 * - Works in browsers and Node.js environments
 */

/**
 * BASIC FETCH SYNTAX:
 * 
 * fetch(URL, OPTIONS)
 *   .then(response => response.json())  // Parse response as JSON
 *   .then(data => console.log(data))     // Use the data
 *   .catch(error => console.error(error)); // Handle errors
 */

// ============================================================================
// EXAMPLE 1: Simple GET Request (Fetching data)
// ============================================================================

const Example1_SimpleGET = () => {
  const [data, setData] = useState(null);  // fetched data will be stored here
  const [loading, setLoading] = useState(false); // loading state to show spinner or message
  const [error, setError] = useState(null); // error state to capture any errors during fetch

  // Function to fetch data using GET method
  const fetchUserData = () => {
    setLoading(true);
    setError(null);
   
  
    // Server Response = 200 , 201 , 204 (No Content) - Successful responses
    // Server Response = 400 (Bad Request) - Client error, invalid request
    // Server Response = 401 (Unauthorized) - Authentication required
    // Server Response = 403 (Forbidden) - Access denied
    // Server Response = 404 (Not Found) - Resource not found
    // Server Response = 500 (Internal Server Error) - Server error

// [
//     {
//         "id": 1,
//         "name": "Leanne Graham",
//         "username": "Bret",
//         "email": "Sincere@april.biz"
//     }
// ]


    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then(response => {
        // Check if response is successful (status 200-299)
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        // Parse the response body as JSON
        return response.json();
      })
      .then(data => {
        // Successfully received data
        console.log('User data received:', data);
        setData(data);
        setLoading(false);
      })
      .catch(error => {
        // Handle any errors from fetch or parsing
        console.error('Error fetching data:', error.message);
        setError(error.message);
        setLoading(false);
      });
  };

  return (
    <div>
      <h2>Example 1: Simple GET Request</h2>
      <button onClick={fetchUserData}>Fetch User Data</button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {data && (
        <div>
          <p><strong>Name:</strong> {data.name}</p>
          <p><strong>Email:</strong> {data.email}</p>
          <p><strong>Phone:</strong> {data.phone}</p>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// EXAMPLE 2: GET Request with Async/Await (Modern Approach)
// ============================================================================

const Example2_AsyncAwaitGET = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Async/Await is cleaner and more readable than .then() chains
   * - async function always returns a Promise
   * - await pauses execution until Promise resolves
   * - Try/catch handles errors gracefully
   */
  const fetchPostsAsync = async () => {
    setLoading(true);
    setError(null);

    try {
      // Make fetch request
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');

      // Check if response status is OK (200-299)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Parse response as JSON
      const data = await response.json();

      // Update state with fetched data
      setData(data);
      console.log('Posts fetched successfully:', data);
    } catch (error) {
      // Handle errors - network errors, parsing errors, or thrown errors
      console.error('Error:', error);
      setError(error.message);
    } finally {
      // Always execute - cleanup loading state
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Example 2: GET Request with Async/Await</h2>
      <button onClick={fetchPostsAsync}>Fetch Posts</button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {data && (
        <ul>
          {data.map(post => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

// ============================================================================
// EXAMPLE 3: POST Request (Sending data to server)
// ============================================================================

const Example3_POSTRequest = () => {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * POST Request Configuration:
   * - method: 'POST' - specifies HTTP method
   * - headers: tells server about data format
   * - body: the actual data being sent (must be JSON string)
   */
  const createNewPost = async () => {
    setLoading(true);
    setError(null);

    try {
      // Create the data object to send
      const newPost = {
        title: 'My New Post',
        body: 'This is the content of my post',
        userId: 1,
      };

      // Make POST request with options
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST', // Specify POST method
        headers: {
          // Tell server we're sending JSON data
          'Content-Type': 'application/json',
        },
        // Convert JavaScript object to JSON string
        body: JSON.stringify(newPost),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Parse the response
      const data = await response.json();
      setResponse(data);
      console.log('Post created:', data);
    } catch (error) {
      console.error('Error creating post:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Example 3: POST Request</h2>
      <button onClick={createNewPost}>Create New Post</button>
      {loading && <p>Sending data...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
};

// ============================================================================
// EXAMPLE 4: PUT Request (Updating data on server)
// ============================================================================

const Example4_PUTRequest = () => {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * PUT Request is used to UPDATE existing resource
   * - Similar to POST but updates specific resource by ID
   * - Include ID in URL path
   * - Send updated data in body
   */
  const updatePost = async () => {
    setLoading(true);
    setError(null);

    try {
      const postId = 1; // ID of post to update
      const updatedPost = {
        id: postId,
        title: 'Updated Post Title',
        body: 'This is the updated content',
        userId: 1,
      };

      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}`,
        {
          method: 'PUT', // Use PUT method for updates
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedPost),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setResponse(data);
      console.log('Post updated:', data);
    } catch (error) {
      console.error('Error updating post:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Example 4: PUT Request (Update)</h2>
      <button onClick={updatePost}>Update Post</button>
      {loading && <p>Updating...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
};

// ============================================================================
// EXAMPLE 5: DELETE Request (Removing data from server)
// ============================================================================

const Example5_DELETERequest = () => {
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * DELETE Request removes a resource from server
   * - Include ID in URL path
   * - Usually no body needed
   * - Response may be empty or contain confirmation
   */
  const deletePost = async () => {
    setLoading(true);
    setError(null);

    try {
      const postId = 1; // ID of post to delete

      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}`,
        {
          method: 'DELETE', // Use DELETE method
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setMessage(`Post ${postId} deleted successfully!`);
      console.log('Post deleted');
    } catch (error) {
      console.error('Error deleting post:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Example 5: DELETE Request</h2>
      <button onClick={deletePost}>Delete Post</button>
      {loading && <p>Deleting...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {message && <p style={{ color: 'green' }}>{message}</p>}
    </div>
  );
};

// ============================================================================
// EXAMPLE 6: PATCH Request (Partial Updates)
// ============================================================================

const Example6_PATCHRequest = () => {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * PATCH Request updates only specified fields
   * - Unlike PUT (replaces entire resource), PATCH updates partially
   * - Only send fields you want to change
   * - Useful for large objects with many fields
   */
  const partialUpdatePost = async () => {
    setLoading(true);
    setError(null);

    try {
      const postId = 1;
      // Only update the title, keep other fields unchanged
      const partialUpdate = {
        title: 'Partially Updated Title',
      };

      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}`,
        {
          method: 'PATCH', // Use PATCH for partial updates
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(partialUpdate),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setResponse(data);
      console.log('Post partially updated:', data);
    } catch (error) {
      console.error('Error:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Example 6: PATCH Request (Partial Update)</h2>
      <button onClick={partialUpdatePost}>Partially Update Post</button>
      {loading && <p>Updating...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
};

// ============================================================================
// EXAMPLE 7: ADVANCED - Fetch with Headers and Authentication
// ============================================================================

const Example7_AuthenticationHeaders = () => {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Headers are metadata about the request
   * Common headers:
   * - Content-Type: format of data being sent
   * - Authorization: authentication token/credentials
   * - Accept: expected response format
   * - User-Agent: identifies the client
   */
  const fetchWithAuth = async () => {
    setLoading(true);
    setError(null);

    try {
      const token = 'your-api-token-here'; // Typically from login

      const response = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // Authentication token
          'Accept': 'application/json',
          'Custom-Header': 'custom-value', // Custom headers as needed
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setResponse(data.slice(0, 2)); // Show first 2 users
    } catch (error) {
      console.error('Error:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Example 7: Fetch with Headers & Authentication</h2>
      <button onClick={fetchWithAuth}>Fetch with Auth Headers</button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
};

// ============================================================================
// EXAMPLE 8: ADVANCED - Handling Different Response Types
// ============================================================================

const Example8_ResponseTypes = () => {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Response object provides different methods to parse data:
   * - .json() - Parse as JSON object
   * - .text() - Get as plain text
   * - .blob() - Get as binary data (images, files)
   * - .arrayBuffer() - Get as ArrayBuffer
   * - .formData() - Parse as FormData
   */
  const fetchDifferentTypes = async () => {
    setLoading(true);
    setError(null);

    try {
      // Example 1: JSON response
      const jsonResponse = await fetch(
        'https://jsonplaceholder.typicode.com/posts/1'
      );
      if (!jsonResponse.ok) throw new Error('JSON fetch failed');
      const jsonData = await jsonResponse.json();
      console.log('JSON Data:', jsonData);

      // Example 2: Text response
      const textResponse = await fetch(
        'https://jsonplaceholder.typicode.com/posts/1'
      );
      if (!textResponse.ok) throw new Error('Text fetch failed');
      const textData = await textResponse.text();
      console.log('Text Data:', textData.substring(0, 100)); // First 100 chars

      setResponse({
        json: jsonData,
        text: textData.substring(0, 100) + '...',
      });
    } catch (error) {
      console.error('Error:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Example 8: Different Response Types</h2>
      <button onClick={fetchDifferentTypes}>Fetch Different Types</button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
};

// ============================================================================
// EXAMPLE 9: ADVANCED - Query Parameters and Filtering
// ============================================================================

const Example9_QueryParameters = () => {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Query parameters are used to filter, sort, or paginate data
   * Syntax: URL?parameter1=value1&parameter2=value2
   * 
   * Common parameters:
   * - _limit: limit results
   * - _sort: sort by field
   * - _order: asc (ascending) or desc (descending)
   * - search: search query
   */
  const fetchWithQueryParams = async () => {
    setLoading(true);
    setError(null);

    try {
      // Build URL with query parameters
      const baseURL = 'https://jsonplaceholder.typicode.com/posts';
      const params = new URLSearchParams();
      params.append('userId', '1'); // Filter by userId
      params.append('_limit', '3'); // Limit to 3 results
      params.append('_sort', 'id'); // Sort by id
      params.append('_order', 'asc'); // Ascending order

      const fullURL = `${baseURL}?${params.toString()}`;
      console.log('Fetching from:', fullURL);

      const response = await fetch(fullURL);
      if (!response.ok) throw new Error('Fetch failed');

      const data = await response.json();
      setResponse(data);
    } catch (error) {
      console.error('Error:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Example 9: Query Parameters</h2>
      <button onClick={fetchWithQueryParams}>Fetch with Query Params</button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {response && (
        <ul>
          {response.map(post => (
            <li key={post.id}>
              Post {post.id}: {post.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// ============================================================================
// EXAMPLE 10: ERROR HANDLING - Different Error Types
// ============================================================================

const Example10_ErrorHandling = () => {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Common errors when using fetch:
   * 
   * 1. Network Error - No internet connection, server unreachable
   * 2. HTTP Error - Server responds but with error status (4xx, 5xx)
   * 3. Parsing Error - Response is not valid JSON
   * 4. Timeout - Request takes too long
   * 5. CORS Error - Cross-Origin Resource Sharing restriction
   */
  const fetchWithErrorHandling = async () => {
    setLoading(true);
    setError(null);

    try {
      // Using AbortController for timeout handling
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
          signal: controller.signal, // Pass abort signal
        }
      );

      clearTimeout(timeoutId); // Clear timeout if request completed

      // Check HTTP status
      if (!response.ok) {
        // Handle different HTTP error codes
        if (response.status === 404) {
          throw new Error('Resource not found (404)');
        } else if (response.status === 403) {
          throw new Error('Access forbidden (403)');
        } else if (response.status === 500) {
          throw new Error('Server error (500)');
        } else {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
      }

      // Check if response has content
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Response is not JSON');
      }

      const data = await response.json();
      setResponse(data);
    } catch (error) {
      // Different error handling based on error type
      if (error.name === 'AbortError') {
        setError('Request timeout - took too long');
      } else if (error instanceof TypeError) {
        // TypeError usually indicates network error
        setError('Network error - cannot reach server');
      } else {
        setError(`Error: ${error.message}`);
      }
      console.error('Full error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Example 10: Error Handling</h2>
      <button onClick={fetchWithErrorHandling}>Test Error Handling</button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
};

// ============================================================================
// EXAMPLE 11: REAL-WORLD - Fetching with useEffect Hook
// ============================================================================

const Example11_UseEffectPattern = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * useEffect hook is perfect for fetching data when component mounts
   * 
   * Key points:
   * - Empty dependency array [] means effect runs once on mount
   * - Can't use async directly on useEffect, so wrap in function
   * - Cleanup function prevents memory leaks
   */
  useEffect(() => {
    // Create async function inside useEffect
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts?_limit=5'
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('Error:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    // Call the async function
    fetchData();

    // Cleanup function (optional)
    return () => {
      console.log('Component unmounted, cleanup here if needed');
    };
  }, []); // Empty dependency array - runs once on mount

  return (
    <div>
      <h2>Example 11: useEffect Pattern</h2>
      {loading && <p>Loading posts...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {posts.length > 0 && (
        <ul>
          {posts.map(post => (
            <li key={post.id}>
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// ============================================================================
// EXAMPLE 12: ADVANCED - Creating a Custom Hook for Fetching
// ============================================================================

/**
 * Custom Hook: useFetch
 * This hook encapsulates fetch logic for reusability
 * 
 * Benefits:
 * - DRY (Don't Repeat Yourself) - avoid repeating fetch code
 * - Reusable across multiple components
 * - Cleaner component code
 * - Centralized error handling
 */
const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url, {
          headers: {
            'Content-Type': 'application/json',
            ...options.headers,
          },
          ...options,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error.message);
        console.error('Fetch error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]); // Re-fetch if URL changes

  return { data, loading, error };
};

// Using the custom hook
const Example12_CustomHook = () => {
  const { data: user, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/users/1'
  );

  return (
    <div>
      <h2>Example 12: Custom useFetch Hook</h2>
      {loading && <p>Loading user...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {user && (
        <div>
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// QUICK REFERENCE: HTTP Methods Summary
// ============================================================================

/**
 * GET    - Retrieve data from server (Read)
 *          URL: /api/users/1
 *          No body needed
 *
 * POST   - Create new resource (Create)
 *          URL: /api/users
 *          Send data in body: { name: "John", email: "john@example.com" }
 *
 * PUT    - Replace entire resource (Update/Replace)
 *          URL: /api/users/1
 *          Send all fields: { id: 1, name: "Jane", email: "jane@example.com" }
 *
 * PATCH  - Update specific fields (Partial Update)
 *          URL: /api/users/1
 *          Send only changed fields: { name: "Jane" }
 *
 * DELETE - Remove resource (Delete)
 *          URL: /api/users/1
 *          No body needed
 */

// ============================================================================
// QUICK REFERENCE: Response Properties
// ============================================================================

/**
 * response.status      - HTTP status code (200, 404, 500, etc.)
 * response.ok          - Boolean (true if status 200-299)
 * response.statusText  - Status message ("OK", "Not Found", etc.)
 * response.headers     - Headers object
 * response.url         - Final URL after redirects
 * response.redirected  - Boolean if redirected
 *
 * Parsing methods:
 * response.json()      - Parse as JSON
 * response.text()      - Parse as text
 * response.blob()      - Parse as binary
 * response.arrayBuffer() - Parse as ArrayBuffer
 * response.formData()  - Parse as FormData
 */

// ============================================================================
// MAIN COMPONENT: Display All Examples
// ============================================================================

const APIGuide = () => {
  const [activeExample, setActiveExample] = useState(1);

  const examples = [
    { id: 1, name: 'Simple GET Request', component: Example1_SimpleGET },
    {
      id: 2,
      name: 'GET with Async/Await',
      component: Example2_AsyncAwaitGET,
    },
    { id: 3, name: 'POST Request', component: Example3_POSTRequest },
    { id: 4, name: 'PUT Request', component: Example4_PUTRequest },
    { id: 5, name: 'DELETE Request', component: Example5_DELETERequest },
    { id: 6, name: 'PATCH Request', component: Example6_PATCHRequest },
    {
      id: 7,
      name: 'Authentication Headers',
      component: Example7_AuthenticationHeaders,
    },
    { id: 8, name: 'Response Types', component: Example8_ResponseTypes },
    {
      id: 9,
      name: 'Query Parameters',
      component: Example9_QueryParameters,
    },
    { id: 10, name: 'Error Handling', component: Example10_ErrorHandling },
    {
      id: 11,
      name: 'useEffect Pattern',
      component: Example11_UseEffectPattern,
    },
    { id: 12, name: 'Custom Hook', component: Example12_CustomHook },
  ];

  const ActiveExample = examples.find(
    ex => ex.id === activeExample
  )?.component;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>🚀 Complete API Calling & Data Handling Guide</h1>
      <p style={{ fontSize: '14px', color: '#666' }}>
        Learn fetch API with practical examples and detailed comments
      </p>

      <div style={{ marginBottom: '20px' }}>
        <h3>Select Example:</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {examples.map(example => (
            <button
              key={example.id}
              onClick={() => setActiveExample(example.id)}
              style={{
                padding: '10px 15px',
                backgroundColor:
                  activeExample === example.id ? '#007bff' : '#e9ecef',
                color:
                  activeExample === example.id ? 'white' : 'black',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight:
                  activeExample === example.id ? 'bold' : 'normal',
              }}
            >
              {example.name}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '20px',
          backgroundColor: '#f9f9f9',
        }}
      >
        {ActiveExample && <ActiveExample />}
      </div>

      <div
        style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#e7f3ff',
          borderRadius: '8px',
          borderLeft: '4px solid #2196F3',
        }}
      >
        <h3>📚 Key Concepts Summary:</h3>
        <ul>
          <li>
            <strong>Fetch API</strong> - Modern way to make HTTP requests in
            JavaScript
          </li>
          <li>
            <strong>Async/Await</strong> - Cleaner syntax than .then() chains
            for handling Promises
          </li>
          <li>
            <strong>HTTP Methods</strong> - GET (read), POST (create), PUT
            (replace), PATCH (update), DELETE (remove)
          </li>
          <li>
            <strong>Error Handling</strong> - Always check response.ok and use
            try/catch
          </li>
          <li>
            <strong>Headers</strong> - Metadata about request (Content-Type,
            Authorization, etc.)
          </li>
          <li>
            <strong>Response Parsing</strong> - Use .json(), .text(), .blob()
            to parse responses
          </li>
          <li>
            <strong>Query Parameters</strong> - Add filters, sorting, pagination
            to URLs
          </li>
          <li>
            <strong>Custom Hooks</strong> - Create reusable fetch logic in React
          </li>
        </ul>
      </div>
    </div>
  );
};

export default APIGuide;
