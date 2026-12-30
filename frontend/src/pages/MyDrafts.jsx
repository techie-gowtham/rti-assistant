import { useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout/DashboardLayout'
import { useDrafts } from '../context/DraftContext'
import { useToast } from '../context/ToastContext'
import {
  FiFileText, FiPlusCircle, FiArrowRight, FiTrash2, FiEdit3,
  FiDownload, FiSearch, FiCalendar
} from 'react-icons/fi'
import { downloadDraftPDF } from '../utils/pdfGenerator'
import './MyDrafts.css'

function MyDrafts() {
  const { drafts, deleteDraft, setCurrentDraft } = useDrafts()
  const { showToast } = useToast()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const filteredDrafts = drafts.filter(d => {
    const matchSearch = d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        d.publicAuthority.toLowerCase().includes(searchTerm.toLowerCase())
    const matchStatus = filterStatus === 'all' || d.status === filterStatus
    return matchSearch && matchStatus
  })

  const formatDate = (dateStr) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  const handleDelete = (id) => {
    deleteDraft(id)
    setDeleteConfirm(null)
    showToast('Draft deleted')
  }

  const handleView = (draft) => {
    setCurrentDraft(draft)
  }

  return (
    <DashboardLayout title="My Drafts">
      {/* Filters */}
      <div className="drafts-filters" id="drafts-filters">
        <div className="drafts-search">
          <FiSearch className="search-icon" />
          <input
            type="text"
            className="input-rti"
            placeholder="Search drafts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            id="drafts-search-input"
          />
        </div>
        <div className="drafts-filter-tabs">
          {[
            { value: 'all', label: 'All' },
            { value: 'completed', label: 'Completed' },
            { value: 'draft', label: 'Saved' }
          ].map(tab => (
            <button
              key={tab.value}
              className={`filter-tab ${filterStatus === tab.value ? 'active' : ''}`}
              onClick={() => setFilterStatus(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Drafts List */}
      {filteredDrafts.length === 0 ? (
        <div className="drafts-empty" id="drafts-empty">
          <FiFileText size={48} />
          <h4>
            {searchTerm || filterStatus !== 'all' ? 'No matching drafts found.' : 'No drafts yet.'}
          </h4>
          <p>
            {searchTerm || filterStatus !== 'all'
              ? 'Try adjusting your search or filter.'
              : 'Your RTI drafts will appear here once you create one.'}
          </p>
          {!searchTerm && filterStatus === 'all' && (
            <Link to="/create" className="btn-rti-primary">
              Create Your First RTI <FiArrowRight />
            </Link>
          )}
        </div>
      ) : (
        <div className="drafts-grid" id="drafts-grid">
          {filteredDrafts.map(draft => (
            <div key={draft.id} className="draft-card">
              <div className="draft-card-header">
                <h5 className="draft-card-title">{draft.title}</h5>
                <span className={`badge-rti ${draft.status === 'completed' ? 'badge-rti-success' : 'badge-rti-warning'}`}>
                  {draft.status === 'completed' ? 'Completed' : 'Draft'}
                </span>
              </div>
              <p className="draft-card-authority">{draft.publicAuthority}</p>
              <p className="draft-card-requirement">{draft.requirement.slice(0, 120)}...</p>
              <div className="draft-card-meta">
                <span><FiCalendar size={13} /> {formatDate(draft.createdAt)}</span>
                <span>{draft.questions?.length || 0} questions</span>
              </div>
              <div className="draft-card-actions">
                <Link
                  to={`/draft-editor/${draft.id}`}
                  className="btn-rti-secondary btn-rti-sm"
                  onClick={() => handleView(draft)}
                >
                  <FiEdit3 size={14} /> Edit
                </Link>
                <button
                  className="btn-rti-secondary btn-rti-sm"
                  onClick={() => {
                    try {
                      downloadDraftPDF(draft)
                      showToast('Draft PDF downloaded')
                    } catch (e) {
                      showToast('Error downloading PDF', 'error')
                    }
                  }}
                  title="Download PDF"
                >
                  <FiDownload size={14} /> PDF
                </button>
                {deleteConfirm === draft.id ? (
                  <div className="delete-confirm">
                    <span>Delete?</span>
                    <button className="confirm-yes" onClick={() => handleDelete(draft.id)}>Yes</button>
                    <button className="confirm-no" onClick={() => setDeleteConfirm(null)}>No</button>
                  </div>
                ) : (
                  <button
                    className="draft-delete-btn"
                    onClick={() => setDeleteConfirm(draft.id)}
                    title="Delete draft"
                  >
                    <FiTrash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}

export default MyDrafts
