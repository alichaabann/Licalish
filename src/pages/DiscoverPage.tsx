import { FaSearch, FaMapMarkerAlt, FaFire, FaStar } from 'react-icons/fa';
import { businesses, categoryIcons } from '../data/mockData';
import { useApp } from '../context/AppContext';
import './DiscoverPage.css';

const trendingTags = ['#localdeals', '#weekendspecial', '#newmenu', '#fitness', '#beauty', '#events'];

export default function DiscoverPage() {
  const { setCurrentPage } = useApp();

  return (
    <div className="discover-page">
      <div className="discover-header">
        <img src="/logo.svg" alt="Localish" className="discover-logo" />
        <h2 className="discover-title">Discover</h2>
      </div>

      <div className="discover-search">
        <FaSearch className="search-icon" />
        <input type="text" placeholder="Search local businesses..." className="search-input" />
      </div>

      <section className="discover-section">
        <h3 className="section-title"><FaFire className="section-icon fire" /> Trending Now</h3>
        <div className="trending-tags">
          {trendingTags.map(tag => (
            <span key={tag} className="trending-tag">{tag}</span>
          ))}
        </div>
      </section>

      <section className="discover-section">
        <h3 className="section-title"><FaMapMarkerAlt className="section-icon location" /> Near You</h3>
        <div className="business-list">
          {businesses.map(biz => (
            <button
              key={biz.id}
              className="business-card-discover"
              onClick={() => setCurrentPage('home')}
            >
              <img src={biz.avatarUrl} alt={biz.name} className="biz-avatar" />
              <div className="biz-info">
                <div className="biz-name-row">
                  <span className="biz-name">{biz.name}</span>
                  <span className="biz-category">{categoryIcons[biz.category]}</span>
                </div>
                <span className="biz-location">{biz.location} · {biz.distance}</span>
                <div className="biz-rating">
                  <FaStar className="star" />
                  <span>{biz.rating}</span>
                  <span className="review-count">({biz.reviewCount})</span>
                </div>
              </div>
              {biz.verified && <span className="biz-verified-tag">Verified</span>}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
