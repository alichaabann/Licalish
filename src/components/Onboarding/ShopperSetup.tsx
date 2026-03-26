import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaCheck } from 'react-icons/fa';
import './Onboarding.css';

interface ShopperSetupProps {
  onComplete: () => void;
  onBack: () => void;
}

const interests = [
  { id: 'food', icon: '🍽️', label: 'Food & Drink' },
  { id: 'fitness', icon: '💪', label: 'Fitness' },
  { id: 'beauty', icon: '✨', label: 'Beauty' },
  { id: 'retail', icon: '🛍️', label: 'Shopping' },
  { id: 'events', icon: '🎉', label: 'Events' },
  { id: 'health', icon: '🏥', label: 'Health' },
  { id: 'services', icon: '🔧', label: 'Services' },
  { id: 'nightlife', icon: '🌙', label: 'Nightlife' },
];

export default function ShopperSetup({ onComplete, onBack }: ShopperSetupProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [locationGranted, setLocationGranted] = useState(false);
  const [step, setStep] = useState(1);

  const toggleInterest = (id: string) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleLocation = () => {
    setLocationGranted(true);
    setTimeout(() => setStep(2), 500);
  };

  return (
    <div className="onboarding-screen">
      <div className="onboarding-bg-glow" />

      <div className="setup-header">
        <button className="setup-back" onClick={step === 1 ? onBack : () => setStep(1)}>
          ←
        </button>
        <div className="step-indicator">
          <div className={`step-dot ${step >= 1 ? 'active' : ''}`} />
          <div className={`step-dot ${step >= 2 ? 'active' : ''}`} />
        </div>
        <div style={{ width: 32 }} />
      </div>

      {step === 1 ? (
        <motion.div
          className="setup-step"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="step-icon-wrap">
            <FaMapMarkerAlt />
          </div>
          <h2>Enable location</h2>
          <p className="step-desc">See businesses and deals near you</p>

          <div className="location-visual">
            <div className={`location-ring ${locationGranted ? 'active' : ''}`}>
              <div className="location-dot" />
            </div>
            {locationGranted && (
              <motion.p
                className="location-granted"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <FaCheck /> Location enabled
              </motion.p>
            )}
          </div>

          <button className="setup-next-btn" onClick={handleLocation}>
            {locationGranted ? 'Continue' : 'Allow Location'}
          </button>
          {!locationGranted && (
            <button className="skip-btn" onClick={() => setStep(2)}>
              Enter manually instead
            </button>
          )}
        </motion.div>
      ) : (
        <motion.div
          className="setup-step"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2>What are you interested in?</h2>
          <p className="step-desc">Pick at least 3 to personalize your feed</p>

          <div className="interest-grid">
            {interests.map(item => (
              <button
                key={item.id}
                className={`interest-chip ${selected.includes(item.id) ? 'selected' : ''}`}
                onClick={() => toggleInterest(item.id)}
              >
                <span className="interest-icon">{item.icon}</span>
                <span>{item.label}</span>
                {selected.includes(item.id) && <FaCheck className="interest-check" />}
              </button>
            ))}
          </div>

          <button
            className="setup-next-btn"
            disabled={selected.length < 3}
            onClick={onComplete}
          >
            Start Exploring ({selected.length}/3)
          </button>
        </motion.div>
      )}
    </div>
  );
}
