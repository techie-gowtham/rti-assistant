import { Link } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { useDrafts } from '../context/DraftContext'
import { FiFileText, FiPlusCircle, FiCalendar, FiCheckCircle, FiSave, FiArrowRight, FiClock } from 'react-icons/fi'
import './Dashboard.css'

function Dashboard() {
  const { user } = useAuth()
  const { drafts, stats } = useDrafts()

  const recentDrafts = drafts.slice(0, 5)

  const formatDate = (dateStr) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  return (
    <DashboardLayout title="Dashboard">
      {/* Welcome */}
      <div className="dash-welcome" id="dash-welcome">
        <div>
          <h2>Welcome back{user ? `, ${user.name.split(' ')[0]}` : ''}</h2>
          <p>What information would you like to ask for today?</p>
        </div>
        <Link to="/create" className="btn-rti-primary" id="dash-create-btn">
          <FiPlusCircle size={18} /> Create New RTI
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-4" id="dash-stats">
        {[
          { icon: <FiFileText />, label: 'Total Drafts', value: stats.total, color: 'primary' },
          { icon: <FiCalendar />, label: 'Drafts This Month', value: stats.thisMonth, color: 'info' },
          { icon: <FiCheckCircle />, label: 'Completed Drafts', value: stats.completed, color: 'success' },
          { icon: <FiSave />, label: 'Saved Drafts', value: stats.saved, color: 'warning' }
        ].map((stat, i) => (
          <div key={i} className="col-lg-3 col-md-6 col-6">
            <div className={`stat-card stat-card-${stat.color}`}>
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="row g-4 mb-4">
        <div className="col-lg-8">
          <div className="card-rti-flat dash-card">
            <h5 className="dash-card-title">Recent Drafts</h5>
            {recentDrafts.length === 0 ? (
              <div className="empty-state">
                <FiFileText size={40} />
                <h6>No drafts yet.</h6>
                <p>Your RTI drafts will appear here once you create one.</p>
                <Link to="/create" className="btn-rti-primary btn-rti-sm">
                  Create Your First RTI <FiArrowRight />
                </Link>
              </div>
            ) : (
              <div className="drafts-table-wrapper">
                <table className="drafts-table" id="recent-drafts-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Authority</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentDrafts.map(draft => (
                      <tr key={draft.id}>
                        <td className="draft-title-cell">{draft.title}</td>
                        <td className="draft-authority-cell">{draft.publicAuthority}</td>
                        <td>{formatDate(draft.createdAt)}</td>
                        <td>
                          <span className={`badge-rti ${draft.status === 'completed' ? 'badge-rti-success' : 'badge-rti-warning'}`}>
                            {draft.status === 'completed' ? 'Completed' : 'Draft'}
                          </span>
                        </td>
                        <td>
                          <Link to={`/draft-editor/${draft.id}`} className="btn-rti-secondary btn-rti-sm" style={{ padding: '6px 14px', fontSize: '12px' }}>
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {recentDrafts.length > 0 && (
              <div className="text-center mt-3">
                <Link to="/my-drafts" className="view-all-link">
                  View All Drafts <FiArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card-rti-flat dash-card">
            <h5 className="dash-card-title">Quick Start</h5>
            <div className="quick-actions">
              <Link to="/create" className="quick-action-item">
                <FiPlusCircle />
                <div>
                  <strong>New RTI Application</strong>
                  <span>Start drafting a new application</span>
                </div>
              </Link>
              <Link to="/my-drafts" className="quick-action-item">
                <FiFileText />
                <div>
                  <strong>My Drafts</strong>
                  <span>View and manage saved drafts</span>
                </div>
              </Link>
              <Link to="/guidelines" className="quick-action-item">
                <FiCheckCircle />
                <div>
                  <strong>RTI Guidelines</strong>
                  <span>Learn about the RTI process</span>
                </div>
              </Link>
              <Link to="/help" className="quick-action-item">
                <FiClock />
                <div>
                  <strong>Help & Guidance</strong>
                  <span>How to use this assistant</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard
