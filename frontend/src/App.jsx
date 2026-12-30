import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import CreateRTI from './pages/CreateRTI'
import AIProcessing from './pages/AIProcessing'
import DraftPreview from './pages/DraftPreview'
import DraftEditor from './pages/DraftEditor'
import MyDrafts from './pages/MyDrafts'
import Guidelines from './pages/Guidelines'
import Help from './pages/Help'
import Settings from './pages/Settings'
import { AuthProvider } from './context/AuthContext'
import { DraftProvider } from './context/DraftContext'
import { ToastProvider } from './context/ToastContext'

function App() {
  return (
    <AuthProvider>
      <DraftProvider>
        <ToastProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/create" element={<CreateRTI />} />
              <Route path="/processing" element={<AIProcessing />} />
              <Route path="/draft-preview" element={<DraftPreview />} />
              <Route path="/draft-editor" element={<DraftEditor />} />
              <Route path="/draft-editor/:id" element={<DraftEditor />} />
              <Route path="/my-drafts" element={<MyDrafts />} />
              <Route path="/guidelines" element={<Guidelines />} />
              <Route path="/help" element={<Help />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Router>
        </ToastProvider>
      </DraftProvider>
    </AuthProvider>
  )
}

export default App
