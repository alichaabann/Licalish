import { motion } from 'framer-motion';
import { FaShoppingBag, FaStore, FaArrowRight } from 'react-icons/fa';
import './Onboarding.css';

interface RoleSelectionProps {
  onSelect: (role: 'shopper' | 'business') => void;
}

export default function RoleSelection({ onSelect }: RoleSelectionProps) {
  return (
    <div className="onboarding-screen">
      <div className="onboarding-bg-glow" />

      <motion.div
        className="onboarding-header"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="onboarding-title">How will you use Localish?</h1>
        <p className="onboarding-subtitle">You can always switch later</p>
      </motion.div>

      <div className="role-cards">
        <motion.button
          className="role-card"
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          onClick={() => onSelect('shopper')}
        >
          <div className="role-icon-wrap shopper-icon">
            <FaShoppingBag />
          </div>
          <div className="role-info">
            <h3>I'm Shopping</h3>
            <p>Discover deals, offers, and campaigns from local businesses near you</p>
          </div>
          <FaArrowRight className="role-arrow" />
          <div className="role-features">
            <span className="role-feature">Watch videos</span>
            <span className="role-feature">Find deals</span>
            <span className="role-feature">Save favorites</span>
          </div>
        </motion.button>

        <motion.button
          className="role-card"
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.4 }}
          onClick={() => onSelect('business')}
        >
          <div className="role-icon-wrap business-icon">
            <FaStore />
          </div>
          <div className="role-info">
            <h3>I'm a Business</h3>
            <p>Reach local customers with video campaigns and grow your presence</p>
          </div>
          <FaArrowRight className="role-arrow" />
          <div className="role-features">
            <span className="role-feature">Post campaigns</span>
            <span className="role-feature">Reach locals</span>
            <span className="role-feature">Boost SEO</span>
          </div>
        </motion.button>
      </div>
    </div>
  );
}
