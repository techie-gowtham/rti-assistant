import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout/DashboardLayout'
import { useDrafts } from '../context/DraftContext'
import { useToast } from '../context/ToastContext'
import { FiEdit3, FiCopy, FiDownload, FiCheck, FiAlertCircle, FiInfo } from 'react-icons/fi'
import { downloadDraftPDF } from '../utils/pdfGenerator'
import './DraftPreview.css'

function DraftPreview() {
  const { currentDraft } = useDrafts()
  const { showToast } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    if (!currentDraft) {
      navigate('/dashboard', { replace: true })
    }
  }, [currentDraft, navigate])

  if (!currentDraft) return null

  const draft = currentDraft

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Not specified'
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
  }

  const formatResponseType = (type) => {
    const map = {
      electronic: 'Electronic copy (email)',
      printed: 'Printed copy (by post)',
      inspection: 'Inspection of records',
      other: 'Other'
    }
    return map[type] || type
  }

  const qualityColor = (level) => {
    if (level === 'high') return 'success'
    if (level === 'good') return 'info'
    return 'warning'
  }

  const handleCopy = () => {
    const text = generatePlainText(draft)
    navigator.clipboard.writeText(text).then(() => {
      showToast('Draft copied to clipboard')
    }).catch(() => {
      showToast('Could not copy to clipboard', 'error')
    })
  }

  const handleDownload = () => {
    try {
      downloadDraftPDF(draft)
      showToast('Draft PDF downloaded successfully')
    } catch (err) {
      console.error('PDF generation error', err)
      showToast('Error generating PDF', 'error')
    }
  }

  const generatePlainText = (d) => {
    let text = `RTI APPLICATION DRAFT\n`
    text += `${'='.repeat(50)}\n\n`
    text += `APPLICANT DETAILS\n`
    text += `-----------------\n`
    text += `Name: ${d.applicantName || '[Your Name]'}\n`
    text += `Address: ${d.applicantAddress || '[Your Address]'}\n`
    text += `Email: ${d.applicantEmail || '[Your Email]'}\n\n`
    text += `TO\n--\n`
    text += `The Central Public Information Officer / Public Information Officer\n`
    text += `${d.publicAuthority}\n`
    if (d.department) text += `${d.department}\n`
    text += `\n`
    text += `SUBJECT\n-------\n`
    text += `Request for Information under the Right to Information Act, 2005\n\n`
    text += `INFORMATION REQUESTED\n`
    text += `---------------------\n`
    d.questions.forEach((q, i) => {
      text += `${i + 1}. ${q}\n\n`
    })
    text += `ADDITIONAL DETAILS\n`
    text += `------------------\n`
    if (d.timePeriod && (d.timePeriod.from || d.timePeriod.to)) {
      text += `Relevant period: ${formatDate(d.timePeriod.from)} to ${formatDate(d.timePeriod.to)}\n`
    }
    text += `Preferred mode of receiving information: ${formatResponseType(d.responseFormat)}\n\n`
    text += `DECLARATION\n`
    text += `-----------\n`
    text += `Kindly provide the requested information in accordance with the applicable provisions of the Right to Information Act, 2005.\n\n`
    text += `Date: ${new Date().toLocaleDateString('en-IN')}\n`
    text += `Signature: _______________\n`
    return text
  }

  return (
    <DashboardLayout title="Your RTI Application Draft">
      <div className="row g-4">
        {/* Main Draft Document */}
        <div className="col-lg-8">
          <div className="draft-document" id="draft-document">
            <div className="draft-doc-header">
              <h4>RTI Application Draft</h4>
              <span className="badge-rti badge-rti-success">Generated</span>
            </div>

            {/* Applicant Details */}
            <div className="draft-section">
              <h6 className="draft-section-title">Applicant Details</h6>
              <div className="draft-field">
                <span className="draft-field-label">Name:</span>
                <span>{draft.applicantName || '[Your Name]'}</span>
              </div>
              <div className="draft-field">
                <span className="draft-field-label">Address:</span>
                <span>{draft.applicantAddress || '[Your Address]'}</span>
              </div>
              <div className="draft-field">
                <span className="draft-field-label">Email:</span>
                <span>{draft.applicantEmail || '[Your Email]'}</span>
              </div>
            </div>

            {/* To */}
            <div className="draft-section">
              <h6 className="draft-section-title">To</h6>
              <p className="draft-text">
                The Central Public Information Officer / Public Information Officer<br />
                <strong>{draft.publicAuthority}</strong>
                {draft.department && <><br />{draft.department}</>}
              </p>
            </div>

            {/* Subject */}
            <div className="draft-section">
              <h6 className="draft-section-title">Subject</h6>
              <p className="draft-text">
                <strong>Request for Information under the Right to Information Act, 2005</strong>
              </p>
            </div>

            {/* Information Requested */}
            <div className="draft-section">
              <h6 className="draft-section-title">Information Requested</h6>
              <ol className="draft-questions">
                {draft.questions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ol>
            </div>

            {/* Additional Details */}
            <div className="draft-section">
              <h6 className="draft-section-title">Additional Details</h6>
              <div className="draft-field">
                <span className="draft-field-label">Relevant period:</span>
                <span>
                  {draft.timePeriod && draft.timePeriod.from
                    ? `${formatDate(draft.timePeriod.from)} to ${formatDate(draft.timePeriod.to)}`
                    : 'Not specified'}
                </span>
              </div>
              <div className="draft-field">
                <span className="draft-field-label">Preferred mode of receiving information:</span>
                <span>{formatResponseType(draft.responseFormat)}</span>
              </div>
            </div>

            {/* Declaration */}
            <div className="draft-section">
              <h6 className="draft-section-title">Declaration / Request</h6>
              <p className="draft-text">
                Kindly provide the requested information in accordance with the applicable provisions of the Right to Information Act, 2005.
              </p>
            </div>

            {/* Footer */}
            <div className="draft-doc-footer">
              <div className="draft-field">
                <span className="draft-field-label">Date:</span>
                <span>{new Date().toLocaleDateString('en-IN')}</span>
              </div>
              <div className="draft-field">
                <span className="draft-field-label">Signature:</span>
                <span>_______________</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quality Analysis Panel */}
        <div className="col-lg-4">
          <div className="quality-panel" id="quality-panel">
            <h5 className="quality-title">Draft Analysis</h5>

            <div className="quality-items">
              <div className="quality-item">
                <span className="quality-label">Clarity</span>
                <span className={`quality-value quality-${qualityColor(draft.quality?.clarity || 'good')}`}>
                  <span className={`status-dot status-dot-${qualityColor(draft.quality?.clarity || 'good')}`}></span>
                  {(draft.quality?.clarity || 'Good').charAt(0).toUpperCase() + (draft.quality?.clarity || 'good').slice(1)}
                </span>
              </div>
              <div className="quality-item">
                <span className="quality-label">Completeness</span>
                <span className={`quality-value quality-${qualityColor(draft.quality?.completeness || 'good')}`}>
                  <span className={`status-dot status-dot-${qualityColor(draft.quality?.completeness || 'good')}`}></span>
                  {(draft.quality?.completeness || 'Good').charAt(0).toUpperCase() + (draft.quality?.completeness || 'good').slice(1)}
                </span>
              </div>
              <div className="quality-item">
                <span className="quality-label">Relevance</span>
                <span className={`quality-value quality-${qualityColor(draft.quality?.relevance || 'high')}`}>
                  <span className={`status-dot status-dot-${qualityColor(draft.quality?.relevance || 'high')}`}></span>
                  {(draft.quality?.relevance || 'High').charAt(0).toUpperCase() + (draft.quality?.relevance || 'high').slice(1)}
                </span>
              </div>
              <div className="quality-item">
                <span className="quality-label">Review Required</span>
                <span className="quality-value quality-warning">
                  <span className="status-dot status-dot-warning"></span>
                  Yes
                </span>
              </div>
            </div>

            <div className="quality-note">
              <FiInfo size={16} />
              <p>Please review the generated draft carefully before using it. AI assists with drafting and does not provide a legal guarantee.</p>
            </div>

            <div className="quality-actions">
              <Link to={`/draft-editor/${draft.id}`} className="btn-rti-primary" style={{ width: '100%', justifyContent: 'center' }} id="btn-edit-draft">
                <FiEdit3 size={16} /> Edit Draft
              </Link>
              <button className="btn-rti-secondary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleCopy} id="btn-copy-draft">
                <FiCopy size={16} /> Copy
              </button>
              <button className="btn-rti-secondary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleDownload} id="btn-download-draft">
                <FiDownload size={16} /> Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default DraftPreview
