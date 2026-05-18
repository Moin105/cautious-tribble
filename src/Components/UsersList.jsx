import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllUsers, selectAllUsers, selectUsersLoading, selectUsersError } from '../redux/slices/usersSlice';
import { useNavigate } from 'react-router-dom';
import './UsersList.css';

function UsersList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector(selectAllUsers);
  const loading = useSelector(selectUsersLoading);
  const error = useSelector(selectUsersError);

  useEffect(() => {
    dispatch(fetchAllUsers());
  }, [dispatch]);

  if (loading) return <div className="users-container loading">⏳ Loading users...</div>;
  if (error) return <div className="users-container error">❌ Error: {error}</div>;

  return (
    <div className="users-container">
      <h2>📋 Users List ({users.length})</h2>
      <div className="users-grid">
        {users.map((user) => (
          <div key={user.id} className="user-item">
            <h3>{user.name}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>City:</strong> {user.address?.city}</p>
            <button
              className="detail-btn"
              onClick={() => navigate(`/user/${user.id}`)}
            >
              View Details →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UsersList;
