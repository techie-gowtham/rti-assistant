# AI-Based RTI Application Drafting Assistant — Technologies, Languages & APIs

**Project Name:** RTI Assistant (`v1.0.0`)  
**Domain:** Civic-Tech / E-Governance (RTI Act, 2005)  
**Live Website:** https://rti-assistant-ai.netlify.app  
**Hosting Platform:** Netlify (Static SPA + Offline Fallback)  

---

## 1. System Architecture Overview

The website uses a **decoupled full-stack architecture** consisting of a React 18 Single Page Application (SPA) built with Vite and a Python Flask REST API backend. The frontend helper (`frontend/src/utils/api.js`) probes `/api/health` with a 1.5-second `AbortController` timeout and automatically falls back to browser `localStorage` and client-side mock NLP drafting whenever the backend is unreachable (such as on static Netlify hosting).

---

## 2. Programming, Styling & Configuration Languages

*(Counts exclude `node_modules` and auto-generated `package-lock.json`.)*

| Language / Format | Extensions | Files | Non-Empty Lines | Role in RTI Project |
| :--- | :--- | :--- | :--- | :--- |
| **JavaScript (ES6+) / JSX** | `.jsx`, `.js` | 20 `.jsx` + 3 `.js` | ~3,451 | React UI components, pages, contexts, hooks, Vite config, API client (`api.js`), client-side PDF generator (`pdfGenerator.js`), and offline NLP fallback. |
| **CSS3** | `.css` | 15 files | ~3,277 | Custom design system (`global.css`), keyframe animations (`animations.css`), page/component stylesheets, responsive layouts, and inline SVG data-URI icons. |
| **Python 3** | `.py` | 2 files | ~762 | Flask REST API backend with rule-based NLP pipeline (`backend/app.py`) and ReportLab PDF abstract script (`generate_abstract_pdf.py`). |
| **HTML5** | `.html` | 2 files | ~110 | Vite SPA entry document (`frontend/index.html`) with Google Fonts preconnect and root redirect launcher (`index.html`). |
| **JSON** | `.json` | 2 (+ lockfile) | ~28* | NPM manifest (`frontend/package.json`) and Netlify project link (`.netlify/state.json`). |
| **TOML / Batch / MD / Text** | `.toml`, `.bat`, `.md`, `.txt` | 5 files | ~156 | Netlify config (`netlify.toml`), Windows launcher (`run_project.bat`), `README.md`, `requirements.txt`, and `_redirects`. |

---

## 3. Frontend Technologies, Frameworks & Packages (`frontend/package.json`)

| Technology | Package Name | Version | Type | Purpose in Website |
| :--- | :--- | :--- | :--- | :--- |
| **React** | `react` | `^18.3.1` | Dependency | Component-based UI library using Hooks (`useState`, `useEffect`, `useRef`, `useContext`) and Context API. |
| **React DOM** | `react-dom` | `^18.3.1` | Dependency | Renders the React tree into `#root` via `ReactDOM.createRoot`. |
| **React Router DOM** | `react-router-dom` | `^6.26.0` | Dependency | Client-side SPA routing across 12 route patterns (11 page components). |
| **Bootstrap 5** | `bootstrap` | `^5.3.3` | Dependency | Responsive grid, layout utilities, and JS bundle (`bootstrap.bundle.min.js`). |
| **React Icons** | `react-icons` | `^5.3.0` | Dependency | Vector icon library using the Feather Icons pack (`react-icons/fi`). |
| **jsPDF** | `jspdf` | `^4.2.1` | Dependency | Client-side PDF generator producing printable A4 Form A RTI drafts (`pdfGenerator.js`). |
| **Vite** | `vite` | `^5.4.0` | DevDep | ES-module dev server (port 3000), HMR, `/api` proxy to Flask (`:5000`), and production bundler. |
| **Vite React Plugin** | `@vitejs/plugin-react` | `^4.3.1` | DevDep | JSX transform and React Fast Refresh during development. |
| **React Type Defs** | `@types/react`, `@types/react-dom` | `^18.3.x` | DevDep | IDE IntelliSense and type metadata for React 18 APIs. |

