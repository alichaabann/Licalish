import { FaCheckCircle, FaMapMarkerAlt, FaMusic } from 'react-icons/fa';
import type { Business, VideoPost } from '../../types';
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
      </div>
      <div className="business-handle">
        {business.handle} <FaMapMarkerAlt className="location-icon" /> {business.location}
      </div>
      <p className="video-caption">{video.caption}</p>
      <div className="video-tags">
        {video.tags.map(tag => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
      <div className="sound-row">
        <FaMusic className="music-icon" />
        <div className="marquee">
          <span className="marquee-text">
            Original sound - {business.name} | Local Campaign
          </span>
        </div>
      </div>
    </div>
  );
}
