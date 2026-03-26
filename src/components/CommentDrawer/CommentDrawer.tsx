import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaHeart, FaPaperPlane } from 'react-icons/fa';
import type { Comment } from '../../types';
import './CommentDrawer.css';

interface CommentDrawerProps {
  isOpen: boolean;
  comments: Comment[];
  commentCount: number;
  onClose: () => void;
  onAddComment: (text: string) => void;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return 'just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return `${Math.floor(days / 7)}w ago`;
}

export default function CommentDrawer({ isOpen, comments, commentCount, onClose, onAddComment }: CommentDrawerProps) {
  const [text, setText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddComment(text.trim());
    setText('');
    setTimeout(() => {
      if (listRef.current) {
        listRef.current.scrollTop = listRef.current.scrollHeight;
      }
    }, 50);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="comment-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="comment-drawer"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="comment-header">
              <span className="comment-title">{commentCount} comments</span>
              <button className="comment-close" onClick={onClose}>
                <FaTimes />
              </button>
            </div>

            <div className="comment-list" ref={listRef}>
              {comments.length === 0 ? (
                <div className="no-comments">No comments yet. Be the first!</div>
              ) : (
                comments.map(comment => (
                  <div key={comment.id} className="comment-item">
                    <img src={comment.avatarUrl} alt="" className="comment-avatar" />
                    <div className="comment-body">
                      <span className="comment-username">{comment.username}</span>
                      <p className="comment-text">{comment.text}</p>
                      <div className="comment-meta">
                        <span className="comment-time">{timeAgo(comment.createdAt)}</span>
                        <button className="comment-reply-btn">Reply</button>
                      </div>
                    </div>
                    <button className="comment-like-btn">
                      <FaHeart className="comment-like-icon" />
                      <span className="comment-like-count">{comment.likes}</span>
                    </button>
                  </div>
                ))
              )}
            </div>

            <form className="comment-input-bar" onSubmit={handleSubmit}>
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=currentuser"
                alt=""
                className="input-avatar"
              />
              <input
                ref={inputRef}
                type="text"
                placeholder="Add a comment..."
                value={text}
                onChange={e => setText(e.target.value)}
                className="comment-input"
              />
              <button
                type="submit"
                className="comment-send"
                disabled={!text.trim()}
              >
                <FaPaperPlane />
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
