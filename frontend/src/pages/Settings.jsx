import { useState, useEffect } from 'react'
import DashboardLayout from '../components/DashboardLayout/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { FiSave, FiUser, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import './Settings.css'

function Settings() {
  const { user, updateProfile } = useAuth()
  const { showToast } = useToast()

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    address: user?.address || '',
    phone: user?.phone || ''
  })

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        address: user.address || '',
        phone: user.phone || ''
      })
    }
  }, [user])

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = (e) => {
    e.preventDefault()
    updateProfile(formData)
    showToast('Profile updated successfully')
  }

  return (
    <DashboardLayout title="Settings">
      <div className="row g-4">
        <div className="col-lg-8">
          {/* Profile Section */}
          <div className="settings-card" id="settings-profile">
            <h5 className="settings-card-title">Profile Information</h5>
            <p className="settings-card-subtitle">Update your personal details. This information will be used in your RTI application drafts.</p>

            <form onSubmit={handleSave}>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="form-group-rti">
                    <label className="form-label-rti"><FiUser size={14} /> Full Name</label>
                    <input
                      type="text"
                      className="input-rti"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      id="settings-name"
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group-rti">
                    <label className="form-label-rti"><FiMail size={14} /> Email Address</label>
                    <input
                      type="email"
                      className="input-rti"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      id="settings-email"
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group-rti">
                    <label className="form-label-rti"><FiPhone size={14} /> Phone Number</label>
                    <input
                      type="tel"
                      className="input-rti"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      id="settings-phone"
                    />
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-group-rti">
                    <label className="form-label-rti"><FiMapPin size={14} /> Address</label>
                    <textarea
                      className="textarea-rti"
                      value={formData.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      rows={3}
                      id="settings-address"
                    />
                  </div>
                </div>
              </div>

              <div className="settings-actions">
                <button type="submit" className="btn-rti-primary" id="settings-save">
                  <FiSave size={14} /> Save Changes
                </button>
              </div>
            </form>
          </div>

          {/* Preferences */}
          <div className="settings-card mt-4" id="settings-preferences">
            <h5 className="settings-card-title">Preferences</h5>
            <p className="settings-card-subtitle">Customize your experience.</p>

            <div className="pref-item">
              <div>
                <strong>Default Response Format</strong>
                <span>Set the default response format for new RTI applications</span>
              </div>
              <select className="select-rti" style={{ maxWidth: 200 }}>
                <option value="electronic">Electronic Copy</option>
                <option value="printed">Printed Copy</option>
                <option value="inspection">Inspection</option>
              </select>
            </div>

            <div className="pref-item">
              <div>
                <strong>Auto-save Drafts</strong>
                <span>Automatically save drafts while editing</span>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="pref-item">
              <div>
                <strong>Show Tips</strong>
                <span>Display helpful tips while creating applications</span>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          <div className="settings-card">
            <h5 className="settings-card-title">Account</h5>
            <div className="account-info">
              <div className="account-avatar">
                <FiUser size={28} />
              </div>
              <div>
                <strong>{user?.name || 'User'}</strong>
                <span>{user?.email || ''}</span>
              </div>
            </div>
            <div className="account-detail">
              <span>Member since</span>
              <span>{user?.joinedDate ? new Date(user.joinedDate).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : 'June 2026'}</span>
            </div>
          </div>

          <div className="settings-card mt-4">
            <h5 className="settings-card-title">About</h5>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              RTI Assistant is an AI-based RTI application drafting tool developed as a final-year engineering project.
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>Version 1.0.0</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Settings
