import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaLink, FaWhatsapp, FaInstagram, FaFacebook, FaEnvelope, FaEllipsisH } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import './ShareSheet.css';

interface ShareSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const shareOptions = [
  { icon: <FaLink />, label: 'Copy Link', color: '#666' },
  { icon: <FaWhatsapp />, label: 'WhatsApp', color: '#25D366' },
  { icon: <FaInstagram />, label: 'Instagram', color: '#E4405F' },
  { icon: <FaXTwitter />, label: 'X', color: '#fff' },
  { icon: <FaFacebook />, label: 'Facebook', color: '#1877F2' },
  { icon: <FaEnvelope />, label: 'Email', color: '#EA4335' },
  { icon: <FaEllipsisH />, label: 'More', color: '#888' },
];

export default function ShareSheet({ isOpen, onClose }: ShareSheetProps) {
  const handleShare = (label: string) => {
    if (label === 'Copy Link') {
      navigator.clipboard?.writeText(window.location.href);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="share-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="share-sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="share-header">
              <span className="share-title">Share to</span>
              <button className="share-close" onClick={onClose}>
                <FaTimes />
              </button>
            </div>
            <div className="share-grid">
              {shareOptions.map(opt => (
                <button
                  key={opt.label}
                  className="share-option"
                  onClick={() => handleShare(opt.label)}
                >
                  <div className="share-icon-wrapper" style={{ background: opt.color }}>
                    {opt.icon}
                  </div>
                  <span className="share-label">{opt.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
