import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { useDrafts } from '../context/DraftContext'
import { FiArrowRight, FiArrowLeft, FiCheck, FiCpu } from 'react-icons/fi'
import './CreateRTI.css'

const AUTHORITIES = [
  'Select Public Authority',
  'Municipal Corporation',
  'District Collector Office',
  'Block Development Office',
  'Public Works Department',
  'Revenue Department',
  'Education Department',
  'Health Department',
  'Water Supply Board',
  'Electricity Distribution Company',
  'Police Department',
  'Transport Department',
  'Other (Specify below)'
]

function CreateRTI() {
  const location = useLocation()
  const { user } = useAuth()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    requirement: location.state?.requirement || '',
    publicAuthority: '',
    department: '',
    timePeriodFrom: '',
    timePeriodTo: '',
    responseFormat: 'electronic',
    applicantName: user?.name || '',
    applicantAddress: user?.address || '',
    applicantEmail: user?.email || ''
  })
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()
  const { setCurrentDraft } = useDrafts()

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        applicantName: prev.applicantName || user.name || '',
        applicantEmail: prev.applicantEmail || user.email || '',
        applicantAddress: prev.applicantAddress || user.address || ''
      }))
    }
  }, [user])

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateStep1 = () => {
    const errs = {}
    if (!formData.requirement.trim() || formData.requirement.trim().length < 20) {
      errs.requirement = 'Please describe what information you\'re looking for (at least 20 characters).'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const validateStep2 = () => {
    const errs = {}
    if (!formData.publicAuthority || formData.publicAuthority === 'Select Public Authority') {
      errs.publicAuthority = 'Please select a public authority.'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return
    if (step === 2 && !validateStep2()) return
    if (step === 2) {
      // Save form data and go to AI processing
      sessionStorage.setItem('rti_form_data', JSON.stringify(formData))
      navigate('/processing')
      return
    }
    setStep(step + 1)
  }

  const handleBack = () => {
    setStep(step - 1)
  }

  const charCount = formData.requirement.length
  const maxChars = 2000

  return (
    <DashboardLayout title="Create RTI Application">
      {/* Progress Steps */}
      <div className="create-progress" id="create-progress">
        {[
          { num: 1, label: 'Requirement' },
          { num: 2, label: 'Details' },
          { num: 3, label: 'AI Draft' },
          { num: 4, label: 'Review' },
          { num: 5, label: 'Export' }
        ].map((s, i) => (
          <div key={i} className={`progress-step ${step >= s.num ? 'active' : ''} ${step > s.num ? 'completed' : ''}`}>
            <div className="progress-step-number">
              {step > s.num ? <FiCheck size={14} /> : s.num < 10 ? `0${s.num}` : s.num}
            </div>
            <span className="progress-step-label">{s.label}</span>
            {i < 4 && <div className="progress-step-line" />}
          </div>
        ))}
      </div>

      {/* Step 1: Requirement */}
      {step === 1 && (
        <div className="create-step-content" id="step-1">
          <div className="create-step-card">
            <h3>What information are you looking for?</h3>
            <p className="create-step-subtitle">
              Don't worry about perfect wording. Explain it in your own words.
            </p>

            <div className="form-group-rti">
              <textarea
                className={`textarea-rti create-textarea ${errors.requirement ? 'input-error' : ''}`}
                placeholder='Example: I want to know how many streetlights were installed in my area during the last two years and how much was spent on the work.'
                value={formData.requirement}
                onChange={(e) => updateField('requirement', e.target.value.slice(0, maxChars))}
                rows={6}
                id="input-requirement"
              />
              <div className="textarea-footer">
                {errors.requirement && <span className="error-text">{errors.requirement}</span>}
                <span className="char-count">{charCount} / {maxChars}</span>
              </div>
            </div>

            <div className="create-tips">
              <h6>Tips for a clear request:</h6>
              <ul>
                <li>Be specific about what information you need</li>
                <li>Mention relevant time periods if applicable</li>
                <li>Include names of places, departments, or projects if known</li>
                <li>Don't worry about formal language — just be clear</li>
              </ul>
            </div>

            <div className="create-actions">
              <div></div>
              <button className="btn-rti-primary" onClick={handleNext} id="btn-step1-next">
                Continue <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Details */}
      {step === 2 && (
        <div className="create-step-content" id="step-2">
          <div className="create-step-card">
            <h3>Application Details</h3>
            <p className="create-step-subtitle">
              Provide additional details to help generate a more accurate draft.
            </p>

            <div className="row g-4">
              <div className="col-md-6">
                <div className="form-group-rti">
                  <label className="form-label-rti">Public Authority *</label>
                  <select
                    className={`select-rti ${errors.publicAuthority ? 'input-error' : ''}`}
                    value={formData.publicAuthority}
                    onChange={(e) => updateField('publicAuthority', e.target.value)}
                    id="input-authority"
                  >
                    {AUTHORITIES.map((auth, i) => (
                      <option key={i} value={auth}>{auth}</option>
                    ))}
                  </select>
                  {errors.publicAuthority && <span className="error-text">{errors.publicAuthority}</span>}
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-group-rti">
                  <label className="form-label-rti">Department</label>
                  <input
                    type="text"
                    className="input-rti"
                    placeholder="e.g. Public Works Department"
                    value={formData.department}
                    onChange={(e) => updateField('department', e.target.value)}
                    id="input-department"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-group-rti">
                  <label className="form-label-rti">Relevant Time Period — From</label>
                  <input
                    type="date"
                    className="input-rti"
                    value={formData.timePeriodFrom}
                    onChange={(e) => updateField('timePeriodFrom', e.target.value)}
                    id="input-date-from"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-group-rti">
                  <label className="form-label-rti">Relevant Time Period — To</label>
                  <input
                    type="date"
                    className="input-rti"
                    value={formData.timePeriodTo}
                    onChange={(e) => updateField('timePeriodTo', e.target.value)}
                    id="input-date-to"
                  />
                </div>
              </div>

              <div className="col-12">
                <div className="form-group-rti">
                  <label className="form-label-rti">Preferred Response Format</label>
                  <div className="format-options">
                    {[
                      { value: 'electronic', label: 'Electronic Copy', desc: 'Receive via email' },
                      { value: 'printed', label: 'Printed Copy', desc: 'Physical copy by post' },
                      { value: 'inspection', label: 'Inspection of Records', desc: 'Visit and inspect' },
                      { value: 'other', label: 'Other', desc: 'Specify separately' }
                    ].map(opt => (
                      <label
                        key={opt.value}
                        className={`format-option ${formData.responseFormat === opt.value ? 'selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="responseFormat"
                          value={opt.value}
                          checked={formData.responseFormat === opt.value}
                          onChange={(e) => updateField('responseFormat', e.target.value)}
                        />
                        <div>
                          <strong>{opt.label}</strong>
                          <span>{opt.desc}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="divider-rti"></div>

            <h5>Applicant Information</h5>
            <p className="create-step-subtitle">This will be included in the generated draft.</p>

            <div className="row g-4">
              <div className="col-md-6">
                <div className="form-group-rti">
                  <label className="form-label-rti">Full Name</label>
                  <input
                    type="text"
                    className="input-rti"
                    placeholder="Your full name"
                    value={formData.applicantName}
                    onChange={(e) => updateField('applicantName', e.target.value)}
                    id="input-applicant-name"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group-rti">
                  <label className="form-label-rti">Email Address</label>
                  <input
                    type="email"
                    className="input-rti"
                    placeholder="you@example.com"
                    value={formData.applicantEmail}
                    onChange={(e) => updateField('applicantEmail', e.target.value)}
                    id="input-applicant-email"
                  />
                </div>
              </div>
              <div className="col-12">
                <div className="form-group-rti">
                  <label className="form-label-rti">Address</label>
                  <textarea
                    className="textarea-rti"
                    placeholder="Your complete address"
                    value={formData.applicantAddress}
                    onChange={(e) => updateField('applicantAddress', e.target.value)}
                    rows={3}
                    id="input-applicant-address"
                  />
                </div>
              </div>
            </div>

            <div className="create-actions">
              <button className="btn-rti-secondary" onClick={handleBack} id="btn-step2-back">
                <FiArrowLeft /> Back
              </button>
              <button className="btn-rti-primary" onClick={handleNext} id="btn-step2-generate">
                <FiCpu /> Generate RTI Draft <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}

export default CreateRTI
