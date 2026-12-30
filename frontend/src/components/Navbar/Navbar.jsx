import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { FiMenu, FiX, FiFileText } from 'react-icons/fi'
import './Navbar.css'

function Navbar({ transparent = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  // Scroll spy to highlight active section on the landing page
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('')
      return
    }

    const sections = ['home', 'how-it-works', 'features', 'about-rti']

    const handleScrollActive = () => {
      const scrollPosition = window.scrollY + 120 // Offset for sticky navbar

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScrollActive)
    handleScrollActive() // Trigger on initial render

    return () => window.removeEventListener('scroll', handleScrollActive)
  }, [location])

  const isLinkActive = (path, hash) => {
    if (location.pathname !== path) return false
    if (!hash) return true // Match paths like /guidelines
    return activeSection === hash
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navClass = `navbar-rti ${scrolled || !transparent ? 'navbar-solid' : 'navbar-transparent'}`

  return (
    <nav className={navClass} id="main-navbar">
      <div className="container">
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-brand-rti" id="navbar-logo">
            <div className="brand-icon">
              <FiFileText />
            </div>
            <div className="brand-text">
              <span className="brand-name">RTI Assistant</span>
              <span className="brand-tagline">AI-Powered RTI Drafting</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="navbar-links-desktop">
            <a href={location.pathname === '/' ? '#home' : '/'} className={`nav-link-rti ${isLinkActive('/', 'home') ? 'active' : ''}`}>Home</a>
            <a href={location.pathname === '/' ? '#how-it-works' : '/#how-it-works'} className={`nav-link-rti ${isLinkActive('/', 'how-it-works') ? 'active' : ''}`}>How It Works</a>
            <a href={location.pathname === '/' ? '#features' : '/#features'} className={`nav-link-rti ${isLinkActive('/', 'features') ? 'active' : ''}`}>Features</a>
            <a href={location.pathname === '/' ? '#about-rti' : '/#about-rti'} className={`nav-link-rti ${isLinkActive('/', 'about-rti') ? 'active' : ''}`}>About RTI</a>
            <Link to="/guidelines" className={`nav-link-rti ${isLinkActive('/guidelines') ? 'active' : ''}`}>Guidelines</Link>
          </div>

          {/* Right Actions */}
          <div className="navbar-actions-desktop">
            {user ? (
              <>
                <Link to="/dashboard" className="btn-rti-secondary btn-rti-sm">Dashboard</Link>
                <button onClick={handleLogout} className="nav-link-rti" style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link-rti">Sign In</Link>
                <Link to="/create" className="btn-rti-primary btn-rti-sm" id="navbar-cta">
                  Create RTI Application
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            id="navbar-mobile-toggle"
          >
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="navbar-mobile-menu" id="navbar-mobile-menu">
            <a href={location.pathname === '/' ? '#home' : '/'} className={`mobile-link ${isLinkActive('/', 'home') ? 'active' : ''}`}>Home</a>
            <a href={location.pathname === '/' ? '#how-it-works' : '/#how-it-works'} className={`mobile-link ${isLinkActive('/', 'how-it-works') ? 'active' : ''}`}>How It Works</a>
            <a href={location.pathname === '/' ? '#features' : '/#features'} className={`mobile-link ${isLinkActive('/', 'features') ? 'active' : ''}`}>Features</a>
            <a href={location.pathname === '/' ? '#about-rti' : '/#about-rti'} className={`mobile-link ${isLinkActive('/', 'about-rti') ? 'active' : ''}`}>About RTI</a>
            <Link to="/guidelines" className={`mobile-link ${isLinkActive('/guidelines') ? 'active' : ''}`}>Guidelines</Link>
            <div className="mobile-actions">
              {user ? (
                <>
                  <Link to="/dashboard" className="btn-rti-primary" style={{ width: '100%', justifyContent: 'center' }}>Dashboard</Link>
                  <button onClick={handleLogout} className="btn-rti-secondary" style={{ width: '100%', justifyContent: 'center' }}>Sign Out</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-rti-secondary" style={{ width: '100%', justifyContent: 'center' }}>Sign In</Link>
                  <Link to="/create" className="btn-rti-primary" style={{ width: '100%', justifyContent: 'center' }}>Create RTI Application</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
