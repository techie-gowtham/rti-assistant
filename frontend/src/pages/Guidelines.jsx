import { useState } from 'react'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'
import { FiChevronDown, FiChevronUp, FiExternalLink, FiBookOpen } from 'react-icons/fi'
import './Guidelines.css'

const GUIDELINES = [
  {
    question: 'What is RTI?',
    answer: 'The Right to Information (RTI) Act, 2005 is an Indian legislation that provides citizens with the right to request information from public authorities. It aims to promote transparency and accountability in the working of government bodies. Under this Act, any citizen of India can request information from a public authority, which is required to respond within 30 days.'
  },
  {
    question: 'Who can submit an RTI application?',
    answer: 'Any citizen of India can file an RTI application. There are no restrictions based on age, education, gender, or economic status. The applicant does not need to disclose a reason for seeking information. However, the RTI Act applies only to Indian citizens — organizations, companies, or non-citizens cannot file RTI applications under this Act.'
  },
  {
    question: 'What information can be requested?',
    answer: 'Under the RTI Act, you can request any information that is held by or under the control of a public authority. This includes records, documents, memos, emails, opinions, advices, press releases, circulars, orders, logbooks, contracts, reports, papers, samples, models, data in electronic form, and any information relating to any private body which can be accessed by a public authority under any other law for the time being in force.'
  },
  {
    question: 'Do I need to give a reason for filing an RTI?',
    answer: 'No. Under Section 6(2) of the RTI Act, an applicant is not required to give any reason for requesting the information or any other personal details except those that may be necessary for contacting the applicant. The public authority cannot refuse information merely because the applicant has not provided a reason.'
  },
  {
    question: 'How do I select the correct public authority?',
    answer: 'The RTI application should be addressed to the Public Information Officer (PIO) of the concerned public authority that holds or is likely to hold the information you are seeking. If you are unsure which authority to approach, you can file the application with any public authority that you believe might have the information. Under Section 6(3) of the Act, if the information requested is held by another authority, the PIO is required to transfer the application within 5 days.'
  },
  {
    question: 'What information may be exempt from disclosure?',
    answer: 'Section 8 of the RTI Act lists certain categories of information that are exempt from disclosure. These include: information that would affect India\'s sovereignty, security, or strategic interests; information that has been expressly forbidden by a court; information that would cause a breach of privilege of Parliament or State Legislature; commercial confidence, trade secrets, or intellectual property; information available to a person in their fiduciary relationship; and information received in confidence from a foreign government, among others.'
  },
  {
    question: 'How can I submit an RTI application?',
    answer: 'RTI applications can be submitted in several ways: (1) In person at the office of the public authority; (2) By post to the PIO of the concerned authority; (3) Online through the RTI online portal at rtionline.gov.in for central government departments. Some state governments also have their own online RTI portals. The application must be accompanied by the prescribed application fee, which is typically Rs. 10 for central government departments (this may vary for state governments).'
  },
  {
    question: 'What is the prescribed fee?',
    answer: 'For central government departments, the application fee is Rs. 10. This can be paid through various modes such as cash, demand draft, banker\'s cheque, Indian Postal Order, or online payment (for online applications). BPL (Below Poverty Line) card holders are exempted from paying the fee. State governments may have different fee structures under their respective RTI rules.'
  },
  {
    question: 'What is the time limit for receiving a response?',
    answer: 'The public authority is required to provide information within 30 days of receiving the RTI application. In case the information sought concerns the life or liberty of a person, the information must be provided within 48 hours. If the PIO transfers the application to another public authority, the 30-day period is counted from the date of receipt of the application by the correct authority.'
  },
  {
    question: 'What can I do if my request is denied?',
    answer: 'If your RTI request is denied, or if you do not receive a response within the prescribed time limit, you can file a First Appeal with the designated First Appellate Authority within 30 days from the date of the decision or the expiry of the response period. If the First Appeal is also unsuccessful, you can file a Second Appeal with the Central Information Commission (for central government) or the State Information Commission (for state government) within 90 days.'
  }
]

function Guidelines() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    <div className="guidelines-page">
      <Navbar />
      <div className="guidelines-hero">
        <div className="container">
          <span className="badge-rti badge-rti-primary"><FiBookOpen size={13} /> Reference Guide</span>
          <h1>RTI Guidelines</h1>
          <p>Understand the basics before you submit.</p>
        </div>
      </div>

      <div className="container">
        <div className="guidelines-content">
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="accordion-rti" id="guidelines-accordion">
                {GUIDELINES.map((item, i) => (
                  <div key={i} className={`accordion-item-rti ${openIndex === i ? 'open' : ''}`}>
                    <button
                      className="accordion-header-rti"
                      onClick={() => toggleAccordion(i)}
                      aria-expanded={openIndex === i}
                      id={`accordion-btn-${i}`}
                    >
                      <span>{item.question}</span>
                      {openIndex === i ? <FiChevronUp /> : <FiChevronDown />}
                    </button>
                    {openIndex === i && (
                      <div className="accordion-body-rti">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-4">
              <div className="guidelines-sidebar">
                <div className="card-rti-flat">
                  <h5>Official Resources</h5>
                  <div className="resource-links">
                    <a href="https://rtionline.gov.in" target="_blank" rel="noopener noreferrer" className="resource-link">
                      <FiExternalLink size={14} />
                      <span>RTI Online Portal (Central Govt)</span>
                    </a>
                    <a href="https://cic.gov.in" target="_blank" rel="noopener noreferrer" className="resource-link">
                      <FiExternalLink size={14} />
                      <span>Central Information Commission</span>
                    </a>
                    <a href="https://legislative.gov.in" target="_blank" rel="noopener noreferrer" className="resource-link">
                      <FiExternalLink size={14} />
                      <span>RTI Act, 2005 (Full Text)</span>
                    </a>
                  </div>
                </div>

                <div className="card-rti-flat mt-4">
                  <h5>Important Note</h5>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                    The information provided here is for general guidance. RTI rules and procedures may vary between central and state governments. Always verify the latest procedures from official sources before submitting an application.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Guidelines
