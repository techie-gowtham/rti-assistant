import os
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    """Two-pass canvas to add accurate page numbers and headers."""
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super(NumberedCanvas, self).showPage()
        super(NumberedCanvas, self).save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        
        # Header (pages > 1)
        if self._pageNumber > 1:
            self.setFont("Helvetica-Bold", 8)
            self.setFillColor(colors.HexColor("#1e293b"))
            self.drawString(54, 800, "AI-BASED RTI APPLICATION DRAFTING ASSISTANT")
            self.setFont("Helvetica", 8)
            self.setFillColor(colors.HexColor("#64748b"))
            self.drawRightString(541, 800, "PROJECT REVIEW ABSTRACT")
            self.setStrokeColor(colors.HexColor("#e2e8f0"))
            self.setLineWidth(0.75)
            self.line(54, 793, 541, 793)

        # Footer (all pages)
        self.setStrokeColor(colors.HexColor("#e2e8f0"))
        self.setLineWidth(0.75)
        self.line(54, 45, 541, 45)
        
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748b"))
        self.drawString(54, 32, "Civic-Tech & AI Project Review Document • Confidential & Academic Use")
        page_str = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(541, 32, page_str)
        self.restoreState()


def generate_pdf(output_filename="RTI_Project_Abstract.pdf"):
    doc = SimpleDocTemplate(
        output_filename,
        pagesize=A4,
        leftMargin=45,
        rightMargin=45,
        topMargin=45,
        bottomMargin=45
    )

    styles = getSampleStyleSheet()

    # Custom color palette
    primary_color = colors.HexColor("#0f3d64")     # Deep professional navy
    secondary_color = colors.HexColor("#1d4ed8")   # Royal blue
    text_dark = colors.HexColor("#1e293b")         # Slate 800
    text_muted = colors.HexColor("#475569")        # Slate 600
    accent_bar = colors.HexColor("#2563eb")

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=17,
        leading=21,
        textColor=primary_color,
        spaceAfter=2,
        alignment=0
    )

    subtitle_style = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=13,
        textColor=text_muted,
        spaceAfter=8
    )

    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=primary_color,
        spaceBefore=8,
        spaceAfter=4,
        keepWithNext=True
    )

    subsection_heading = ParagraphStyle(
        'SubSectionHeading',
        parent=styles['Heading3'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=12.5,
        textColor=secondary_color,
        spaceBefore=5,
        spaceAfter=2,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'BodyDark',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.8,
        leading=12.5,
        textColor=text_dark,
        spaceAfter=4,
        alignment=4 # Justified
    )

    bullet_style = ParagraphStyle(
        'BulletText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.8,
        leading=12.2,
        textColor=text_dark,
        leftIndent=12,
        spaceAfter=2.5
    )

    callout_text = ParagraphStyle(
        'CalloutText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.8,
        leading=12.6,
        textColor=colors.HexColor("#0f172a"),
        alignment=4
    )

    table_cell = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.2,
        leading=11,
        textColor=text_dark
    )

    table_cell_bold = ParagraphStyle(
        'TableCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.2,
        leading=11,
        textColor=primary_color
    )

    story = []

    # Title & Header
    story.append(Paragraph("AI-Based RTI Application Drafting Assistant", title_style))
    story.append(Paragraph("<b>Project Review Technical Abstract</b> | Final Year Engineering Project (Civic-Tech / AI)", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=accent_bar, spaceBefore=0, spaceAfter=7))

    # Meta Information Box (Table)
    meta_data = [
        [
            Paragraph("<b>Domain:</b> Civic Technology & NLP / E-Governance", table_cell),
            Paragraph("<b>Target Act:</b> Right to Information (RTI) Act, 2005", table_cell)
        ],
        [
            Paragraph("<b>Frontend:</b> React.js 18 (Vite), Bootstrap 5, Custom CSS", table_cell),
            Paragraph("<b>Backend:</b> Python Flask REST API & NLP Pipeline", table_cell)
        ],
        [
            Paragraph("<b>Core Capabilities:</b> Intent/Entity Parsing, Quality Scoring", table_cell),
            Paragraph("<b>Evaluation Scope:</b> Project Review & Viva Presentation", table_cell)
        ]
    ]
    meta_table = Table(meta_data, colWidths=[250, 255])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#f8fafc")),
        ('BOX', (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#e2e8f0")),
        ('TOPPADDING', (0, 0), (-1, -1), 3),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 6))

    # 1. Executive Abstract
    story.append(Paragraph("1. Executive Abstract", section_heading))
    
    abstract_p1 = (
        "The <b>Right to Information (RTI) Act, 2005</b> is a vital democratic pillar empowering citizens to foster governance transparency. "
        "However, ordinary citizens frequently encounter hurdles filing applications due to complex legal jargon, lack of format awareness, "
        "and vague queries leading to rejection or evasive responses from Public Information Officers (PIOs). "
        "This project presents the <b>AI-Based RTI Application Drafting Assistant</b>, an intelligent web platform that converts plain natural language "
        "requirements into well-structured, legally compliant RTI drafts aligned with Section 6(1) of the Act."
    )
    abstract_p2 = (
        "The platform utilizes Natural Language Processing (NLP) to perform entity extraction (identifying timelines, expenditure indicators, document requisitions, "
        "and department scope) and intent classification. A rule-based query synthesizer transforms unstructured input into precise, itemized questions. "
        "Additionally, an integrated <b>Draft Quality Assessment Engine</b> evaluates clarity, completeness, and statutory relevance in real time. "
        "Built with a React (Vite) frontend and Python Flask RESTful backend, the system bridges the civic-tech divide and enhances participatory governance."
    )

    abstract_box = Table([[Paragraph(f"{abstract_p1}<br/><br/>{abstract_p2}", callout_text)]], colWidths=[505])
    abstract_box.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#f1f5f9")),
        ('BOX', (0, 0), (-1, -1), 1, colors.HexColor("#93c5fd")),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(abstract_box)
    story.append(Spacer(1, 5))

    # 2. Problem Statement
    story.append(Paragraph("2. Problem Statement & Motivation", section_heading))
    story.append(Paragraph("• <b>Legal Drafting Barrier:</b> Citizens lack familiarity with statutory formats, leading to poorly framed applications.", bullet_style))
    story.append(Paragraph("• <b>High PIO Disqualification Rate:</b> Ambiguous inquiries enable authorities to dismiss requests under Section 8 exemptions.", bullet_style))
    story.append(Paragraph("• <b>Omission of Critical Scoping:</b> Unstructured requests frequently miss essential timelines, department names, or fund breakup requests.", bullet_style))
    story.append(Paragraph("• <b>Guidance Deficit:</b> Existing portals act merely as submission gateways without assistive drafting or quality validation.", bullet_style))
    story.append(Spacer(1, 4))

    # 3. Processing Pipeline Table
    story.append(Paragraph("3. Processing Pipeline & Architecture", section_heading))
    pipeline_data = [
        [Paragraph("<b>Pipeline Stage</b>", table_cell_bold), Paragraph("<b>Method / Component</b>", table_cell_bold), Paragraph("<b>Functional Role</b>", table_cell_bold)],
        [Paragraph("1. Requirement Capture", table_cell), Paragraph("Multi-Step Guided Form", table_cell), Paragraph("Captures plain language requirement, authority, and timeframes.", table_cell)],
        [Paragraph("2. NLP Entity Extraction", table_cell), Paragraph("Pattern & Token Parser", table_cell), Paragraph("Detects dates, quantities, budgets, records, and intent type.", table_cell)],
        [Paragraph("3. Question Generation", table_cell), Paragraph("Query Synthesizer", table_cell), Paragraph("Produces legally grounded, numbered queries under Section 6(1).", table_cell)],
        [Paragraph("4. Quality Assessment", table_cell), Paragraph("Quality Scoring Engine", table_cell), Paragraph("Quantifies clarity, completeness, and relevance metrics.", table_cell)],
        [Paragraph("5. Review & Export", table_cell), Paragraph("Interactive Draft Editor", table_cell), Paragraph("Supports custom edits, dynamic additions, copy, and export.", table_cell)]
    ]
    pipeline_table = Table(pipeline_data, colWidths=[110, 135, 260])
    pipeline_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#e2e8f0")),
        ('BOX', (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#e2e8f0")),
        ('TOPPADDING', (0, 0), (-1, -1), 2.5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2.5),
        ('LEFTPADDING', (0, 0), (-1, -1), 5),
        ('RIGHTPADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(pipeline_table)

    # Page Break to Page 2
    story.append(PageBreak())

    # 4. Core Functional Modules
    story.append(Paragraph("4. Core Functional Modules", section_heading))
    
    story.append(Paragraph("A. Conversational Multi-Step Form Wizard (`/create`)", subsection_heading))
    story.append(Paragraph("Guides applicants step-by-step to enter information needs, select target Public Authorities (e.g., Municipal Corporation, PWD, Health, Revenue), and establish chronological date boundaries with interactive validation.", body_style))
    
    story.append(Paragraph("B. AI/NLP Entity & Intent Extraction Pipeline (`/processing`)", subsection_heading))
    story.append(Paragraph("Analyzes unstructured requirement text to classify user intent (Status Inquiry, Financial Inspection, Grievance Tracking) and extract key entities (dates, monetary amounts, documents, vendor details) for query generation.", body_style))

    story.append(Paragraph("C. Real-Time Draft Quality Analyzer (`/draft-preview`)", subsection_heading))
    story.append(Paragraph("Evaluates draft viability across three dimensions: <i>Clarity</i> (linguistic specificity), <i>Completeness</i> (authority, department, and timeline presence), and <i>Relevance</i> (question count and alignment), generating an overall score.", body_style))

    story.append(Paragraph("D. Dynamic Draft Editor & Management (`/draft-editor`, `/my-drafts`)", subsection_heading))
    story.append(Paragraph("Presents generated applications in standard statutory RTI layout (Subject Line, Section 6(1) preamble, numbered queries, declaration). Users can reorder, edit, delete, or add questions, and copy or export drafts.", body_style))

    story.append(Paragraph("E. RTI Guidelines & Legal Knowledge Hub (`/guidelines`, `/help`)", subsection_heading))
    story.append(Paragraph("Provides an educational reference on RTI Act 2005 provisions, fee payment methods (Court Fee Stamp, IPO, DD), 30-day PIO response mandates, 48-hour life/liberty timelines, and appeal mechanisms.", body_style))
    story.append(Spacer(1, 4))

    # 5. Technology Stack
    story.append(Paragraph("5. Technology Stack", section_heading))
    tech_data = [
        [Paragraph("<b>Layer</b>", table_cell_bold), Paragraph("<b>Technologies Used</b>", table_cell_bold), Paragraph("<b>Key Responsibilities</b>", table_cell_bold)],
        [Paragraph("Frontend", table_cell), Paragraph("React.js 18 (Vite), Bootstrap 5, Custom CSS", table_cell), Paragraph("Responsive Single Page Application with dynamic form wizards & UI", table_cell)],
        [Paragraph("State & Routing", table_cell), Paragraph("React Context API, React Router DOM v6", table_cell), Paragraph("Manages Auth, Drafts, Toast notifications, and client routing", table_cell)],
        [Paragraph("Backend API", table_cell), Paragraph("Python 3.10+, Flask, Flask-CORS", table_cell), Paragraph("RESTful microservices for auth, drafting CRUD, and NLP analysis", table_cell)],
        [Paragraph("NLP Pipeline", table_cell), Paragraph("Entity & Pattern Extraction, Rule Synthesizer", table_cell), Paragraph("Extracts keywords, intents, and formats Section 6(1) query points", table_cell)]
    ]
    tech_table = Table(tech_data, colWidths=[85, 180, 240])
    tech_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#e2e8f0")),
        ('BOX', (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#e2e8f0")),
        ('TOPPADDING', (0, 0), (-1, -1), 2.5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2.5),
        ('LEFTPADDING', (0, 0), (-1, -1), 5),
        ('RIGHTPADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(tech_table)
    story.append(Spacer(1, 4))

    # 6. Societal Impact & Future Scope
    story.append(Paragraph("6. Expected Societal Impact & Future Enhancements", section_heading))
    story.append(Paragraph("• <b>Civic Empowerment:</b> Democratizes legal drafting for ordinary citizens, reducing rejection rates and administrative friction.", bullet_style))
    story.append(Paragraph("• <b>Administrative Efficiency:</b> Precise, well-scoped queries reduce ambiguity for Public Information Officers, accelerating turnaround times.", bullet_style))
    story.append(Paragraph("• <b>Multilingual Support:</b> Future integration of Indian regional language models (Hindi, Tamil, Telugu, Bengali) and Voice-to-Text.", bullet_style))
    story.append(Paragraph("• <b>Direct Portal Integration:</b> Direct submission integration with Central & State online RTI portals (e.g., rtionline.gov.in).", bullet_style))
    story.append(Spacer(1, 4))

    # 7. Keywords
    keywords_text = (
        "<b>Keywords:</b> Right to Information (RTI) Act 2005, Natural Language Processing (NLP), "
        "AI Drafting Assistant, Civic Technology, E-Governance, Legal Informatics, React.js, Flask REST API."
    )
    story.append(Paragraph(keywords_text, body_style))

    # Build document
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"PDF generated successfully: {output_filename}")


if __name__ == "__main__":
    generate_pdf()
