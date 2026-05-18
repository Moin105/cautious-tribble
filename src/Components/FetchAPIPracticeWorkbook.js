/**
 * ============================================================================
 * FETCH API - PRACTICE WORKBOOK & EXERCISES FOR STUDENTS
 * ============================================================================
 * 
 * This workbook contains practice problems, exercises, and projects
 * to help you master API calling and data handling.
 * 
 * Instructions:
 * 1. Read the exercise description
 * 2. Complete the code in the blank sections
 * 3. Test your code by running it
 * 4. Check the solution provided below
 * 
 * ============================================================================
 */

/**
 * ============================================================================
 * EXERCISE 1: BASIC GET REQUEST
 * ============================================================================
 * 
 * Task: Fetch data from an API and log it to console
 * 
 * Requirements:
 * - Fetch user data from: https://jsonplaceholder.typicode.com/users/1
 * - Log the user's name and email
 * - Handle errors
 * 
 * Hints:
 * - Use async/await
 * - Check response.ok
 * - Use response.json() to parse
 */

// YOUR CODE HERE:
const exercise1 = async () => {
  // TODO: Write your code here
  // 1. Create a fetch request
  // 2. Check if response is ok
  // 3. Parse as JSON
  // 4. Log name and email
  // 5. Handle errors
};

// SOLUTION:
const exercise1_solution = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
    if (!response.ok) throw new Error('Failed to fetch');
    const user = await response.json();
    console.log('Name:', user.name);
    console.log('Email:', user.email);
  } catch (error) {
    console.error('Error:', error);
  }
};

/**
 * ============================================================================
 * EXERCISE 2: CREATE DATA WITH POST
 * ============================================================================
 * 
 * Task: Send new post data to the API
 * 
 * Requirements:
 * - POST to: https://jsonplaceholder.typicode.com/posts
 * - Send: { title: "My Post", body: "This is my post", userId: 1 }
 * - Log the response
 * 
 * Hints:
 * - Use method: 'POST'
 * - Set Content-Type header
 * - Use JSON.stringify() for body
 */

// YOUR CODE HERE:
const exercise2 = async () => {
  // TODO: Write your code here
  // 1. Create request options (method, headers, body)
  // 2. Make fetch request
  // 3. Check response.ok
  // 4. Parse JSON
  // 5. Log result
};

// SOLUTION:
const exercise2_solution = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'My Post',
        body: 'This is my post',
        userId: 1,
      }),
    });

    if (!response.ok) throw new Error('Failed to create post');
    const newPost = await response.json();
    console.log('Post created:', newPost);
  } catch (error) {
    console.error('Error:', error);
  }
};

/**
 * ============================================================================
 * EXERCISE 3: FILTER DATA WITH QUERY PARAMETERS
 * ============================================================================
 * 
 * Task: Fetch posts from a specific user with a limit
 * 
 * Requirements:
 * - Fetch from: https://jsonplaceholder.typicode.com/posts
 * - Filter by userId: 2
 * - Limit results to 3
 * - Display post titles
 * 
 * Hints:
 * - Use URLSearchParams for query parameters
 * - URL format: /posts?userId=2&_limit=3
 * - Result will be an array
 */

// YOUR CODE HERE:
const exercise3 = async () => {
  // TODO: Write your code here
  // 1. Create URLSearchParams with userId=2 and _limit=3
  // 2. Make fetch request with query parameters
  // 3. Parse JSON (should be array)
  // 4. Loop through and log each post's title
};

