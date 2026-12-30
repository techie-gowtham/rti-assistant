import { jsPDF } from 'jspdf'

/**
 * Generates and downloads a clean, professionally formatted RTI Application PDF.
 * @param {Object} draft - The RTI draft object containing applicant, authority, questions, etc.
 */
export function downloadDraftPDF(draft) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 20
  const contentWidth = pageWidth - margin * 2
  let y = 20

  const checkPageBreak = (neededHeight) => {
    if (y + neededHeight > pageHeight - 20) {
      doc.addPage()
      y = 20
    }
  }

  // Header Banner
  doc.setFillColor(30, 41, 59) // Dark Slate Blue
  doc.rect(margin, y, contentWidth, 18, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.text('FORM A — RTI APPLICATION', pageWidth / 2, y + 8, { align: 'center' })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.text('Under Section 6(1) of the Right to Information Act, 2005', pageWidth / 2, y + 14, { align: 'center' })

  y += 26

  // Meta Info (Date & ID)
  doc.setTextColor(100, 116, 139)
  doc.setFontSize(9)
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
  doc.text(`Application Date: ${today}`, margin, y)
  if (draft.id) {
    doc.text(`Ref ID: ${draft.id}`, pageWidth - margin, y, { align: 'right' })
  }
  y += 8

  // Section: TO (Public Information Officer)
  doc.setDrawColor(226, 232, 240)
  doc.line(margin, y, pageWidth - margin, y)
  y += 6

  doc.setTextColor(15, 23, 42)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.text('TO:', margin, y)
  y += 5

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9.5)
  doc.text('The Central Public Information Officer (CPIO) / Public Information Officer (PIO)', margin, y)
  y += 5
  doc.setFont('helvetica', 'bold')
  doc.text(draft.publicAuthority || 'Public Authority', margin, y)
  y += 5
  if (draft.department) {
    doc.setFont('helvetica', 'normal')
    doc.text(draft.department, margin, y)
    y += 5
  }

  y += 4

  // Section: FROM (Applicant Details)
  doc.setDrawColor(226, 232, 240)
  doc.line(margin, y, pageWidth - margin, y)
  y += 6

  doc.setTextColor(15, 23, 42)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.text('FROM (APPLICANT):', margin, y)
  y += 5

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9.5)
  doc.text(`Name: ${draft.applicantName || '[Your Name]'}`, margin, y)
  y += 5
  if (draft.applicantEmail) {
    doc.text(`Email: ${draft.applicantEmail}`, margin, y)
    y += 5
  }
  if (draft.applicantAddress) {
    const splitAddress = doc.splitTextToSize(`Address: ${draft.applicantAddress}`, contentWidth)
    doc.text(splitAddress, margin, y)
    y += splitAddress.length * 4.5
  }

  y += 4

  // Section: SUBJECT
  doc.setDrawColor(226, 232, 240)
  doc.line(margin, y, pageWidth - margin, y)
  y += 6

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.text('SUBJECT:', margin, y)
  doc.setFont('helvetica', 'normal')
  doc.text('Request for Information under the Right to Information Act, 2005', margin + 20, y)
  y += 8

  // Section: PARTICULARS OF INFORMATION SOUGHT
  doc.setDrawColor(226, 232, 240)
  doc.line(margin, y, pageWidth - margin, y)
  y += 6

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.text('PARTICULARS OF INFORMATION SOUGHT:', margin, y)
  y += 6

  const questions = draft.questions || []
  questions.forEach((q, idx) => {
    checkPageBreak(18)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9.5)
    doc.text(`${idx + 1}.`, margin + 2, y)

    doc.setFont('helvetica', 'normal')
    const splitQ = doc.splitTextToSize(q, contentWidth - 10)
    doc.text(splitQ, margin + 8, y)
    y += splitQ.length * 4.8 + 3
  })

  y += 4

  // Section: ADDITIONAL DETAILS
  checkPageBreak(30)
  doc.setDrawColor(226, 232, 240)
  doc.line(margin, y, pageWidth - margin, y)
  y += 6

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9.5)
  doc.text('ADDITIONAL SPECIFICATIONS:', margin, y)
  y += 5

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  if (draft.timePeriod && (draft.timePeriod.from || draft.timePeriod.to)) {
    const from = draft.timePeriod.from || 'Beginning'
    const to = draft.timePeriod.to || 'Present'
    doc.text(`• Relevant Period: ${from} to ${to}`, margin + 2, y)
    y += 5
  }

  const formatText = draft.responseFormat === 'electronic' ? 'Electronic / Soft Copy (Email / CD)' : 'Printed / Certified Hard Copy by Post'
  doc.text(`• Preferred Response Mode: ${formatText}`, margin + 2, y)
  y += 8

  // Declaration & Signature
  checkPageBreak(40)
  doc.setDrawColor(226, 232, 240)
  doc.line(margin, y, pageWidth - margin, y)
  y += 6

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9.5)
  doc.text('DECLARATION:', margin, y)
  y += 5

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.5)
  const declText = 'I hereby declare that I am a citizen of India and the information sought pertains to the public interest. I state that the information requested falls within the scope of Section 2(f) and does not fall under any exemption under Section 8 or 9 of the RTI Act, 2005.'
  const splitDecl = doc.splitTextToSize(declText, contentWidth)
  doc.text(splitDecl, margin, y)
  y += splitDecl.length * 4 + 12

  // Signature Block
  checkPageBreak(25)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.text(`Place: ____________________`, margin, y)
  doc.text(`Signature of Applicant: ____________________`, pageWidth - margin, y, { align: 'right' })
  y += 6
  doc.text(`Date: ${today}`, margin, y)
  doc.text(`(${draft.applicantName || 'Applicant Name'})`, pageWidth - margin, y, { align: 'right' })

  // Footer on all pages
  const totalPages = doc.internal.getNumberOfPages()
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(148, 163, 184)
    doc.text('Generated via RTI Assistant — AI-Powered Civic Drafting Tool', margin, pageHeight - 10)
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 10, { align: 'right' })
  }

  const safeTitle = (draft.title || 'RTI_Application').replace(/[^a-zA-Z0-9_-]/g, '_')
  doc.save(`RTI_Application_${safeTitle}.pdf`)
}
