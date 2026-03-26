import { useState } from 'react';
import type { VideoPost } from '../../types';
import { useApp } from '../../context/AppContext';
import VideoPlayer from '../VideoPlayer/VideoPlayer';
import ActionBar from '../ActionBar/ActionBar';
import BusinessInfo from '../BusinessInfo/BusinessInfo';
import CommentDrawer from '../CommentDrawer/CommentDrawer';
import ShareSheet from '../ShareSheet/ShareSheet';
import DealBadge from '../DealBadge/DealBadge';
import './VideoCard.css';

interface VideoCardProps {
  video: VideoPost;
  index: number;
  isActive: boolean;
}

export default function VideoCard({ video, index, isActive }: VideoCardProps) {
  const { toggleLike, addComment, getBusinessById, getCommentsForVideo } = useApp();
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);

  const business = getBusinessById(video.businessId);
  const comments = getCommentsForVideo(video.id);

  if (!business) return null;

  return (
    <div className="video-card">
      <VideoPlayer
        videoUrl={video.videoUrl}
        isActive={isActive && !showComments && !showShare}
        gradientIndex={index}
        onDoubleTap={() => {
          if (!video.isLiked) toggleLike(video.id);
        }}
      />

      {/* Top gradient for status bar area */}
      <div className="video-top-gradient" />

      {/* Bottom gradient for text readability */}
      <div className="video-bottom-gradient" />

      {/* Localish header bar */}
      <div className="video-header">
        <span className="header-label active">For You</span>
        <span className="header-divider">|</span>
        <span className="header-label">Nearby</span>
      </div>

      {/* Deal badge - unique to Localish */}
      {video.deal && <DealBadge deal={video.deal} />}

      <BusinessInfo business={business} video={video} />

      <ActionBar
        likes={video.likes}
        comments={video.comments}
        shares={video.shares}
        isLiked={video.isLiked}
        avatarUrl={business.avatarUrl}
        onLike={() => toggleLike(video.id)}
        onComment={() => setShowComments(true)}
        onShare={() => setShowShare(true)}
      />

      <CommentDrawer
        isOpen={showComments}
        comments={comments}
        commentCount={video.comments}
        onClose={() => setShowComments(false)}
        onAddComment={(text) => addComment(video.id, text)}
      />

      <ShareSheet
        isOpen={showShare}
        onClose={() => setShowShare(false)}
      />
    </div>
  );
}
