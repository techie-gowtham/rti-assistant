import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'
import { RevealSection } from '../hooks/useScrollReveal'
import {
  FiHelpCircle, FiEdit3, FiSearch, FiFileText, FiCpu,
  FiDownload, FiEye, FiArrowRight, FiCheckCircle, FiMail
} from 'react-icons/fi'
import './Help.css'

const STEPS = [
  {
    icon: <FiEdit3 />,
    title: 'Step 1: Describe Your Requirement',
    desc: 'Go to "Create New RTI" and explain what information you\'re looking for in your own words. You don\'t need to use legal language or know the exact format.'
  },
  {
    icon: <FiSearch />,
    title: 'Step 2: Provide Details',
    desc: 'Select the public authority, department, and relevant time period. Choose your preferred response format (electronic copy, printed copy, etc.).'
  },
  {
    icon: <FiCpu />,
    title: 'Step 3: AI Generates Your Draft',
    desc: 'Our AI assistant analyzes your requirement, identifies key details, and generates a structured RTI application draft with clear information-seeking questions.'
  },
  {
    icon: <FiEye />,
    title: 'Step 4: Review the Draft',
    desc: 'Review the generated draft carefully. Check the clarity score, completeness indicator, and relevance rating on the quality panel.'
  },
  {
    icon: <FiEdit3 />,
    title: 'Step 5: Edit If Needed',
    desc: 'Use the draft editor to modify questions, add new ones, remove irrelevant ones, or update applicant and authority details.'
  },
  {
    icon: <FiDownload />,
    title: 'Step 6: Copy or Download PDF',
    desc: 'Once satisfied with the draft, copy it to your clipboard or download it as a formal PDF document. You can also save it to your drafts for later access.'
  }
]

const FAQS = [
  { q: 'Is this an official government website?', a: 'No. This is an AI-assisted drafting tool developed as a final-year engineering project. It is not affiliated with any government body.' },
  { q: 'Does this guarantee my RTI will be approved?', a: 'No. This tool helps you draft a structured RTI application. The actual processing and response is handled by the concerned public authority as per the RTI Act.' },
  { q: 'Is my data stored securely?', a: 'In the current prototype, all data is stored locally in your browser using localStorage. No data is sent to external servers unless a backend is connected.' },
  { q: 'Can I edit my draft after generating it?', a: 'Yes. You can fully edit all sections of the generated draft, add or remove questions, and update all details before copying or downloading.' },
  { q: 'How does the AI work?', a: 'The AI uses Natural Language Processing to analyze your plain-language requirement, identify important entities and details, and restructure them into formal RTI application questions.' },
  { q: 'Can I save my drafts?', a: 'Yes. All generated drafts are automatically saved. You can access, edit, and download them anytime from the "My Drafts" section.' }
]

function Help() {
  return (
    <div className="help-page">
      <Navbar />
      <div className="help-hero">
        <div className="container">
          <span className="badge-rti badge-rti-primary"><FiHelpCircle size={13} /> Help & Guidance</span>
          <h1>How to Use RTI Assistant</h1>
          <p>A step-by-step guide to creating your RTI application draft.</p>
        </div>
      </div>

      <div className="container">
        {/* Step-by-Step Guide */}
        <section className="help-section">
          <h2>Step-by-Step Guide</h2>
          <div className="help-steps">
            {STEPS.map((step, i) => (
              <RevealSection key={i}>
                <div className="help-step-item">
                  <div className="help-step-icon">{step.icon}</div>
                  <div>
                    <h5>{step.title}</h5>
                    <p>{step.desc}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link to="/create" className="btn-rti-primary">
              Start Creating <FiArrowRight />
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="help-section">
          <h2>Frequently Asked Questions</h2>
          <div className="help-faqs">
            {FAQS.map((faq, i) => (
              <div key={i} className="faq-item">
                <h6><FiCheckCircle size={15} /> {faq.q}</h6>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="help-section help-contact">
          <div className="card-rti text-center">
            <FiMail size={32} style={{ color: 'var(--color-royal-blue)', marginBottom: 16 }} />
            <h4>Still have questions?</h4>
            <p>If you need additional help or have feedback about the application, feel free to reach out.</p>
            <a href="mailto:support@rtiassistant.in" className="btn-rti-secondary">
              <FiMail size={14} /> Contact Support
            </a>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}

export default Help
