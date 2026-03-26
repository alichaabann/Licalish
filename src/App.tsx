import { AnimatePresence } from 'framer-motion';
import { useApp } from './context/AppContext';
import SplashScreen from './components/Splash/SplashScreen';
import AuthScreen from './components/Auth/AuthScreen';
import RoleSelection from './components/Onboarding/RoleSelection';
import ShopperSetup from './components/Onboarding/ShopperSetup';
import BusinessSetup from './components/Onboarding/BusinessSetup';
import VideoFeed from './components/Feed/VideoFeed';
import BottomNav from './components/BottomNav/BottomNav';
import UploadPage from './components/Upload/UploadPage';
import DiscoverPage from './pages/DiscoverPage';
import ProfilePage from './pages/ProfilePage';
import './App.css';

function AppContent() {
  const { screen, setScreen, setUser, currentPage } = useApp();

  // Onboarding flow
  if (screen === 'splash') {
    return (
      <div className="app">
        <div className="app-container">
          <AnimatePresence>
            <SplashScreen onComplete={() => setScreen('auth')} />
          </AnimatePresence>
        </div>
      </div>
    );
  }

  if (screen === 'auth') {
    return (
      <div className="app">
        <div className="app-container">
          <AuthScreen
            onComplete={(userData) => {
              setUser(userData);
              setScreen('role-select');
            }}
          />
        </div>
      </div>
    );
  }

  if (screen === 'role-select') {
    return (
      <div className="app">
        <div className="app-container">
          <RoleSelection
            onSelect={(role) => {
              setScreen(role === 'business' ? 'business-setup' : 'shopper-setup');
            }}
          />
        </div>
      </div>
    );
  }

  if (screen === 'shopper-setup') {
    return (
      <div className="app">
        <div className="app-container">
          <ShopperSetup
            onComplete={() => setScreen('app')}
            onBack={() => setScreen('role-select')}
          />
        </div>
      </div>
    );
  }

  if (screen === 'business-setup') {
    return (
      <div className="app">
        <div className="app-container">
          <BusinessSetup
            onComplete={() => setScreen('app')}
            onBack={() => setScreen('role-select')}
          />
        </div>
      </div>
    );
  }

  // Main app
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
            <div className="placeholder-icon">📬</div>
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
