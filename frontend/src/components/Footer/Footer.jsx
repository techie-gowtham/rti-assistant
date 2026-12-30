import { Link } from 'react-router-dom'
import { FiFileText, FiMail, FiArrowRight } from 'react-icons/fi'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer-rti" id="footer">
      <div className="container">
        <div className="row g-4 g-lg-5">
          {/* Brand */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="brand-icon">
                  <FiFileText />
                </div>
                <div>
                  <div className="footer-brand-name">RTI Assistant</div>
                  <div className="footer-brand-tagline">AI-Based RTI Application Drafting Assistant</div>
                </div>
              </div>
              <p className="footer-description">
                Helping citizens draft clear, structured RTI applications using AI and Natural Language Processing. Start with what you want to know.
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="col-lg-2 col-md-3 col-6">
            <h6 className="footer-heading">Navigation</h6>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><a href="/#how-it-works">How It Works</a></li>
              <li><a href="/#features">Features</a></li>
              <li><a href="/#about-rti">About RTI</a></li>
              <li><Link to="/guidelines">Guidelines</Link></li>
            </ul>
          </div>

          {/* Product */}
          <div className="col-lg-2 col-md-3 col-6">
            <h6 className="footer-heading">Product</h6>
            <ul className="footer-links">
              <li><Link to="/create">Create RTI</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/my-drafts">My Drafts</Link></li>
              <li><Link to="/help">Help</Link></li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="col-lg-4 col-md-6">
            <h6 className="footer-heading">Disclaimer</h6>
            <p className="footer-disclaimer">
              This system provides AI-assisted drafting support for educational and project purposes. Users should verify the generated content and applicable RTI requirements before submitting an application. This is not affiliated with any government body.
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>© 2026 RTI Assistant. Built to make RTI drafting easier to understand.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
