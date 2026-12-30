import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout/DashboardLayout'
import { useDrafts } from '../context/DraftContext'
import { useToast } from '../context/ToastContext'
import { FiSave, FiCopy, FiDownload, FiPlus, FiTrash2, FiEye } from 'react-icons/fi'
import { downloadDraftPDF } from '../utils/pdfGenerator'
import './DraftPreview.css'

function DraftEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { currentDraft, getDraft, updateDraft, setCurrentDraft } = useDrafts()
  const { showToast } = useToast()

  const draft = id ? getDraft(id) : currentDraft

  const [formData, setFormData] = useState(null)

  useEffect(() => {
    if (draft) {
      setFormData({
        applicantName: draft.applicantName || '',
        applicantAddress: draft.applicantAddress || '',
        applicantEmail: draft.applicantEmail || '',
        publicAuthority: draft.publicAuthority || '',
        department: draft.department || '',
        timePeriodFrom: draft.timePeriod?.from || '',
        timePeriodTo: draft.timePeriod?.to || '',
        responseFormat: draft.responseFormat || 'electronic',
        questions: [...(draft.questions || [])]
      })
    } else {
      navigate('/my-drafts', { replace: true })
    }
  }, [draft])

  if (!formData || !draft) return null

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const updateQuestion = (index, value) => {
    const updated = [...formData.questions]
    updated[index] = value
    setFormData(prev => ({ ...prev, questions: updated }))
  }

  const addQuestion = () => {
    setFormData(prev => ({ ...prev, questions: [...prev.questions, ''] }))
  }

  const removeQuestion = (index) => {
    if (formData.questions.length <= 1) return
    const updated = formData.questions.filter((_, i) => i !== index)
    setFormData(prev => ({ ...prev, questions: updated }))
  }

  const handleSave = () => {
    updateDraft(draft.id, {
      applicantName: formData.applicantName,
      applicantAddress: formData.applicantAddress,
      applicantEmail: formData.applicantEmail,
      publicAuthority: formData.publicAuthority,
      department: formData.department,
      timePeriod: { from: formData.timePeriodFrom, to: formData.timePeriodTo },
      responseFormat: formData.responseFormat,
      questions: formData.questions.filter(q => q.trim())
    })
    showToast('Draft saved successfully')
  }

  const handleCopy = () => {
    const text = generatePlainText()
    navigator.clipboard.writeText(text).then(() => {
      showToast('Draft copied to clipboard')
    }).catch(() => showToast('Could not copy', 'error'))
  }

  const handleDownload = () => {
    try {
      const activeDraft = {
        ...draft,
        applicantName: formData.applicantName,
        applicantAddress: formData.applicantAddress,
        applicantEmail: formData.applicantEmail,
        publicAuthority: formData.publicAuthority,
        department: formData.department,
        timePeriod: { from: formData.timePeriodFrom, to: formData.timePeriodTo },
        responseFormat: formData.responseFormat,
        questions: formData.questions.filter(q => q.trim())
      }
      downloadDraftPDF(activeDraft)
      showToast('Draft PDF downloaded successfully')
    } catch (err) {
      console.error('PDF error', err)
      showToast('Error generating PDF', 'error')
    }
  }

  const handlePreview = () => {
    // Save first, then navigate to preview
    handleSave()
    setCurrentDraft(getDraft(draft.id) || draft)
    navigate('/draft-preview')
  }

  const generatePlainText = () => {
    let text = `RTI APPLICATION DRAFT\n${'='.repeat(50)}\n\n`
    text += `APPLICANT DETAILS\nName: ${formData.applicantName}\nAddress: ${formData.applicantAddress}\nEmail: ${formData.applicantEmail}\n\n`
    text += `TO\nThe CPIO/PIO\n${formData.publicAuthority}\n${formData.department}\n\n`
    text += `SUBJECT\nRequest for Information under RTI Act, 2005\n\n`
    text += `INFORMATION REQUESTED\n`
    formData.questions.forEach((q, i) => { text += `${i + 1}. ${q}\n\n` })
    if (formData.timePeriodFrom || formData.timePeriodTo) {
      text += `PERIOD: ${formData.timePeriodFrom || ''} to ${formData.timePeriodTo || ''}\n`
    }
    text += `RESPONSE FORMAT: ${formData.responseFormat}\n\n`
    text += `Kindly provide the requested information in accordance with the RTI Act, 2005.\n`
    return text
  }

  return (
    <DashboardLayout title="Edit Draft">
      {/* Toolbar */}
      <div className="editor-toolbar" id="editor-toolbar">
        <button className="btn-rti-primary btn-rti-sm" onClick={handleSave} id="btn-save">
          <FiSave size={14} /> Save Draft
        </button>
        <button className="btn-rti-secondary btn-rti-sm" onClick={handlePreview} id="btn-preview">
          <FiEye size={14} /> Preview
        </button>
        <button className="btn-rti-secondary btn-rti-sm" onClick={handleCopy} id="btn-copy">
          <FiCopy size={14} /> Copy
        </button>
        <button className="btn-rti-secondary btn-rti-sm" onClick={handleDownload} id="btn-download">
          <FiDownload size={14} /> Download PDF
        </button>
      </div>

      <div className="editor-document">
        {/* Applicant Details */}
        <div className="editor-section">
          <h6 className="editor-section-title">Applicant Details</h6>
          <div className="row g-3">
            <div className="col-md-6">
              <div className="editor-field">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.applicantName}
                  onChange={(e) => updateField('applicantName', e.target.value)}
                  placeholder="Your full name"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="editor-field">
                <label>Email</label>
                <input
                  type="email"
                  value={formData.applicantEmail}
                  onChange={(e) => updateField('applicantEmail', e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div className="col-12">
              <div className="editor-field">
                <label>Address</label>
                <textarea
                  value={formData.applicantAddress}
                  onChange={(e) => updateField('applicantAddress', e.target.value)}
                  placeholder="Your complete address"
                  rows={2}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="divider-rti"></div>

        {/* Authority Details */}
        <div className="editor-section">
          <h6 className="editor-section-title">To</h6>
          <p className="draft-text" style={{ marginBottom: 12 }}>The Central Public Information Officer / Public Information Officer</p>
          <div className="row g-3">
            <div className="col-md-6">
              <div className="editor-field">
                <label>Public Authority</label>
                <input
                  type="text"
                  value={formData.publicAuthority}
                  onChange={(e) => updateField('publicAuthority', e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="editor-field">
                <label>Department</label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) => updateField('department', e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="divider-rti"></div>

        {/* Information Requested */}
        <div className="editor-section">
          <h6 className="editor-section-title">Information Requested</h6>
          {formData.questions.map((q, i) => (
            <div key={i} className="question-item">
              <div className="question-number">{i + 1}</div>
              <textarea
                value={q}
                onChange={(e) => updateQuestion(i, e.target.value)}
                rows={2}
                placeholder="Enter your information request..."
              />
              {formData.questions.length > 1 && (
                <button className="question-remove" onClick={() => removeQuestion(i)} title="Remove question">
                  <FiTrash2 size={16} />
                </button>
              )}
            </div>
          ))}
          <button className="add-question-btn" onClick={addQuestion}>
            <FiPlus size={16} /> Add Another Question
          </button>
        </div>

        <div className="divider-rti"></div>

        {/* Additional Details */}
        <div className="editor-section">
          <h6 className="editor-section-title">Additional Details</h6>
          <div className="row g-3">
            <div className="col-md-4">
              <div className="editor-field">
                <label>Period From</label>
                <input
                  type="date"
                  value={formData.timePeriodFrom}
                  onChange={(e) => updateField('timePeriodFrom', e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-4">
              <div className="editor-field">
                <label>Period To</label>
                <input
                  type="date"
                  value={formData.timePeriodTo}
                  onChange={(e) => updateField('timePeriodTo', e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-4">
              <div className="editor-field">
                <label>Response Format</label>
                <select
                  value={formData.responseFormat}
                  onChange={(e) => updateField('responseFormat', e.target.value)}
                  style={{ padding: '10px 14px', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', width: '100%', fontFamily: 'var(--font-family)', fontSize: 'var(--font-size-sm)' }}
                >
                  <option value="electronic">Electronic Copy</option>
                  <option value="printed">Printed Copy</option>
                  <option value="inspection">Inspection</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="divider-rti"></div>

        {/* Declaration */}
        <div className="editor-section">
          <h6 className="editor-section-title">Declaration</h6>
          <p className="draft-text">
            Kindly provide the requested information in accordance with the applicable provisions of the Right to Information Act, 2005.
          </p>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default DraftEditor
