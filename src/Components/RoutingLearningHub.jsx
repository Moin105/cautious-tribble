import React, { useState } from 'react';
import ReactRoutingGuide from './ReactRoutingGuide';
import RoutingExamplesDemo from './RoutingExamplesDemo';
import RoutingCheatSheet from './RoutingCheatSheet';

/**
 * ============================================================================
 * REACT ROUTING COMPLETE LEARNING HUB
 * ============================================================================
 * 
 * This is the main index component that brings together all routing learning materials.
 * Switch between Theory, Interactive Examples, and Quick Reference.
 */

function RoutingLearningHub() {
  const [activeTab, setActiveTab] = useState('theory');

  const tabStyles = {
    container: {
      display: 'flex',
      borderBottom: '2px solid #ddd',
      backgroundColor: '#f5f5f5',
      padding: '0 20px'
    },
    tab: (isActive) => ({
      padding: '15px 20px',
      cursor: 'pointer',
      borderBottom: isActive ? '3px solid #2196F3' : 'none',
      backgroundColor: isActive ? 'white' : 'transparent',
      color: isActive ? '#2196F3' : '#666',
      fontWeight: isActive ? 'bold' : 'normal',
      fontSize: '16px',
      transition: 'all 0.3s ease',
      border: 'none',
      outline: 'none'
    }),
    content: {
      padding: '20px',
      backgroundColor: 'white'
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#2196F3', color: 'white', padding: '30px 20px', marginBottom: '20px' }}>
        <h1 style={{ margin: '0 0 10px 0', fontSize: '32px' }}>🚀 React Routing Complete Learning Hub</h1>
        <p style={{ margin: 0, fontSize: '16px', opacity: 0.9 }}>Master React Router v6 with comprehensive guides, interactive examples, and quick reference</p>
      </div>

      {/* Tab Navigation */}
      <div style={tabStyles.container}>
        <button
          style={tabStyles.tab(activeTab === 'theory')}
          onClick={() => setActiveTab('theory')}
        >
          📚 Complete Theory Guide
        </button>
        <button
          style={tabStyles.tab(activeTab === 'examples')}
          onClick={() => setActiveTab('examples')}
        >
          🎯 Interactive Examples
        </button>
        <button
          style={tabStyles.tab(activeTab === 'cheatsheet')}
          onClick={() => setActiveTab('cheatsheet')}
        >
          ⚡ Quick Reference
        </button>
      </div>

      {/* Tab Content */}
      <div style={tabStyles.content}>
        {activeTab === 'theory' && (
          <div>
            <ReactRoutingGuide />
          </div>
        )}

        {activeTab === 'examples' && (
          <div>
            <RoutingExamplesDemo />
          </div>
        )}

        {activeTab === 'cheatsheet' && (
          <div>
            <RoutingCheatSheet />
          </div>
        )}
      </div>

      {/* Learning Path */}
      <div style={{ backgroundColor: '#f0f4c3', padding: '20px', margin: '40px 20px', borderRadius: '5px', border: '2px solid #cddc39' }}>
        <h2>📖 Recommended Learning Path</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
          <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '5px', border: '1px solid #ddd' }}>
            <h3>Step 1: Theory (15 mins)</h3>
            <p>Start with the <strong>Complete Theory Guide</strong> to understand:</p>
            <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
              <li>Routing basics & concepts</li>
              <li>Setup & installation</li>
              <li>Core components</li>
              <li>All routing hooks</li>
              <li>Advanced patterns</li>
            </ul>
            <button onClick={() => setActiveTab('theory')} style={{ backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '3px', cursor: 'pointer' }}>
              Go to Theory
            </button>
          </div>

          <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '5px', border: '1px solid #ddd' }}>
            <h3>Step 2: Examples (10 mins)</h3>
            <p>Try the <strong>Interactive Examples</strong> to see:</p>
            <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
              <li>Working routing implementation</li>
              <li>Dynamic routes & params</li>
              <li>Search functionality</li>
              <li>Protected routes</li>
              <li>Real-world patterns</li>
            </ul>
            <button onClick={() => setActiveTab('examples')} style={{ backgroundColor: '#2196F3', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '3px', cursor: 'pointer' }}>
              Go to Examples
            </button>
          </div>

          <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '5px', border: '1px solid #ddd' }}>
            <h3>Step 3: Reference (On-Demand)</h3>
            <p>Use the <strong>Quick Reference</strong> whenever you need:</p>
            <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
              <li>Copy-paste code snippets</li>
              <li>Quick syntax reference</li>
              <li>Common patterns</li>
              <li>Best practices checklist</li>
              <li>Hooks comparison</li>
            </ul>
            <button onClick={() => setActiveTab('cheatsheet')} style={{ backgroundColor: '#FF9800', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '3px', cursor: 'pointer' }}>
              Go to Reference
            </button>
          </div>
        </div>
      </div>

      {/* Key Concepts Overview */}
      <div style={{ padding: '20px', margin: '20px 20px', backgroundColor: '#e3f2fd', borderRadius: '5px' }}>
        <h2>🎯 Key Concepts You'll Learn</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
          <div>
            <h3>🔌 Essential Components</h3>
            <ul>
              <li><code>&lt;BrowserRouter&gt;</code> - App wrapper</li>
              <li><code>&lt;Routes&gt;</code> - Route container</li>
              <li><code>&lt;Route&gt;</code> - Individual route</li>
              <li><code>&lt;Link&gt;</code> - Navigation link</li>
              <li><code>&lt;NavLink&gt;</code> - Active navigation link</li>
              <li><code>&lt;Outlet&gt;</code> - Nested route renderer</li>
            </ul>
          </div>

          <div>
            <h3>🪝 Essential Hooks</h3>
            <ul>
              <li><code>useNavigate()</code> - Programmatic navigation</li>
              <li><code>useParams()</code> - Extract URL parameters</li>
              <li><code>useLocation()</code> - Current location info</li>
              <li><code>useSearchParams()</code> - Query parameters</li>
              <li><code>useMatch()</code> - Route pattern matching</li>
              <li><code>useOutlet()</code> - Render nested routes</li>
            </ul>
          </div>

          <div>
            <h3>🎨 Advanced Patterns</h3>
            <ul>
              <li>Nested routes & layouts</li>
              <li>Protected/guarded routes</li>
              <li>Route-based code splitting</li>
              <li>Error boundaries with routes</li>
              <li>State passing between routes</li>
              <li>Query parameter management</li>
            </ul>
          </div>

          <div>
            <h3>💡 Real-World Uses</h3>
            <ul>
              <li>Multi-page applications</li>
              <li>Authentication flows</li>
              <li>Admin dashboards</li>
              <li>Product catalogs</li>
              <li>Blog platforms</li>
              <li>E-commerce sites</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Quick Facts */}
      <div style={{ padding: '20px', margin: '20px', backgroundColor: '#fff3e0', borderRadius: '5px', border: '1px solid #FF9800' }}>
        <h2>⚡ Quick Facts</h2>
        <ul style={{ columnCount: 2, columnGap: '30px' }}>
          <li><strong>React Router v6:</strong> Latest major version with improved API</li>
          <li><strong>npm install:</strong> <code>npm install react-router-dom</code></li>
          <li><strong>Zero page reloads:</strong> All navigation is client-side</li>
          <li><strong>URL parameters:</strong> Defined with colon prefix (:id, :username)</li>
          <li><strong>Query strings:</strong> Managed with useSearchParams hook</li>
          <li><strong>Active state:</strong> NavLink automatically detects current route</li>
          <li><strong>Navigation methods:</strong> Link, NavLink, useNavigate, Navigate</li>
          <li><strong>Code splitting:</strong> Lazy load components with React.lazy()</li>
          <li><strong>Protected routes:</strong> Check auth before rendering component</li>
          <li><strong>Nested routes:</strong> Use Outlet component for rendering children</li>
        </ul>
      </div>

      {/* Practice Exercises */}
      <div style={{ padding: '20px', margin: '20px', backgroundColor: '#e8f5e9', borderRadius: '5px', border: '1px solid #4CAF50' }}>
        <h2>✏️ Practice Exercises</h2>
        <ol style={{ lineHeight: '2' }}>
          <li><strong>Create a todo list app</strong> with routes for All, Active, and Completed todos</li>
          <li><strong>Build a product catalog</strong> with list and detail views using dynamic params</li>
          <li><strong>Implement a search feature</strong> with query parameters and pagination</li>
          <li><strong>Add authentication</strong> with login route and protected dashboard</li>
          <li><strong>Create nested routes</strong> for a settings page with sub-sections</li>
          <li><strong>Add lazy loading</strong> to heavy routes to reduce initial bundle size</li>
          <li><strong>Implement breadcrumbs</strong> using useLocation to show current path</li>
          <li><strong>Create a multi-step form</strong> that uses routes for each step</li>
        </ol>
      </div>

      {/* Resources */}
      <div style={{ padding: '20px', margin: '20px', backgroundColor: '#eceff1', borderRadius: '5px' }}>
        <h2>📚 External Resources</h2>
        <ul>
          <li>
            <strong>Official React Router Docs:</strong> <a href="https://reactrouter.com" target="_blank" rel="noopener noreferrer">reactrouter.com</a>
          </li>
          <li>
            <strong>React Official Docs:</strong> <a href="https://react.dev" target="_blank" rel="noopener noreferrer">react.dev</a>
          </li>
          <li>
            <strong>MDN Web Docs (Routing Concepts):</strong> <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">developer.mozilla.org</a>
          </li>
        </ul>
      </div>

      {/* Footer */}
      <div style={{ backgroundColor: '#333', color: 'white', padding: '20px', textAlign: 'center', marginTop: '40px' }}>
        <p>🚀 Complete React Routing Learning Hub | React Router v6 | Learn • Practice • Master</p>
        <p style={{ fontSize: '12px', opacity: 0.7 }}>Master modern React routing and become a routing expert!</p>
      </div>
    </div>
  );
}

export default RoutingLearningHub;
