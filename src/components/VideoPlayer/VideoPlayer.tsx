import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaHeart } from 'react-icons/fa';
import { useDoubleTap } from '../../hooks/useDoubleTap';
import { videoGradients } from '../../data/mockData';
import './VideoPlayer.css';

interface VideoPlayerProps {
  videoUrl: string;
  isActive: boolean;
  gradientIndex: number;
  onDoubleTap: () => void;
}

export default function VideoPlayer({ videoUrl, isActive, gradientIndex, onDoubleTap }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayIcon, setShowPlayIcon] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const [heartPos, setHeartPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!videoRef.current) return;
    if (isActive && videoUrl) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [isActive, videoUrl]);

  const togglePlay = () => {
    if (!videoRef.current && !videoUrl) return;
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
    setShowPlayIcon(true);
    setTimeout(() => setShowPlayIcon(false), 600);
  };

  const handleDoubleTapEvent = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    let clientX: number, clientY: number;
    if ('touches' in e) {
      clientX = e.changedTouches?.[0]?.clientX ?? rect.width / 2;
      clientY = e.changedTouches?.[0]?.clientY ?? rect.height / 2;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    setHeartPos({ x: clientX - rect.left, y: clientY - rect.top });
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 800);
    onDoubleTap();
  };

  const handleTap = useDoubleTap(handleDoubleTapEvent, togglePlay);

  const gradient = videoGradients[gradientIndex % videoGradients.length];

  return (
    <div className="video-player" onClick={handleTap}>
      {videoUrl ? (
        <video
          ref={videoRef}
          src={videoUrl}
          loop
          muted
          playsInline
          preload="auto"
          className="video-element"
        />
      ) : (
        <div className="video-placeholder" style={{ background: gradient }}>
          <div className="placeholder-content">
            <div className="placeholder-play-icon">
              <FaPlay />
            </div>
            <span className="placeholder-text">Video Preview</span>
          </div>
        </div>
      )}

      <AnimatePresence>
        {showPlayIcon && (
          <motion.div
            className="play-pause-indicator"
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 0, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <FaPlay className={isPlaying ? '' : 'paused'} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showHeart && (
          <motion.div
            className="double-tap-heart"
            style={{ left: heartPos.x, top: heartPos.y }}
            initial={{ opacity: 1, scale: 0 }}
            animate={{ opacity: 0, scale: 2.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <FaHeart />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
