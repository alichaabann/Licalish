import { FaCheckCircle, FaMapMarkerAlt, FaStar, FaDirections } from 'react-icons/fa';
import type { Business, VideoPost } from '../../types';
import { categoryIcons } from '../../data/mockData';
import './BusinessInfo.css';

interface BusinessInfoProps {
  business: Business;
  video: VideoPost;
}

export default function BusinessInfo({ business, video }: BusinessInfoProps) {
  return (
    <div className="business-info">
      <div className="business-name-row">
        <span className="business-name">{business.name}</span>
        {business.verified && <FaCheckCircle className="verified-badge" />}
        <span className="business-category-icon">{categoryIcons[business.category]}</span>
      </div>

      <div className="business-meta">
        <span className="business-handle">{business.handle}</span>
        <span className="meta-dot">·</span>
        <FaMapMarkerAlt className="location-icon" />
        <span className="business-distance">{business.distance}</span>
        <span className="meta-dot">·</span>
        <FaStar className="star-icon" />
        <span className="business-rating">{business.rating}</span>
      </div>

      <p className="video-caption">{video.caption}</p>

      <div className="video-tags">
        {video.tags.map(tag => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>

      {/* CTA Button - unique to Localish */}
      {video.cta && (
        <button className="cta-button" onClick={() => {}}>
          {video.cta.type === 'directions' && <FaDirections className="cta-icon" />}
          {video.cta.label}
        </button>
      )}
    </div>
  );
}
