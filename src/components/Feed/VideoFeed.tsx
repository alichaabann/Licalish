import { useRef, useState, useEffect, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import VideoCard from './VideoCard';
import './VideoFeed.css';

export default function VideoFeed() {
  const { videos } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const setupObserver = useCallback(() => {
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const idx = Number(entry.target.getAttribute('data-index'));
            if (!isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { threshold: 0.5 }
    );

    const container = containerRef.current;
    if (!container) return;

    container.querySelectorAll('.video-card').forEach((card) => {
      observerRef.current?.observe(card);
    });
  }, []);

  useEffect(() => {
    setupObserver();
    return () => observerRef.current?.disconnect();
  }, [setupObserver, videos.length]);

  return (
    <div className="video-feed" ref={containerRef}>
      {videos.map((video, idx) => (
        <div key={video.id} data-index={idx}>
          <VideoCard video={video} index={idx} isActive={idx === activeIndex} />
        </div>
      ))}
    </div>
  );
}