// SOLUTION:
const exercise3_solution = async () => {
  try {
    const params = new URLSearchParams();
    params.append('userId', 2);
    params.append('_limit', 3);

    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?${params.toString()}`
    );

    if (!response.ok) throw new Error('Failed to fetch');
    const posts = await response.json();

    posts.forEach(post => {
      console.log('Post:', post.title);
    });
  } catch (error) {
    console.error('Error:', error);
  }
};

/**
 * ============================================================================
 * EXERCISE 4: ERROR HANDLING WITH DIFFERENT STATUS CODES
 * ============================================================================
 * 
 * Task: Handle different error scenarios
 * 
 * Requirements:
 * - Try fetching a non-existent user (use ID 9999)
 * - Provide specific error messages for different status codes
 * - Show 404 error message, 500 error message, etc.
 * 
 * Hints:
 * - Check response.status
 * - Different messages for different codes
 * - Use if/else or switch statement
 */

// YOUR CODE HERE:
const exercise4 = async () => {
  // TODO: Write your code here
  // 1. Fetch from /users/9999 (doesn't exist)
  // 2. Check if response.ok
  // 3. If not ok, check status:
  //    - 404: log "User not found"
  //    - 401: log "Unauthorized"
  //    - 500: log "Server error"
  // 4. Handle in catch block too
};

// SOLUTION:
const exercise4_solution = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/9999');

    if (!response.ok) {
      switch (response.status) {
        case 404:
          throw new Error('User not found');
        case 401:
          throw new Error('Unauthorized');
        case 500:
          throw new Error('Server error');
        default:
          throw new Error(`HTTP error! status: ${response.status}`);
      }
    }

    const user = await response.json();
    console.log('User:', user);
  } catch (error) {
    console.error('Error:', error.message);
  }
};

/**
 * ============================================================================
 * EXERCISE 5: UPDATE DATA WITH PUT REQUEST
 * ============================================================================
 * 
 * Task: Update an existing post
 * 
 * Requirements:
 * - PUT to: https://jsonplaceholder.typicode.com/posts/1
 * - Update with new title and body
 * - Must include all fields (title, body, userId, id)
 * - Log the updated post
 * 
 * Hints:
 * - PUT replaces entire resource
 * - Must send all fields
 * - Include id in the data
 */

// YOUR CODE HERE:
const exercise5 = async () => {
  // TODO: Write your code here
  // 1. Create updated post object with all fields
  // 2. Make PUT request
  // 3. Set Content-Type header
  // 4. Log result
};

// SOLUTION:
const exercise5_solution = async () => {
  try {
    const updatedPost = {
      id: 1,
      title: 'Updated Title',
      body: 'Updated content here',
      userId: 1,
    };

    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedPost),
    });

    if (!response.ok) throw new Error('Failed to update');
    const result = await response.json();
    console.log('Updated post:', result);
  } catch (error) {
    console.error('Error:', error);
  }
};

/**
 * ============================================================================
 * EXERCISE 6: DELETE DATA WITH DELETE REQUEST
 * ============================================================================
 * 
 * Task: Delete a post from the API
 * 
 * Requirements:
 * - DELETE from: https://jsonplaceholder.typicode.com/posts/1
 * - Log confirmation message
 * - Handle errors
 * 
 * Hints:
 * - DELETE method, no body needed
 * - Response may be empty
 * - Check response.ok for success
 */

// YOUR CODE HERE:
const exercise6 = async () => {
  // TODO: Write your code here
  // 1. Make DELETE request to /posts/1
  // 2. Check response.ok
  // 3. Log "Post deleted successfully"
  // 4. Handle errors
};

// SOLUTION:
const exercise6_solution = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'DELETE',
    });

    if (!response.ok) throw new Error('Failed to delete');
    console.log('Post deleted successfully');
  } catch (error) {
    console.error('Error:', error);
  }
};

/**
 * ============================================================================
 * EXERCISE 7: TRANSFORM DATA
 * ============================================================================
 * 
 * Task: Fetch data and transform it to a different format
 * 
 * Requirements:
 * - Fetch users from: https://jsonplaceholder.typicode.com/users
 * - Transform each user to: { id, fullName, contactEmail }
 * - Note: Users have 'name' and 'email' fields already
 * - Log transformed data
 * 
 * Hints:
 * - Use map() to transform array
 * - Create new object in map callback
 * - Rename properties as needed
 */

// YOUR CODE HERE:
const exercise7 = async () => {
  // TODO: Write your code here
  // 1. Fetch users
  // 2. Map through users and create new objects
  // 3. Transform: name -> fullName, email -> contactEmail
  // 4. Log transformed array
};

// SOLUTION:
const exercise7_solution = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error('Failed to fetch');

    const users = await response.json();

    const transformed = users.map(user => ({
      id: user.id,
      fullName: user.name,
      contactEmail: user.email,
    }));

    console.log('Transformed users:', transformed);
  } catch (error) {
    console.error('Error:', error);
  }
};

/**
 * ============================================================================
 * EXERCISE 8: REACT COMPONENT - FETCH IN useEffect
 * ============================================================================
 * 
 * Task: Create a React component that fetches and displays data
 * 
 * Requirements:
 * - Component displays list of posts
 * - Show loading state while fetching
 * - Show error if fetch fails
 * - Display post titles as a list
 * 
 * Hints:
 * - Use useState for data, loading, error
 * - Use useEffect with empty dependency array
 * - Return loading ? <p>... : posts ? <ul>...
 */

// YOUR CODE HERE:
const exercise8_component = () => {
  // TODO: Create component with:
  // 1. useState for data, loading, error
  // 2. useEffect that fetches /posts?_limit=5
  // 3. Return JSX that shows loading/error/data
};

// SOLUTION:
const exercise8_solution = () => {
  const React = require('react');
  const [posts, setPosts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts?_limit=5'
        );
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
};

/**
 * ============================================================================
 * EXERCISE 9: CUSTOM HOOK - useFetch
 * ============================================================================
 * 
 * Task: Create a reusable custom hook for fetching
 * 
 * Requirements:
 * - Hook takes URL as parameter
 * - Returns { data, loading, error }
 * - Automatically fetches when URL changes
 * - No need to write useEffect in every component
 * 
 * Hints:
 * - Use useState and useEffect inside hook
 * - Dependency array: [url]
 * - Initialize loading as true
 */

// YOUR CODE HERE:
const useCustomFetch = (url) => {
  // TODO: Implement useFetch hook
  // 1. Create state for data, loading, error
  // 2. Create useEffect that fetches when url changes
  // 3. Return { data, loading, error }
};

// SOLUTION:
const useCustomFetch_solution = (url) => {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(url);
        if (!response.ok) throw new Error('Fetch failed');
        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

/**
 * ============================================================================
 * EXERCISE 10: PROJECT - SIMPLE TODO APP
 * ============================================================================
 * 
 * Task: Build a complete todo app using JSONPlaceholder API
 * 
 * Requirements:
 * - Display list of todos from /todos (limit to 10)
 * - Show completed todos with strikethrough
 * - Show loading state
 * - Show error state
 * - Add ability to mark todo as complete/incomplete (visual only)
 * - Add ability to delete todo (visual only)
 * 
 * API Endpoint: https://jsonplaceholder.typicode.com/todos
 * 
 * Hints:
 * - Todos have: id, title, completed, userId
 * - Create separate components for TodoList and TodoItem
 * - Use state for UI changes
 * - Show completed with different styling
 */

// YOUR CODE HERE:
const TodoApp = () => {
  // TODO: Build complete todo app
  // 1. Fetch todos in useEffect
  // 2. Display as list with styling
  // 3. Add complete/delete buttons
  // 4. Show loading and error states
};

// SOLUTION STRUCTURE:
const TodoApp_solution = () => {
  const [todos, setTodos] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos?_limit=10'
        );
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setTodos(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  if (loading) return <p>Loading todos...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {todos.map(todo => (
        <li
          key={todo.id}
          style={{
            textDecoration: todo.completed ? 'line-through' : 'none',
          }}
        >
          {todo.title}
          <button onClick={() => toggleComplete(todo.id)}>
            {todo.completed ? 'Undo' : 'Complete'}
          </button>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

/**
 * ============================================================================
 * BONUS: INTERMEDIATE EXERCISES
 * ============================================================================
 */

/**
 * BONUS 1: Search with Debouncing
 * 
 * Task: Implement search that doesn't request on every keystroke
 * Requirements:
 * - Create input field for search
 * - Debounce requests by 500ms
 * - Fetch matching posts
 * - Display results
 */

const SearchWithDebounce = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [results, setResults] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchTerm.trim()) {
        setLoading(true);
        try {
          // Note: JSONPlaceholder doesn't have real search, this is example
          const response = await fetch(
            `https://jsonplaceholder.typicode.com/posts?_limit=5`
          );
          const data = await response.json();
          setResults(
            data.filter(post =>
              post.title.toLowerCase().includes(searchTerm.toLowerCase())
            )
          );
        } finally {
          setLoading(false);
        }
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        placeholder="Search posts..."
      />
      {loading && <p>Searching...</p>}
      <ul>
        {results.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
};

