import { useApp } from './context/AppContext';
import VideoFeed from './components/Feed/VideoFeed';
import BottomNav from './components/BottomNav/BottomNav';
import UploadPage from './components/Upload/UploadPage';
import DiscoverPage from './pages/DiscoverPage';
import ProfilePage from './pages/ProfilePage';
import './App.css';

function AppContent() {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'discover':
        return <DiscoverPage />;
      case 'upload':
        return <UploadPage />;
      case 'profile':
        return <ProfilePage />;
      case 'inbox':
        return (
          <div className="placeholder-page">
            <h2>Inbox</h2>
            <p>Messages and notifications will appear here</p>
          </div>
        );
      case 'home':
      default:
        return <VideoFeed />;
    }
  };

  return (
    <div className="app">
      <div className="app-container">
        {renderPage()}
        <BottomNav />
      </div>
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
