import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'
import { RevealSection } from '../hooks/useScrollReveal'
import {
  FiArrowRight, FiCheck, FiEdit3, FiSearch, FiLayers, FiCpu,
  FiFileText, FiCopy, FiDownload, FiUsers, FiShield, FiEye,
  FiBookOpen, FiHelpCircle, FiAward, FiTarget, FiInfo, FiStar,
  FiGlobe, FiCode, FiDatabase, FiMonitor, FiSmartphone
} from 'react-icons/fi'
import './Landing.css'

function Landing() {
  const navigate = useNavigate()
  const [typedText, setTypedText] = useState('')
  const [showChecks, setShowChecks] = useState([false, false, false])

  const fullText = 'I want to know how many streetlights were installed in my area during the last two years and how much was spent on the work.'

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i))
        i++
      } else {
        clearInterval(interval)
        setTimeout(() => setShowChecks([true, false, false]), 500)
        setTimeout(() => setShowChecks([true, true, false]), 1000)
        setTimeout(() => setShowChecks([true, true, true]), 1500)
      }
    }, 25)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="landing-page">
      <Navbar transparent />

      {/* ===== HERO ===== */}
      <section className="hero-section" id="home">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="hero-content">
                <span className="badge-rti badge-rti-primary">
                  <FiCpu size={13} /> AI-Powered RTI Assistance
                </span>
                <h1 className="hero-heading">
                  Make Your Voice <span className="text-accent">Clear.</span>
                  <br />Know Your <span className="text-highlight">Rights.</span>
                </h1>
                <p className="hero-text">
                  Need information from a public authority but don't know how to write an RTI application?
                  <strong> You are not alone.</strong>
                </p>
                <p className="hero-text">
                  Tell us what information you're looking for. Our AI assistant helps organize your thoughts into a clear, structured RTI application draft that you can review and edit before submitting.
                </p>
                <div className="hero-actions">
                  <Link to="/create" className="btn-rti-primary btn-rti-lg" id="hero-cta-primary">
                    Create My RTI Application <FiArrowRight />
                  </Link>
                  <a href="#how-it-works" className="btn-rti-secondary btn-rti-lg" id="hero-cta-secondary">
                    How It Works
                  </a>
                </div>
                <div className="hero-trust-text">
                  <span>Simple</span>
                  <span className="trust-dot">•</span>
                  <span>AI-Assisted</span>
                  <span className="trust-dot">•</span>
                  <span>Review Before Submission</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-mockup" id="hero-mockup">
                <div className="mockup-card">
                  <div className="mockup-header">
                    <div className="mockup-dots">
                      <span></span><span></span><span></span>
                    </div>
                    <h5 className="mockup-title">Create Your RTI Application</h5>
                  </div>
                  <div className="mockup-body">
                    <label className="form-label-rti">What information are you looking for?</label>
                    <div className="mockup-textarea">
                      <p>{typedText}<span className="typing-cursor"></span></p>
                    </div>
                    <div className="mockup-status">
                      <div className="mockup-status-label">
                        <FiCpu size={14} /> AI is organizing your requirement...
                      </div>
                      <div className="mockup-checks">
                        <div className={`mockup-check ${showChecks[0] ? 'active' : ''}`}>
                          <FiCheck size={14} /> <span>Requirement understood</span>
                        </div>
                        <div className={`mockup-check ${showChecks[1] ? 'active' : ''}`}>
                          <FiCheck size={14} /> <span>Important details identified</span>
                        </div>
                        <div className={`mockup-check ${showChecks[2] ? 'active' : ''}`}>
                          <FiCheck size={14} /> <span>Draft structure prepared</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      className="btn-rti-primary" 
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => navigate('/create', { state: { requirement: fullText } })}
                    >
                      Generate RTI Draft <FiArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-bg-shape"></div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <section className="trust-bar-section">
        <div className="container">
          <div className="trust-bar">
            {[
              { icon: <FiSmartphone />, text: 'Simple to Use' },
              { icon: <FiCpu />, text: 'AI-Assisted Drafting' },
              { icon: <FiEye />, text: 'Review Before Submission' },
              { icon: <FiShield />, text: 'You Stay in Control' }
            ].map((item, i) => (
              <div key={i} className="trust-item">
                <span className="trust-icon">{item.icon}</span>
                <span className="trust-text">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HUMAN-CENTERED INTRO ===== */}
      <section className="section-rti section-bg" id="intro">
        <div className="container">
          <RevealSection>
            <div className="intro-section">
              <h2>You know what you want to ask.<br />We help you find the words.</h2>
              <p>
                Writing an RTI application for the first time can feel confusing. You may know exactly what information you need, but you may not know how to put it into the right words.
              </p>
              <p>
                You don't need to be an expert to begin. Just explain what you're looking for in your own words.
              </p>
              <blockquote className="intro-quote">
                Start with what you want to know.
              </blockquote>
              <Link to="/create" className="btn-rti-primary btn-rti-lg">
                Start My Draft <FiArrowRight />
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ===== PROBLEM SECTION ===== */}
      <section className="section-rti" id="problems">
        <div className="container">
          <RevealSection>
            <div className="section-heading">
              <h2>What makes RTI drafting difficult?</h2>
              <p>Knowing your right to ask is one thing. Knowing how to clearly write the request can be another.</p>
            </div>
          </RevealSection>
          <div className="row g-4 stagger-children">
            {[
              { num: '01', title: 'Unclear Questions', desc: 'You may know what you need, but turning it into a clear information request can be difficult.' },
              { num: '02', title: 'Poor Structure', desc: 'Important details can easily become mixed together or left out.' },
              { num: '03', title: 'Unnecessary Information', desc: 'Long explanations can sometimes hide the actual information you\'re looking for.' },
              { num: '04', title: 'First-Time Confusion', desc: 'If you\'ve never written an RTI application before, knowing where to begin can feel overwhelming.' },
              { num: '05', title: 'Choosing the Authority', desc: 'Selecting the appropriate public authority is an important part of the process.' }
            ].map((item, i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <RevealSection>
                  <div className="card-rti problem-card">
                    <div className="number-circle">{item.num}</div>
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SOLUTION SECTION ===== */}
      <section className="section-rti section-bg" id="solution">
        <div className="container">
          <RevealSection>
            <div className="section-heading">
              <h2>From your thoughts to a clear RTI draft.</h2>
              <p>Our AI assistant helps organize your information requirement and turn it into a structured draft you can review.</p>
            </div>
          </RevealSection>
          <RevealSection>
            <div className="solution-workflow">
              {[
                { num: '01', title: 'Tell Us', desc: 'Explain what information you\'re looking for.' },
                { num: '02', title: 'AI Understands', desc: 'The system analyzes your requirement.' },
                { num: '03', title: 'AI Organizes', desc: 'Important information is identified.' },
                { num: '04', title: 'Draft Created', desc: 'A structured application draft is generated.' },
                { num: '05', title: 'You Review', desc: 'Edit and correct the draft before using it.' }
              ].map((step, i) => (
                <div key={i} className="solution-step">
                  <div className="number-circle-accent">{step.num}</div>
                  <h5>{step.title}</h5>
                  <p>{step.desc}</p>
                  {i < 4 && <div className="solution-arrow"><FiArrowRight /></div>}
                </div>
              ))}
            </div>
            <p className="text-center mt-4" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
              AI helps with the draft. You make the final decision.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="section-rti" id="features">
        <div className="container">
          <RevealSection>
            <div className="section-heading">
              <h2>Everything you need to start with confidence.</h2>
            </div>
          </RevealSection>
          <div className="row g-4">
            {[
              { icon: <FiCpu />, title: 'AI-Based Draft Generation', desc: 'Converts your requirement into a structured RTI application.' },
              { icon: <FiSearch />, title: 'Natural Language Processing', desc: 'Analyzes your natural-language requirement to understand intent.' },
              { icon: <FiLayers />, title: 'Question Structuring', desc: 'Helps turn unclear requirements into clearer information-seeking questions.' },
              { icon: <FiFileText />, title: 'Proper Application Format', desc: 'Organizes the generated content into structured sections.' },
              { icon: <FiCheck />, title: 'Draft Quality Check', desc: 'Checks clarity, completeness, and relevance of the generated draft.' },
              { icon: <FiCopy />, title: 'Copy & Download', desc: 'Allows you to copy or download the generated draft instantly.' },
              { icon: <FiUsers />, title: 'User-Friendly Interface', desc: 'Designed for users who may have little or no previous RTI experience.' }
            ].map((feature, i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <RevealSection>
                  <div className="card-rti feature-card">
                    <div className="feature-icon">{feature.icon}</div>
                    <h5>{feature.title}</h5>
                    <p>{feature.desc}</p>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section-rti section-bg" id="how-it-works">
        <div className="container">
          <RevealSection>
            <div className="section-heading">
              <h2>How It Works</h2>
              <p>Five simple steps from your information need to a structured RTI application draft.</p>
            </div>
          </RevealSection>
          <div className="how-it-works-timeline">
            {[
              { step: 1, title: 'Enter Your Requirement', desc: 'Describe the information you want in your own words. No special format needed.', icon: <FiEdit3 /> },
              { step: 2, title: 'AI Analyzes the Request', desc: 'The system processes your input using natural language processing.', icon: <FiCpu /> },
              { step: 3, title: 'Important Details Are Identified', desc: 'Relevant entities, dates, departments, and requirements are identified.', icon: <FiSearch /> },
              { step: 4, title: 'Draft Is Generated', desc: 'The AI creates a structured RTI application with clear questions.', icon: <FiFileText /> },
              { step: 5, title: 'Review and Export', desc: 'Review, edit, and download or copy the final draft.', icon: <FiDownload /> }
            ].map((item, i) => (
              <RevealSection key={i}>
                <div className="timeline-item">
                  <div className="timeline-number">
                    <span>{item.step}</span>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-icon">{item.icon}</div>
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT RTI ===== */}
      <section className="section-rti" id="about-rti">
        <div className="container">
          <RevealSection>
            <div className="section-heading">
              <h2>What is RTI?</h2>
              <p>
                The Right to Information (RTI) Act, 2005 provides citizens with a legal mechanism to seek information held by public authorities and promotes transparency and accountability in public administration.
              </p>
            </div>
          </RevealSection>
          <div className="row g-4">
            {[
              { icon: <FiEye />, title: 'Transparency', desc: 'Promotes openness in public administration.' },
              { icon: <FiTarget />, title: 'Accountability', desc: 'Helps citizens seek information about public activities.' },
              { icon: <FiUsers />, title: 'Citizen Empowerment', desc: 'Makes government-held information more accessible.' },
              { icon: <FiAward />, title: 'Better Governance', desc: 'Supports informed public participation.' }
            ].map((item, i) => (
              <div key={i} className="col-lg-3 col-md-6">
                <RevealSection>
                  <div className="card-rti text-center about-card">
                    <div className="about-icon">{item.icon}</div>
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== KNOW BEFORE YOU SUBMIT ===== */}
      <section className="section-rti section-bg" id="know-before">
        <div className="container">
          <RevealSection>
            <div className="section-heading">
              <h2>Know Before You Submit</h2>
            </div>
          </RevealSection>
          <div className="row g-3 justify-content-center">
            {[
              'Clearly specify the information being requested.',
              'There is no prescribed application format under the RTI Act, subject to applicable requirements.',
              'Applicants are not required to provide reasons for seeking information.',
              'Check the appropriate public authority before submitting.',
              'Applicable fees and procedures may depend on the relevant authority and rules.',
              'Certain information may be exempt from disclosure.',
              'Always verify the latest official procedure before submission.'
            ].map((item, i) => (
              <div key={i} className="col-lg-6">
                <RevealSection>
                  <div className="know-item">
                    <FiInfo size={18} className="know-icon" />
                    <span>{item}</span>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link to="/guidelines" className="btn-rti-secondary">
              View Official RTI Guidelines <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== BENEFITS ===== */}
      <section className="section-rti" id="benefits">
        <div className="container">
          <RevealSection>
            <div className="section-heading">
              <h2>Why this assistant can help</h2>
            </div>
          </RevealSection>
          <div className="row g-4">
            {[
              {
                title: 'For Citizens',
                icon: <FiUsers />,
                items: ['Simplifies drafting', 'Reduces first-time confusion', 'Saves drafting time', 'Improves structure']
              },
              {
                title: 'For Students & Researchers',
                icon: <FiBookOpen />,
                items: ['Demonstrates practical AI/NLP usage', 'Provides a real-world AI application', 'Helps understand intelligent text processing']
              },
              {
                title: 'For Digital Governance',
                icon: <FiGlobe />,
                items: ['Supports citizen participation', 'Encourages transparency', 'Demonstrates AI-assisted public-service technology']
              }
            ].map((card, i) => (
              <div key={i} className="col-lg-4">
                <RevealSection>
                  <div className="card-rti benefit-card">
                    <div className="benefit-icon">{card.icon}</div>
                    <h4>{card.title}</h4>
                    <ul className="benefit-list">
                      {card.items.map((item, j) => (
                        <li key={j}><FiCheck size={14} /> {item}</li>
                      ))}
                    </ul>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TECHNOLOGY ===== */}
      <section className="section-rti-sm section-bg" id="technology">
        <div className="container">
          <RevealSection>
            <div className="section-heading">
              <h2>Built with practical technology</h2>
            </div>
          </RevealSection>
          <div className="row g-4 justify-content-center">
            {[
              { icon: <FiMonitor />, title: 'Frontend', items: ['React', 'CSS', 'JavaScript', 'Bootstrap'] },
              { icon: <FiCode />, title: 'Backend', items: ['Python', 'Flask'] },
              { icon: <FiCpu />, title: 'AI / NLP', items: ['Natural Language Processing'] },
              { icon: <FiDatabase />, title: 'Database', items: ['Database Management System'] }
            ].map((tech, i) => (
              <div key={i} className="col-lg-3 col-md-6">
                <RevealSection>
                  <div className="card-rti-flat text-center tech-card">
                    <div className="tech-icon">{tech.icon}</div>
                    <h5>{tech.title}</h5>
                    <ul className="tech-list">
                      {tech.items.map((item, j) => (
                        <li key={j}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OBJECTIVES ===== */}
      <section className="section-rti-sm" id="objectives">
        <div className="container">
          <RevealSection>
            <div className="section-heading">
              <h2>Our Objectives</h2>
            </div>
          </RevealSection>
          <RevealSection>
            <div className="objectives-grid">
              {[
                'Develop an easy-to-use web-based RTI drafting assistant.',
                'Use AI and NLP to analyze natural-language information requirements.',
                'Generate structured and understandable RTI application drafts.',
                'Reduce difficulty for first-time RTI users.',
                'Provide a platform for reviewing and managing drafts.',
                'Promote awareness of the RTI application process.'
              ].map((obj, i) => (
                <div key={i} className="objective-item">
                  <div className="number-circle">{String(i + 1).padStart(2, '0')}</div>
                  <p>{obj}</p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ===== DISCLAIMER ===== */}
      <section className="section-rti-sm section-bg" id="disclaimer">
        <div className="container">
          <RevealSection>
            <div className="disclaimer-section">
              <div className="disclaimer-icon">
                <FiInfo size={32} />
              </div>
              <h3>A helpful assistant, not a legal decision-maker.</h3>
              <p>
                This system is designed as an AI-assisted drafting tool. It is not a replacement for government authorities or legal professionals.
              </p>
              <ul className="disclaimer-list">
                <li>AI-generated content may require human correction.</li>
                <li>The system cannot guarantee disclosure of requested information.</li>
                <li>The system cannot guarantee that a particular public authority must provide requested information.</li>
                <li>RTI exemptions and applicable rules continue to apply.</li>
                <li>Users are responsible for reviewing the final application before submission.</li>
              </ul>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ===== EMOTIONAL CTA ===== */}
      <section className="section-rti cta-section" id="cta">
        <div className="container">
          <RevealSection>
            <div className="cta-content">
              <h2>Don't let uncertainty stop you from asking a genuine question.</h2>
              <p>
                You don't have to figure everything out at once. Start with what you want to know.
                Our assistant can help organize your thoughts into a clearer application draft.
              </p>
              <div className="cta-highlight">
                Your question is the starting point.
              </div>
              <Link to="/create" className="btn-rti-accent btn-rti-lg" id="cta-main">
                Create My RTI Application <FiArrowRight />
              </Link>
              <p className="cta-subtext">You stay in control from start to finish.</p>
            </div>
          </RevealSection>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Landing
