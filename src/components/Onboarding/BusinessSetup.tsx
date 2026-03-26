import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStore, FaMapMarkerAlt, FaPhone, FaGlobe, FaCamera, FaCheck, FaArrowLeft } from 'react-icons/fa';
import './Onboarding.css';

interface BusinessSetupProps {
  onComplete: () => void;
  onBack: () => void;
}

const categories = [
  { id: 'food', icon: '🍽️', label: 'Food & Drink' },
  { id: 'fitness', icon: '💪', label: 'Fitness' },
  { id: 'beauty', icon: '✨', label: 'Beauty' },
  { id: 'retail', icon: '🛍️', label: 'Retail' },
  { id: 'services', icon: '🔧', label: 'Services' },
  { id: 'events', icon: '🎉', label: 'Events' },
  { id: 'health', icon: '🏥', label: 'Health' },
];

export default function BusinessSetup({ onComplete, onBack }: BusinessSetupProps) {
  const [step, setStep] = useState(1);
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  const handleVerify = () => {
    setVerifying(true);
    // Simulate verification
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
      setTimeout(onComplete, 1200);
    }, 2000);
  };

  const totalSteps = 3;

  return (
    <div className="onboarding-screen">
      <div className="onboarding-bg-glow" />

      <div className="setup-header">
        <button className="setup-back" onClick={step > 1 ? () => setStep(s => s - 1) : onBack}>
          <FaArrowLeft />
        </button>
        <div className="step-indicator">
          {Array.from({ length: totalSteps }, (_, i) => (
            <div key={i} className={`step-dot ${i + 1 <= step ? 'active' : ''}`} />
          ))}
        </div>
        <div style={{ width: 32 }} />
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            className="setup-step"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
          >
            <div className="step-icon-wrap">
              <FaStore />
            </div>
            <h2>Tell us about your business</h2>
            <p className="step-desc">This info helps customers find you</p>

            <div className="setup-form">
              <input
                type="text"
                placeholder="Business name"
                value={businessName}
                onChange={e => setBusinessName(e.target.value)}
                className="setup-input"
              />

              <p className="input-label">Category</p>
              <div className="category-select">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    className={`cat-option ${category === cat.id ? 'selected' : ''}`}
                    onClick={() => setCategory(cat.id)}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>

              <button
                className="setup-next-btn"
                disabled={!businessName || !category}
                onClick={() => setStep(2)}
              >
                Next
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            className="setup-step"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
          >
            <div className="step-icon-wrap">
              <FaMapMarkerAlt />
            </div>
            <h2>Where are you located?</h2>
            <p className="step-desc">Help nearby customers discover you</p>

            <div className="setup-form">
              <div className="input-with-icon">
                <FaMapMarkerAlt className="field-icon" />
                <input
                  type="text"
                  placeholder="Street address"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="setup-input with-icon"
                />
              </div>

              <div className="input-with-icon">
                <FaPhone className="field-icon" />
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="setup-input with-icon"
                />
              </div>

              <div className="input-with-icon">
                <FaGlobe className="field-icon" />
                <input
                  type="url"
                  placeholder="Website (optional)"
                  value={website}
                  onChange={e => setWebsite(e.target.value)}
                  className="setup-input with-icon"
                />
              </div>

              <button
                className="setup-next-btn"
                disabled={!address || !phone}
                onClick={() => setStep(3)}
              >
                Next
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            className="setup-step"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
          >
            {!verified ? (
              <>
                <div className="step-icon-wrap verify-icon">
                  <FaCamera />
                </div>
                <h2>Verify your business</h2>
                <p className="step-desc">Get a verified badge and build trust with customers</p>

                <div className="verify-options">
                  <div className="verify-card">
                    <div className="verify-card-icon">📄</div>
                    <div>
                      <h4>Business License</h4>
                      <p>Upload a photo of your business registration</p>
                    </div>
                  </div>

                  <div className="verify-card">
                    <div className="verify-card-icon">📍</div>
                    <div>
                      <h4>Google Business</h4>
                      <p>Link your Google Business profile</p>
                    </div>
                  </div>

                  <div className="verify-card">
                    <div className="verify-card-icon">📱</div>
                    <div>
                      <h4>Phone Verification</h4>
                      <p>Verify via your business phone number</p>
                    </div>
                  </div>
                </div>

                <button
                  className="setup-next-btn verify-btn"
                  onClick={handleVerify}
                  disabled={verifying}
                >
                  {verifying ? (
                    <span className="verifying-text">
                      <span className="spinner" /> Verifying...
                    </span>
                  ) : (
                    'Verify & Continue'
                  )}
                </button>

                <button className="skip-btn" onClick={onComplete}>
                  Skip for now
                </button>
              </>
            ) : (
              <motion.div
                className="verified-success"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 15 }}
              >
                <div className="verified-check">
                  <FaCheck />
                </div>
                <h2>You're all set!</h2>
                <p>Welcome to Localish, {businessName}</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