/**
 * ============================================================================
 * PROGRESS TRACKER
 * ============================================================================
 * 
 * Track your progress through the exercises:
 * 
 * Exercise 1: Basic GET Request              [ ] Complete
 * Exercise 2: Create Data with POST          [ ] Complete
 * Exercise 3: Filter with Query Params       [ ] Complete
 * Exercise 4: Error Handling                 [ ] Complete
 * Exercise 5: Update with PUT                [ ] Complete
 * Exercise 6: Delete with DELETE             [ ] Complete
 * Exercise 7: Transform Data                 [ ] Complete
 * Exercise 8: React Component                [ ] Complete
 * Exercise 9: Custom Hook                    [ ] Complete
 * Exercise 10: Todo App Project              [ ] Complete
 * Bonus 1: Search with Debounce              [ ] Complete
 * 
 * ============================================================================
 */

/**
 * ============================================================================
 * HOW TO USE THIS WORKBOOK
 * ============================================================================
 * 
 * 1. Read the exercise description carefully
 * 2. Look at hints provided
 * 3. Write your own solution
 * 4. Test your code:
 *    - Copy to browser console
 *    - Or create a file and run
 *    - Watch for errors
 * 5. Compare with solution provided
 * 6. Note differences and learn from them
 * 7. Move to next exercise
 * 
 * Difficulty Progression:
 * ├─ Exercises 1-3: Basic Operations (Easy)
 * ├─ Exercises 4-6: Intermediate Concepts (Medium)
 * ├─ Exercises 7-9: Advanced Patterns (Medium-Hard)
 * └─ Exercise 10: Full Application (Hard)
 * 
 * ============================================================================
 */

export const Workbook = {
  title: 'Fetch API Practice Workbook',
  totalExercises: 11,
  difficulty: 'Beginner to Intermediate',
  estimatedTime: '3-4 hours',
  topics: [
    'GET Requests',
    'POST Requests',
    'Query Parameters',
    'Error Handling',
    'PUT/DELETE',
    'Data Transformation',
    'React Components',
    'Custom Hooks',
    'Full Application Project',
  ],
};
