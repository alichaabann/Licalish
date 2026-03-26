import { FaHome, FaCompass, FaInbox, FaUser } from 'react-icons/fa';
import { FaPlus } from 'react-icons/fa6';
import { useApp } from '../../context/AppContext';
import './BottomNav.css';

const navItems = [
  { id: 'home', icon: <FaHome />, label: 'Home' },
  { id: 'discover', icon: <FaCompass />, label: 'Discover' },
  { id: 'upload', icon: null, label: '' },
  { id: 'inbox', icon: <FaInbox />, label: 'Inbox' },
  { id: 'profile', icon: <FaUser />, label: 'Profile' },
];

export default function BottomNav() {
  const { currentPage, setCurrentPage } = useApp();

  return (
    <nav className="bottom-nav">
      {navItems.map(item =>
        item.id === 'upload' ? (
          <button
            key={item.id}
            className="nav-item create-btn"
            onClick={() => setCurrentPage('upload')}
          >
            <div className="create-icon">
              <FaPlus />
            </div>
          </button>
        ) : (
          <button
            key={item.id}
            className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => setCurrentPage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        )
      )}
    </nav>
  );
}
