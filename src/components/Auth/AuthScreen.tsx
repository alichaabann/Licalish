import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaLock, FaUser, FaEye, FaEyeSlash, FaGoogle, FaApple } from 'react-icons/fa';
import './AuthScreen.css';

interface AuthScreenProps {
  onComplete: (userData: { name: string; email: string }) => void;
}

export default function AuthScreen({ onComplete }: AuthScreenProps) {
  const [mode, setMode] = useState<'signup' | 'signin'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const canSubmit = mode === 'signin'
    ? email && password
    : name && email && password && agreed;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onComplete({ name: name || 'User', email });
  };

  const handleSocial = () => {
    onComplete({ name: 'User', email: 'user@example.com' });
  };

  return (
    <div className="auth-screen">
      <div className="auth-bg-glow" />

      <div className="auth-header">
        <img src="/logo.svg" alt="Localish" className="auth-logo" />
        <h1 className="auth-title">
          {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
        </h1>
        <p className="auth-subtitle">
          {mode === 'signup'
            ? 'Join your local community'
            : 'Sign in to continue'}
        </p>
      </div>

      <div className="social-buttons">
        <button className="social-btn google" onClick={handleSocial}>
          <FaGoogle /> Continue with Google
        </button>
        <button className="social-btn apple" onClick={handleSocial}>
          <FaApple /> Continue with Apple
        </button>
      </div>

      <div className="auth-divider">
        <span>or</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.form
          key={mode}
          className="auth-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: mode === 'signup' ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: mode === 'signup' ? -20 : 20 }}
          transition={{ duration: 0.25 }}
        >
          {mode === 'signup' && (
            <div className="input-group">
              <FaUser className="input-icon" />
              <input
                type="text"
                placeholder="Full name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="auth-input"
              />
            </div>
          )}

          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="auth-input"
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="auth-input"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {mode === 'signup' && (
            <label className="agree-row">
              <input
                type="checkbox"
                checked={agreed}
                onChange={e => setAgreed(e.target.checked)}
                className="agree-checkbox"
              />
              <span className="agree-text">
                I agree to the <strong>Terms of Service</strong> and <strong>Privacy Policy</strong>
              </span>
            </label>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={!canSubmit}
          >
            {mode === 'signup' ? 'Create Account' : 'Sign In'}
          </button>
        </motion.form>
      </AnimatePresence>

      <p className="auth-switch">
        {mode === 'signup' ? (
          <>Already have an account? <button onClick={() => setMode('signin')}>Sign in</button></>
        ) : (
          <>Don't have an account? <button onClick={() => setMode('signup')}>Sign up</button></>
        )}
      </p>
    </div>
  );
}
