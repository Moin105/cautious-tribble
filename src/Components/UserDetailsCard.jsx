import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserById, selectSelectedUser, selectUserDetailsLoading, selectUserDetailsError, clearSelectedUser } from '../redux/slices/usersSlice';
import { useNavigate } from 'react-router-dom';
import './UserDetailsCard.css';

function UserDetailsCard({ userId }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectSelectedUser);
  const loading = useSelector(selectUserDetailsLoading);
  const error = useSelector(selectUserDetailsError);

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserById(userId));
    }
    return () => dispatch(clearSelectedUser());
  }, [userId, dispatch]);

  if (loading) return <div className="user-details-card loading">⏳ Loading user details...</div>;
  if (error) return <div className="user-details-card error">❌ Error: {error}</div>;
  if (!user) return <div className="user-details-card">No user data</div>;

  return (
    <div className="user-details-card">
      <div className="card-header">
        <h1>{user.name}</h1>
        <button className="back-btn" onClick={() => navigate('/user')}>← Back to Users</button>
      </div>

      <div className="card-content">
        <div className="section">
          <h3>📧 Contact Information</h3>
          <p><strong>Email:</strong> <a href={`mailto:${user.email}`}>{user.email}</a></p>
          <p><strong>Phone:</strong> <a href={`tel:${user.phone}`}>{user.phone}</a></p>
          <p><strong>Website:</strong> <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a></p>
        </div>

        <div className="section">
          <h3>🏢 Company</h3>
          <p><strong>Name:</strong> {user.company?.name}</p>
          <p><strong>Catchphrase:</strong> {user.company?.catchPhrase}</p>
          <p><strong>Business:</strong> {user.company?.bs}</p>
        </div>

        <div className="section">
          <h3>📍 Address</h3>
          <p><strong>Street:</strong> {user.address?.street}</p>
          <p><strong>Suite:</strong> {user.address?.suite}</p>
          <p><strong>City:</strong> {user.address?.city}</p>
          <p><strong>Zipcode:</strong> {user.address?.zipcode}</p>
          <p><strong>Coordinates:</strong> ({user.address?.geo?.lat}, {user.address?.geo?.lng})</p>
        </div>
      </div>
    </div>
  );
}

export default UserDetailsCard;
