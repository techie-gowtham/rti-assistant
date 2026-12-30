import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDrafts } from '../context/DraftContext'
import { FiCheck, FiCpu, FiArrowRight, FiFileText } from 'react-icons/fi'
import { apiGenerateDraft } from '../utils/api'
import './AIProcessing.css'

const PROCESSING_STEPS = [
  { label: 'Reading your request', duration: 1200 },
  { label: 'Identifying important details', duration: 1500 },
  { label: 'Structuring information', duration: 1300 },
  { label: 'Preparing your RTI draft', duration: 1000 }
]

function generateMockDraft(formData) {
  const requirement = formData.requirement || ''
  const words = requirement.split(' ')

  // Generate structured questions from the requirement
  const questions = []

  if (requirement.toLowerCase().includes('how many') || requirement.toLowerCase().includes('number')) {
    questions.push(`Total number/count of the items or activities mentioned in the request for the specified period.`)
  }
  if (requirement.toLowerCase().includes('spent') || requirement.toLowerCase().includes('budget') || requirement.toLowerCase().includes('cost') || requirement.toLowerCase().includes('expenditure')) {
    questions.push(`Total expenditure incurred on the said activity/project during the relevant period, including a breakup if available.`)
  }
  if (requirement.toLowerCase().includes('contractor') || requirement.toLowerCase().includes('company')) {
    questions.push(`Details of the contractor(s) or agency(ies) involved, including contract value and scope of work.`)
  }
  if (requirement.toLowerCase().includes('status') || requirement.toLowerCase().includes('progress')) {
    questions.push(`Current status and progress of the project/activity as of the date of this application.`)
  }
  if (requirement.toLowerCase().includes('when') || requirement.toLowerCase().includes('date') || requirement.toLowerCase().includes('timeline')) {
    questions.push(`Timeline and key dates related to the commencement and expected completion of the activity/project.`)
  }

  // Always add at least 3 questions
  if (questions.length < 2) {
    questions.push(`Details and records pertaining to: "${requirement.slice(0, 100)}${requirement.length > 100 ? '...' : ''}"`)
  }
  if (questions.length < 3) {
    questions.push(`Any relevant correspondence, orders, or documents related to the above matter for the specified period.`)
  }
  if (questions.length < 3) {
    questions.push(`Copies of relevant documents, approvals, or notifications pertaining to the above request.`)
  }

  const title = words.slice(0, 6).join(' ').replace(/^I want to know /i, '').replace(/^I need to know /i, '') || 'RTI Application Draft'
  const capitalizedTitle = title.charAt(0).toUpperCase() + title.slice(1)

  return {
    title: capitalizedTitle,
    requirement: formData.requirement,
    publicAuthority: formData.publicAuthority || 'Concerned Public Authority',
    department: formData.department || '',
    timePeriod: {
      from: formData.timePeriodFrom || '',
      to: formData.timePeriodTo || ''
    },
    responseFormat: formData.responseFormat || 'electronic',
    applicantName: formData.applicantName || '[Your Name]',
    applicantAddress: formData.applicantAddress || '[Your Address]',
    applicantEmail: formData.applicantEmail || '[Your Email]',
    questions,
    quality: {
      clarity: questions.length >= 3 ? 'high' : 'good',
      completeness: formData.publicAuthority && formData.department ? 'high' : 'good',
      relevance: 'high'
    }
  }
}

function AIProcessing() {
  const [currentStep, setCurrentStep] = useState(-1)
  const [completedSteps, setCompletedSteps] = useState([])
  const [isComplete, setIsComplete] = useState(false)
  const [progress, setProgress] = useState(0)
  const navigate = useNavigate()
  const { addDraft, setCurrentDraft } = useDrafts()

  useEffect(() => {
    const formDataStr = sessionStorage.getItem('rti_form_data')
    if (!formDataStr) {
      navigate('/create', { replace: true })
      return
    }

    let totalTime = 0
    const timers = []

    // Start each step sequentially
    PROCESSING_STEPS.forEach((step, index) => {
      // Activate step
      timers.push(setTimeout(() => {
        setCurrentStep(index)
        setProgress(((index) / PROCESSING_STEPS.length) * 100)
      }, totalTime))

      totalTime += step.duration

      // Complete step
      timers.push(setTimeout(() => {
        setCompletedSteps(prev => [...prev, index])
        setProgress(((index + 1) / PROCESSING_STEPS.length) * 100)
      }, totalTime))
    })

    // All complete
    timers.push(setTimeout(async () => {
      setIsComplete(true)
      setProgress(100)

      // Generate draft
      const formData = JSON.parse(formDataStr)
      let draftData = await apiGenerateDraft(formData)
      if (!draftData) {
        draftData = generateMockDraft(formData)
      }
      const newDraft = addDraft(draftData)
      setCurrentDraft(newDraft)
      sessionStorage.removeItem('rti_form_data')
    }, totalTime + 500))

    return () => timers.forEach(clearTimeout)
  }, [])

  const handleReview = () => {
    navigate('/draft-preview', { replace: true })
  }

  return (
    <div className="processing-page">
      <div className="processing-container">
        <div className="processing-card">
          {!isComplete ? (
            <>
              <div className="processing-spinner-wrap">
                <div className="processing-spinner"></div>
                <FiCpu size={28} className="processing-cpu-icon" />
              </div>
              <h2>Understanding your requirement...</h2>
              <p>Our AI is analyzing your input and preparing a structured draft.</p>

              {/* Progress Bar */}
              <div className="processing-progress">
                <div className="processing-progress-bar" style={{ width: `${progress}%` }}></div>
              </div>

              {/* Steps */}
              <div className="processing-steps">
                {PROCESSING_STEPS.map((step, i) => (
                  <div
                    key={i}
                    className={`processing-step-item ${currentStep >= i ? 'active' : ''} ${completedSteps.includes(i) ? 'completed' : ''}`}
                  >
                    <div className="step-check">
                      {completedSteps.includes(i) ? (
                        <FiCheck size={14} />
                      ) : currentStep === i ? (
                        <div className="spinner-rti spinner-rti-sm"></div>
                      ) : (
                        <span className="step-dot"></span>
                      )}
                    </div>
                    <span>{step.label}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="processing-complete">
              <div className="complete-icon checkmark-enter">
                <FiFileText size={32} />
              </div>
              <h2>Your draft is ready.</h2>
              <p>We've organized your requirement into a structured RTI application draft. Review it and make any changes you need.</p>
              <button className="btn-rti-primary btn-rti-lg" onClick={handleReview} id="btn-review-draft">
                Review Draft <FiArrowRight />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AIProcessing
