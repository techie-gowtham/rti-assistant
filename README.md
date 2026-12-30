# AI-Based RTI Application Drafting Assistant

A civic-tech web application that helps citizens draft clear, structured RTI (Right to Information) applications using AI and Natural Language Processing.

## 🌟 Features

- **Natural Language Input** — Describe your requirement in plain language
- **AI-Powered Draft Generation** — Automatic structuring of RTI applications
- **Draft Quality Analysis** — Clarity, completeness, and relevance scoring
- **Full Draft Editor** — Add, remove, and edit questions and details
- **Copy & Download** — Export your draft as text
- **Saved Drafts** — Manage all your RTI drafts in one place
- **RTI Guidelines** — Educational reference about the RTI Act
- **Responsive Design** — Works on desktop, tablet, and mobile

## 🛠️ Technology Stack

### Frontend
- **React** (Vite)
- **Bootstrap 5**
- **React Router**
- **React Icons**
- **CSS** (Custom design system)

### Backend
- **Python**
- **Flask**
- **Mock NLP Processing** (designed for real model integration)

## 📁 Project Structure

```
RTI Project/
├── frontend/              # React application
│   ├── src/
│   │   ├── components/    # Navbar, Footer, DashboardLayout
│   │   ├── context/       # AuthContext, DraftContext, ToastContext
│   │   ├── hooks/         # useScrollReveal
│   │   ├── pages/         # All 11 page components
│   │   └── styles/        # Global CSS, animations
│   ├── package.json
│   └── vite.config.js
│
├── backend/               # Python Flask API
│   ├── app.py             # Main Flask application
│   └── requirements.txt   # Python dependencies
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Python (3.10+)
- npm

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:3000`

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python app.py
```

The backend runs at `http://localhost:5000`

## 📱 Pages

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Hero, features, how-it-works, about RTI |
| Login | `/login` | Sign in / Sign up |
| Dashboard | `/dashboard` | Stats, recent drafts, quick actions |
| Create RTI | `/create` | Multi-step form wizard |
| AI Processing | `/processing` | Animated AI analysis screen |
| Draft Preview | `/draft-preview` | Document view + quality panel |
| Draft Editor | `/draft-editor/:id` | Full editable draft |
| My Drafts | `/my-drafts` | All saved drafts with search/filter |
| Guidelines | `/guidelines` | RTI Act FAQ accordion |
| Help | `/help` | Usage guide + FAQs |
| Settings | `/settings` | Profile and preferences |

## ⚠️ Disclaimer

This system provides AI-assisted drafting support for educational and project purposes. Users should verify the generated content and applicable RTI requirements before submitting an application. This is not affiliated with any government body.

## 📄 License

Built as a final-year engineering project. © 2026 RTI Assistant.
