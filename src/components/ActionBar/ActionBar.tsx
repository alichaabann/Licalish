import { FaHeart, FaRegHeart, FaCommentDots, FaShare, FaBookmark, FaRegBookmark } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useState } from 'react';
import './ActionBar.css';

interface ActionBarProps {
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  avatarUrl: string;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
}

function formatCount(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

export default function ActionBar({
  likes, comments, shares, isLiked, avatarUrl,
  onLike, onComment, onShare,
}: ActionBarProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <div className="action-bar">
      <div className="action-avatar">
        <img src={avatarUrl} alt="Business" className="avatar-img" />
        <div className="avatar-follow">+</div>
      </div>

      <button className="action-btn" onClick={onLike}>
        <motion.div
          key={isLiked ? 'liked' : 'not-liked'}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ duration: 0.3 }}
          className="action-icon-wrap"
        >
          {isLiked ? (
            <FaHeart className="action-icon liked" />
          ) : (
            <FaRegHeart className="action-icon" />
          )}
        </motion.div>
        <span className="action-count">{formatCount(likes)}</span>
      </button>

      <button className="action-btn" onClick={onComment}>
        <div className="action-icon-wrap">
          <FaCommentDots className="action-icon" />
        </div>
        <span className="action-count">{formatCount(comments)}</span>
      </button>

      <button className="action-btn" onClick={onShare}>
        <div className="action-icon-wrap">
          <FaShare className="action-icon" />
        </div>
        <span className="action-count">{formatCount(shares)}</span>
      </button>

      <button className="action-btn" onClick={() => setIsBookmarked(!isBookmarked)}>
        <div className="action-icon-wrap">
          {isBookmarked ? (
            <FaBookmark className="action-icon bookmarked" />
          ) : (
            <FaRegBookmark className="action-icon" />
          )}
        </div>
        <span className="action-count">Save</span>
      </button>
    </div>
  );
}
