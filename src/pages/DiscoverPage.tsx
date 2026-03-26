import { FaSearch, FaMapMarkerAlt, FaFire } from 'react-icons/fa';
import { businesses } from '../data/mockData';
import { useApp } from '../context/AppContext';
import './DiscoverPage.css';

const trendingTags = ['#localdeals', '#weekendspecial', '#newmenu', '#fitness', '#beauty', '#events'];

export default function DiscoverPage() {
  const { setCurrentPage } = useApp();

  return (
    <div className="discover-page">
      <div className="discover-search">
        <FaSearch className="search-icon" />
        <input type="text" placeholder="Search local businesses..." className="search-input" />
      </div>

      <section className="discover-section">
        <h3 className="section-title"><FaFire /> Trending</h3>
        <div className="trending-tags">
          {trendingTags.map(tag => (
            <span key={tag} className="trending-tag">{tag}</span>
          ))}
        </div>
      </section>

      <section className="discover-section">
        <h3 className="section-title"><FaMapMarkerAlt /> Near You</h3>
        <div className="business-grid">
          {businesses.map(biz => (
            <button
              key={biz.id}
              className="business-card"
              onClick={() => setCurrentPage('home')}
            >
              <img src={biz.avatarUrl} alt={biz.name} className="biz-avatar" />
              <span className="biz-name">{biz.name}</span>
              <span className="biz-location">{biz.location}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
