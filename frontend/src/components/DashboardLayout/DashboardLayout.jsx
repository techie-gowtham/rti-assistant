import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  FiFileText, FiHome, FiPlusCircle, FiFolder, FiClock,
  FiBookOpen, FiHelpCircle, FiSettings, FiLogOut, FiMenu, FiX, FiUser
} from 'react-icons/fi'
import './DashboardLayout.css'

function DashboardLayout({ children, title }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true })
    }
  }, [user, navigate])

  useEffect(() => {
    setSidebarOpen(false)
  }, [location])

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navItems = [
    { path: '/dashboard', icon: FiHome, label: 'Dashboard' },
    { path: '/create', icon: FiPlusCircle, label: 'Create New RTI' },
    { path: '/my-drafts', icon: FiFolder, label: 'My Drafts' },
    { path: '/guidelines', icon: FiBookOpen, label: 'RTI Guidelines' },
    { path: '/help', icon: FiHelpCircle, label: 'Help & Guidance' },
    { path: '/settings', icon: FiSettings, label: 'Settings' },
  ]
  if (!user) return null
  return (
    <div className="dashboard-layout">
      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`} id="dashboard-sidebar">
        <div className="sidebar-header">
          <Link to="/" className="sidebar-brand">
            <div className="sidebar-brand-icon">
              <FiFileText />
            </div>
            <div>
              <div className="sidebar-brand-name">RTI Assistant</div>
              <div className="sidebar-brand-sub">AI-Powered Drafting</div>
            </div>
          </Link>
          <button className="sidebar-close" onClick={() => setSidebarOpen(false)}>
            <FiX size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
              id={`sidebar-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-user-avatar">
              <FiUser size={18} />
            </div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user.name}</div>
              <div className="sidebar-user-email">{user.email}</div>
            </div>
          </div>
          <button className="sidebar-link sidebar-logout" onClick={handleLogout} id="sidebar-logout">
            <FiLogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <button
            className="topbar-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <FiMenu size={22} />
          </button>
          {title && <h1 className="topbar-title">{title}</h1>}
          <div className="topbar-right">
            <Link to="/create" className="btn-rti-primary btn-rti-sm" id="topbar-create-btn">
              <FiPlusCircle size={16} />
              Create New RTI
            </Link>
          </div>
        </div>
        <div className="dashboard-content">
          {children}
        </div>
      </main>
    </div>
  )
}

export default DashboardLayout
