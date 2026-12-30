import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FiFileText, FiMail, FiLock, FiUser, FiArrowRight, FiEye, FiEyeOff } from 'react-icons/fi'
import './Login.css'

function Login() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, signup, continueAsGuest } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (isSignUp) {
        await signup(name, email, password)
      } else {
        await login(email, password)
      }
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    }
    setLoading(false)
  }

  const handleGuestLogin = () => {
    continueAsGuest()
    navigate('/dashboard')
  }

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side — Branding */}
        <div className="login-branding">
          <Link to="/" className="login-brand-link">
            <div className="login-brand-icon"><FiFileText /></div>
            <span>RTI Assistant</span>
          </Link>
          <div className="login-branding-content">
            <h2>Start with what you want to know.</h2>
            <p>Our AI assistant helps organize your thoughts into a clear, structured RTI application draft.</p>
            <div className="login-features">
              <div className="login-feature-item">
                <span className="login-check">✓</span> Simple natural-language input
              </div>
              <div className="login-feature-item">
                <span className="login-check">✓</span> AI-assisted draft generation
              </div>
              <div className="login-feature-item">
                <span className="login-check">✓</span> Review and edit before you submit
              </div>
              <div className="login-feature-item">
                <span className="login-check">✓</span> Save, copy, and download drafts
              </div>
            </div>
          </div>
          <p className="login-branding-footer">AI helps with the draft. You stay in control.</p>
        </div>

        {/* Right Side — Form */}
        <div className="login-form-side">
          <div className="login-form-wrapper">
            <div className="login-mobile-brand">
              <Link to="/" className="login-brand-link">
                <div className="login-brand-icon"><FiFileText /></div>
                <span>RTI Assistant</span>
              </Link>
            </div>

            <h3>{isSignUp ? 'Create your account' : 'Welcome back'}</h3>
            <p className="login-subtitle">
              {isSignUp
                ? 'Start creating structured RTI application drafts.'
                : 'Sign in to continue drafting your RTI applications.'}
            </p>

            {error && (
              <div className="login-error" id="login-error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} id="login-form">
              {isSignUp && (
                <div className="form-group-rti">
                  <label className="form-label-rti"><FiUser size={14} /> Full Name</label>
                  <input
                    type="text"
                    className="input-rti"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    id="input-name"
                  />
                </div>
              )}

              <div className="form-group-rti">
                <label className="form-label-rti"><FiMail size={14} /> Email Address</label>
                <input
                  type="email"
                  className="input-rti"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  id="input-email"
                />
              </div>

              <div className="form-group-rti">
                <label className="form-label-rti">
                  <FiLock size={14} /> Password
                  <span style={{ fontSize: '11px', fontWeight: '400', color: 'var(--color-royal-blue)', marginLeft: 'auto' }}>
                    format: {email ? email.split('@')[0].trim().toLowerCase() : 'username'}@123
                  </span>
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="input-rti"
                    placeholder={`e.g. ${email ? email.split('@')[0].trim().toLowerCase() : 'username'}@123`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    id="input-password"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '6px' }}>
                  Password must be: <strong style={{ color: 'var(--text-primary)' }}>{email ? email.split('@')[0].trim().toLowerCase() : 'username'}@123</strong>
                </div>
              </div>

              {!isSignUp && (
                <div className="login-forgot">
                  <a href="#" onClick={(e) => e.preventDefault()}>Forgot password?</a>
                </div>
              )}

              <button
                type="submit"
                className="btn-rti-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                disabled={loading}
                id="login-submit"
              >
                {loading ? (
                  <span className="spinner-rti spinner-rti-sm" style={{ borderTopColor: 'white' }}></span>
                ) : (
                  <>{isSignUp ? 'Create Account' : 'Sign In'} <FiArrowRight /></>
                )}
              </button>
            </form>

            <div className="login-switch">
              {isSignUp ? (
                <p>Already have an account? <button type="button" onClick={() => { setIsSignUp(false); setError('') }}>Sign In</button></p>
              ) : (
                <p>Don't have an account? <button type="button" onClick={() => { setIsSignUp(true); setError('') }}>Create Account</button></p>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0 16px', gap: '12px' }}>
              <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
              <span style={{ fontSize: '12px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>or</span>
              <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
            </div>

            <button
              type="button"
              className="btn-rti-secondary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={handleGuestLogin}
              id="guest-login-btn"
            >
              Explore as Guest User
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
