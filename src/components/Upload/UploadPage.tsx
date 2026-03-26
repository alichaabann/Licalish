import { useState } from 'react';
import { FaArrowLeft, FaCloudUploadAlt } from 'react-icons/fa';
import { useApp } from '../../context/AppContext';
import { businesses } from '../../data/mockData';
import './UploadPage.css';

const categories = ['Food & Drink', 'Fitness', 'Beauty', 'Retail', 'Services', 'Events'];

export default function UploadPage() {
  const { setCurrentPage, addVideo } = useApp();
  const [caption, setCaption] = useState('');
  const [selectedBusiness, setSelectedBusiness] = useState(businesses[0].id);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [posted, setPosted] = useState(false);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const handlePost = () => {
    if (!caption.trim()) return;
    addVideo({
      businessId: selectedBusiness,
      videoUrl: '',
      caption: caption.trim(),
      tags: selectedCategories.map(c => `#${c.toLowerCase().replace(/\s+&\s+/g, '')}`),
    });
    setPosted(true);
    setTimeout(() => {
      setCurrentPage('home');
      setPosted(false);
    }, 1500);
  };

  return (
    <div className="upload-page">
      <div className="upload-header">
        <button className="back-btn" onClick={() => setCurrentPage('home')}>
          <FaArrowLeft />
        </button>
        <h2>Create Campaign</h2>
        <div style={{ width: 32 }} />
      </div>

      <div className="upload-content">
        <div className="upload-video-area">
          <FaCloudUploadAlt className="upload-icon" />
          <span className="upload-text">Select Video</span>
          <span className="upload-subtext">MP4, MOV up to 3 minutes</span>
        </div>

        <div className="upload-form">
          <label className="form-label">Business</label>
          <select
            className="form-select"
            value={selectedBusiness}
            onChange={e => setSelectedBusiness(e.target.value)}
          >
            {businesses.map(b => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>

          <label className="form-label">Caption</label>
          <textarea
            className="form-textarea"
            placeholder="Describe your campaign..."
            value={caption}
            onChange={e => setCaption(e.target.value)}
            rows={3}
            maxLength={300}
          />
          <span className="char-count">{caption.length}/300</span>

          <label className="form-label">Categories</label>
          <div className="category-grid">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-chip ${selectedCategories.includes(cat) ? 'selected' : ''}`}
                onClick={() => toggleCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            className="post-btn"
            onClick={handlePost}
            disabled={!caption.trim() || posted}
          >
            {posted ? 'Posted!' : 'Post Campaign'}
          </button>
        </div>
      </div>
    </div>
  );
}