- **State Management:** React Context API — `AuthContext.jsx`, `DraftContext.jsx` (CRUD + 5 seeded demo drafts + stats), `ToastContext.jsx`.
- **Custom Hook:** `useScrollReveal.jsx` wrapping `IntersectionObserver`.
- **Shared Layout:** `Navbar`, `Footer`, and `DashboardLayout`.
- **Typography:** Google Fonts `Inter` (weights 300–800).

---

## 4. Backend Technologies, Libraries & NLP Pipeline (`backend/requirements.txt`)

| Technology | Version | Category | Purpose in Project |
| :--- | :--- | :--- | :--- |
| **Python** | 3.10+ (3.13 local) | Runtime | Primary backend runtime powering REST API routes, NLP logic, and helper PDF scripts. |
| **Flask** | `>=3.0.0` | PyPI Package | Lightweight WSGI web framework serving JSON REST endpoints on `0.0.0.0:5000`. |
| **Flask-CORS** | `>=4.0.0` | PyPI Package | Enables Cross-Origin Resource Sharing for React frontend requests. |
| **python-dotenv** | `>=1.0.0` | PyPI Package | Listed for future `.env` configuration (not yet imported in `app.py`). |
| **ReportLab** | `5.0.1` (local) | Tooling Script | PDF engine used by `generate_abstract_pdf.py` and this documentation report. |
| **Python Stdlib** | Built-in | Core Modules | `re` (regex NLP), `uuid` (IDs & tokens), `datetime` (timestamps), `os`, `json`. |

- **Built-In Mock NLP Engine (`backend/app.py`):**
  - `analyze_requirement()` — regex extraction (dates, quantities, amounts, documents), keyword intent classification, stop-word key-term extraction, heuristic confidence score (capped at 0.95).
  - `generate_rti_questions()` — rule-based synthesizer generating structured Section 6(1) RTI questions (minimum 3 per application).
  - `assess_draft_quality()` — clarity, completeness, relevance, and normalized overall score (0–1).
- **Storage:** Prototype in-memory Python dictionaries (`users`, `drafts`, `sessions`).

---

## 5. Hosting, Build Configuration & Tooling

- **Netlify:** Hosts production build at `https://rti-assistant-ai.netlify.app` (Site ID: `bab1a158-8c56-4a4f-96ac-ab7edd3b0743`, build `npm run build`, publish `dist`).
- **SPA Redirect Rules:** `frontend/public/_redirects` and `.netlify/netlify.toml` rewrite `/*` to `/index.html` (HTTP 200).
- **Vite Dev Proxy:** `frontend/vite.config.js` proxies `/api` to `http://localhost:5000` (`changeOrigin: true`).
- **Environment Variable:** `VITE_API_URL` (optional backend base URL override; defaults to `http://localhost:5000`).
- **Windows Launcher:** `run_project.bat` checks Node.js & Python and starts Flask (`:5000`) and Vite (`:3000`).
- **Package Managers:** `npm` (frontend) and `pip` (backend).

---

## 6. APIs Inventory

### A. Internal Flask Backend REST API Endpoints (`http://localhost:5000`)

