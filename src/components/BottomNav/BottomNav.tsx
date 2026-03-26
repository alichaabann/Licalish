import { FaCompass, FaInbox, FaUser } from 'react-icons/fa';
import { FaPlus } from 'react-icons/fa6';
import { useApp } from '../../context/AppContext';
import './BottomNav.css';

export default function BottomNav() {
  const { currentPage, setCurrentPage } = useApp();

  return (
    <nav className="bottom-nav">
      <button
        className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}
        onClick={() => setCurrentPage('home')}
      >
        <svg className="nav-icon-svg" viewBox="0 0 24 24" width="24" height="24">
          <path
            d="M12 3L4 9v12h5v-7h6v7h5V9z"
            fill={currentPage === 'home' ? 'url(#localish-grad)' : 'none'}
            stroke={currentPage === 'home' ? 'none' : 'currentColor'}
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="localish-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#FF6B35' }} />
              <stop offset="100%" style={{ stopColor: '#F7C948' }} />
            </linearGradient>
          </defs>
        </svg>
        <span className="nav-label">Home</span>
      </button>

      <button
        className={`nav-item ${currentPage === 'discover' ? 'active' : ''}`}
        onClick={() => setCurrentPage('discover')}
      >
        <span className="nav-icon"><FaCompass /></span>
        <span className="nav-label">Discover</span>
      </button>

      <button
        className="nav-item create-btn"
        onClick={() => setCurrentPage('upload')}
      >
        <div className="create-icon">
          <FaPlus />
        </div>
      </button>

      <button
        className={`nav-item ${currentPage === 'inbox' ? 'active' : ''}`}
        onClick={() => setCurrentPage('inbox')}
      >
        <span className="nav-icon"><FaInbox /></span>
        <span className="nav-label">Inbox</span>
      </button>

      <button
        className={`nav-item ${currentPage === 'profile' ? 'active' : ''}`}
        onClick={() => setCurrentPage('profile')}
      >
        <span className="nav-icon"><FaUser /></span>
        <span className="nav-label">Profile</span>
      </button>
    </nav>
  );
}
