import { FaCog, FaHeart, FaBookmark, FaVideo, FaMapMarkerAlt } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import './ProfilePage.css';

export default function ProfilePage() {
  const { user } = useApp();

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div style={{ width: 32 }} />
        <h2>Profile</h2>
        <button className="settings-btn"><FaCog /></button>
      </div>

      <div className="profile-info">
        <div className="profile-avatar-wrap">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=currentuser"
            alt="You"
            className="profile-avatar"
          />
          <div className="profile-avatar-ring" />
        </div>

        <h3 className="profile-name">{user?.name || '@you'}</h3>

        <div className="profile-location">
          <FaMapMarkerAlt />
          <span>Portland, OR</span>
        </div>

        <div className="profile-stats">
          <div className="stat">
            <span className="stat-num">12</span>
            <span className="stat-label">Following</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">0</span>
            <span className="stat-label">Followers</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">24</span>
            <span className="stat-label">Likes</span>
          </div>
        </div>

        <button className="edit-profile-btn">Edit Profile</button>

        <p className="profile-bio">Discovering local gems with Localish</p>
      </div>

      <div className="profile-tabs">
        <button className="profile-tab active"><FaVideo /></button>
        <button className="profile-tab"><FaHeart /></button>
        <button className="profile-tab"><FaBookmark /></button>
      </div>

      <div className="profile-empty">
        <div className="empty-icon">🎬</div>
        <p>No videos yet</p>
        <span>Your activity will appear here</span>
      </div>
    </div>
  );
}
