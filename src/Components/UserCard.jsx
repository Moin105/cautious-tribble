import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserData, selectUserData, selectUserLoading, selectUserError, clearUserData } from '../redux/slices/userSlice';
import './UserCard.css';

function UserCard() {
  const [userId, setUserId] = useState(1);
  const [inputValue, setInputValue] = useState('1');
  const [debugMode, setDebugMode] = useState(true);
  
  const dispatch = useDispatch();
  const userData = useSelector(selectUserData);
  const loading = useSelector(selectUserLoading);
  const error = useSelector(selectUserError);

  // Debug: Log state changes
  useEffect(() => {
    if (debugMode) {
      console.log('🔴 UserCard State Updated:');
      console.log('  - userData:', userData);
      console.log('  - loading:', loading);
      console.log('  - error:', error);
      console.log('  - userId:', userId);
    }
  }, [userData, loading, error, userId, debugMode]);

  // Fetch user when userId changes
  useEffect(() => {
    if (debugMode) {
      console.log(`📤 Dispatching fetchUserData(${userId})...`);
    }
    dispatch(fetchUserData(userId));
  }, [userId, dispatch, debugMode]);

  const handleFetch = () => {
    const id = parseInt(inputValue);
    if (id >= 1 && id <= 10) {
      console.log(`👉 User clicked Fetch button with ID: ${id}`);
      setUserId(id);
    } else {
      alert('Please enter a number between 1 and 10');
    }
  };

  const handleClear = () => {
    console.log('🗑️ Clearing user data...');
    dispatch(clearUserData());
    setInputValue('1');
    setUserId(1);
  };

  return (
    <div className="user-card-container">
      <div className="header-with-debug">
        <h2>🔍 User Fetcher (Using userSlice)</h2>
        <button 
          className="debug-toggle"
          onClick={() => setDebugMode(!debugMode)}
          title="Toggle console debugging"
        >
          {debugMode ? '🐛 Debug ON' : '🐛 Debug OFF'}
        </button>
      </div>
      
      <div className="input-group">
        <input
          type="number"
          min="1"
          max="10"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter user ID (1-10)"
          className="user-input"
        />
        <button onClick={handleFetch} className="fetch-btn">
          Fetch User
        </button>
        <button onClick={handleClear} className="clear-btn">
          Clear
        </button>
      </div>

      <div className="user-card-content">
        {loading && (
          <div className="user-card loading">
            <div className="spinner"></div>
            <p>⏳ Loading user data...</p>
            <small>Check console (F12) for debug logs</small>
          </div>
        )}

        {error && (
          <div className="user-card error">
            <p>❌ Error: {error}</p>
            <small>Check console for details</small>
          </div>
        )}

        {userData && !loading && (
          <div className="user-card success">
            <div className="user-avatar">👤</div>
            <h3>{userData.name}</h3>
            <div className="user-info">
              <p><strong>Username:</strong> @{userData.username}</p>
              <p><strong>Email:</strong> <a href={`mailto:${userData.email}`}>{userData.email}</a></p>
              <p><strong>Phone:</strong> <a href={`tel:${userData.phone}`}>{userData.phone}</a></p>
              <p><strong>Website:</strong> <a href={`https://${userData.website}`} target="_blank" rel="noopener noreferrer">{userData.website}</a></p>
            </div>
            <div className="company-info">
              <h4>🏢 Company: {userData.company?.name}</h4>
              <p>{userData.company?.catchPhrase}</p>
            </div>
            <p className="success-message">✅ User loaded successfully!</p>
          </div>
        )}

        {!userData && !loading && !error && (
          <div className="user-card placeholder">
            <p>📝 Enter a user ID (1-10) and click "Fetch User" to see data</p>
            <small>(Default: ID 1 loads on page load)</small>
          </div>
        )}
      </div>

      <div className="redux-info">
        <strong>🔴 Redux State (userSlice):</strong>
        <div className="state-box">
          <div className="state-item">
            <span className="state-key">data:</span>
            <span className="state-value">{userData ? `${userData.name} (ID: ${userData.id})` : 'null'}</span>
          </div>
          <div className="state-item">
            <span className="state-key">loading:</span>
            <span className={`state-value ${loading ? 'true' : 'false'}`}>{String(loading)}</span>
          </div>
          <div className="state-item">
            <span className="state-key">error:</span>
            <span className={`state-value ${error ? 'true' : 'false'}`}>{error || 'null'}</span>
          </div>
        </div>
        <small className="debug-note">
          💡 Open Browser Console (F12) to see detailed debug logs of Redux state changes
        </small>
      </div>
    </div>
  );
}

export default UserCard;
