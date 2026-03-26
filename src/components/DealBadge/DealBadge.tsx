import { FaTag, FaStar, FaCalendarAlt, FaBolt } from 'react-icons/fa';
import type { DealInfo } from '../../types';
import './DealBadge.css';

interface DealBadgeProps {
  deal: DealInfo;
}

const dealConfig = {
  discount: { icon: <FaTag />, className: 'deal-discount' },
  offer: { icon: <FaBolt />, className: 'deal-offer' },
  event: { icon: <FaCalendarAlt />, className: 'deal-event' },
  new: { icon: <FaStar />, className: 'deal-new' },
};

export default function DealBadge({ deal }: DealBadgeProps) {
  const config = dealConfig[deal.type];

  return (
    <div className={`deal-badge ${config.className}`}>
      <span className="deal-icon">{config.icon}</span>
      <span className="deal-label">{deal.label}</span>
    </div>
  );
}
