import { FaCog, FaHeart, FaBookmark, FaVideo } from 'react-icons/fa';
import './ProfilePage.css';

export default function ProfilePage() {
  return (
    <div className="profile-page">
      <div className="profile-header">
        <h2>Profile</h2>
        <button className="settings-btn"><FaCog /></button>
      </div>

      <div className="profile-info">
        <img
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=currentuser"
          alt="You"
          className="profile-avatar"
        />
        <h3 className="profile-name">@you</h3>
        <div className="profile-stats">
          <div className="stat">
            <span className="stat-num">0</span>
            <span className="stat-label">Following</span>
          </div>
          <div className="stat">
            <span className="stat-num">0</span>
            <span className="stat-label">Followers</span>
          </div>
          <div className="stat">
            <span className="stat-num">0</span>
            <span className="stat-label">Likes</span>
          </div>
        </div>
        <button className="edit-profile-btn">Edit Profile</button>
        <p className="profile-bio">Welcome to Localish! Discover local businesses near you.</p>
      </div>

      <div className="profile-tabs">
        <button className="profile-tab active"><FaVideo /></button>
        <button className="profile-tab"><FaHeart /></button>
        <button className="profile-tab"><FaBookmark /></button>
      </div>

      <div className="profile-empty">
        <p>No videos yet</p>
        <span>Videos you create will appear here</span>
      </div>
    </div>
  );
}