| Method | Endpoint Path | Status | Description | UI Wired |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/health` | 200 | Health check returning status, service name, version (`1.0.0`), and timestamp. | Yes |
| **POST** | `/api/auth/login` | 200 / 400 | Login with `email` & `password` (mock rule: `username@123`); returns `{ user, token }`. | Yes |
| **POST** | `/api/auth/signup` | 201 / 400 | Signup creating/updating user with `name`, `email`, `password`; returns `{ user, token }`. | Yes |
| **POST** | `/api/drafts/generate` | 201 / 400 | NLP analysis, question synthesis, quality scoring & draft creation. | Yes |
| **GET** | `/api/drafts` | 200 | List all in-memory drafts sorted newest-first. | Ready* |
| **GET** | `/api/drafts/<draft_id>` | 200 / 404 | Fetch a single draft by ID. | Ready* |
| **PUT** | `/api/drafts/<draft_id>` | 200 / 404 | Update draft fields; recalculates quality if `questions` changed. | Ready* |
| **DELETE** | `/api/drafts/<draft_id>` | 200 / 404 | Delete a draft from in-memory storage. | Ready* |
| **POST** | `/api/drafts/<draft_id>/analyze` | 200 / 404 | Re-run quality analysis on an existing draft. | Ready* |

*\*Ready: Implemented on the Flask backend; the React UI currently manages saved draft CRUD locally in `DraftContext.jsx` via `localStorage`.*

### B. Browser / Web APIs Used in Frontend

| Web API | Interface | Used In | Functionality |
| :--- | :--- | :--- | :--- |
| **Fetch API** | `fetch()` | `utils/api.js` | HTTP GET/POST calls to the Flask REST API. |
| **AbortController API** | `new AbortController()` | `utils/api.js` | 1.5-second timeout check on `/api/health`. |
| **localStorage API** | `window.localStorage` | `AuthContext`, `DraftContext` | Stores `rti_user`, `rti_registered_users`, `rti_explicit_guest`, `rti_drafts`. |
| **sessionStorage API** | `window.sessionStorage` | `CreateRTI`, `AIProcessing` | Passes `rti_form_data` across routes during processing. |
| **Clipboard API** | `navigator.clipboard` | `DraftPreview`, `DraftEditor` | One-click copy of formatted RTI text. |
| **IntersectionObserver** | `new IntersectionObserver` | `hooks/useScrollReveal.jsx` | Scroll-reveal entrance animations. |
| **Window Location API** | `window.location.replace` | `index.html` (both) | Redirects `file://` opens to the hosted Netlify URL. |

### C. External Services, CDNs & Reference Portals

| Service / Resource | Domain | Integration | Role |
| :--- | :--- | :--- | :--- |
| **Google Fonts API** | `fonts.googleapis.com` | Active CDN | Loads `Inter` font family (weights 300–800). |
| **RTI Online Portal** | `rtionline.gov.in` | External Link | Central RTI filing portal linked from `/guidelines`. |
| **CIC Portal** | `cic.gov.in` | External Link | Central Information Commission link on `/guidelines`. |
| **Legislative Dept.** | `legislative.gov.in` | External Link | Indian statutes reference linked from `/guidelines`. |

> **Note on AI / Third-Party APIs:** No external paid AI/LLM APIs (OpenAI, Gemini, Anthropic, Hugging Face) and no cloud databases (Firebase, Supabase, MongoDB) are currently connected. NLP parsing, drafting, and quality scoring run locally using deterministic Python/JavaScript logic.

---

## 7. Website Pages & Routing Map (`frontend/src/App.jsx`)

| Route Path | Page Component | Key Technical Functionality |
| :--- | :--- | :--- |
| `/` | `Landing` | Hero, features, how-it-works, RTI Act overview (scroll-reveal animations). |
| `/login` | `Login` | Sign in, sign up (`username@123`), and Guest access. |
| `/dashboard` | `Dashboard` | Summary KPI cards, recent drafts list, quick actions. |
| `/create` | `CreateRTI` | Multi-step guided form wizard storing payload in `sessionStorage`. |
| `/processing` | `AIProcessing` | Animated 4-step pipeline calling `/api/drafts/generate` (or offline mock). |
| `/draft-preview` | `DraftPreview` | Form A document view, quality panel, copy & jsPDF export. |
| `/draft-editor`, `/:id` | `DraftEditor` | Interactive editor to add/edit/remove questions, save, copy, export PDF. |
| `/my-drafts` | `MyDrafts` | Saved drafts table with search, status filtering, and delete actions. |
| `/guidelines` | `Guidelines` | RTI Act 2005 educational accordion and official portal links. |
| `/help` | `Help` | Usage guide, FAQs, and data-storage transparency note. |
| `/settings` | `Settings` | Applicant profile management persisted to `localStorage`. |
