import { createContext, useContext, useState, useEffect } from 'react'

const DraftContext = createContext(null)

const DEMO_DRAFTS = [
  {
    id: 'draft_001',
    title: 'Streetlight Installation Details',
    requirement: 'I want to know how many streetlights were installed in my area during the last two years and how much was spent on the work.',
    publicAuthority: 'Municipal Corporation, Pune',
    department: 'Public Works Department',
    timePeriod: { from: '2024-01-01', to: '2025-12-31' },
    responseFormat: 'electronic',
    status: 'completed',
    createdAt: '2026-07-15T10:30:00',
    updatedAt: '2026-07-15T11:15:00',
    questions: [
      'Total number of streetlights installed in Ward 12 between January 2024 and December 2025.',
      'Total expenditure incurred on the installation of streetlights in the specified period.',
      'Details of the contractor(s) awarded the installation work, including contract amount.'
    ],
    quality: { clarity: 'high', completeness: 'good', relevance: 'high' }
  },
  {
    id: 'draft_002',
    title: 'Road Repair Budget Allocation',
    requirement: 'I need to know the budget allocated for road repairs in my district during the current financial year and how much has been spent so far.',
    publicAuthority: 'District Collector Office, Pune',
    department: 'Road Development Division',
    timePeriod: { from: '2025-04-01', to: '2026-03-31' },
    responseFormat: 'printed',
    status: 'completed',
    createdAt: '2026-07-20T14:00:00',
    updatedAt: '2026-07-20T15:30:00',
    questions: [
      'Total budget allocated for road repair and maintenance in Pune District for the financial year 2025-2026.',
      'Total amount spent on road repairs as of the date of this application.',
      'List of roads repaired or maintained with corresponding expenditure details.'
    ],
    quality: { clarity: 'high', completeness: 'high', relevance: 'high' }
  },
  {
    id: 'draft_003',
    title: 'Public School Teacher Vacancies',
    requirement: 'How many teaching positions are currently vacant in government schools in my block and when were they last filled?',
    publicAuthority: 'Block Education Officer',
    department: 'Education Department',
    timePeriod: { from: '2024-01-01', to: '2026-08-01' },
    responseFormat: 'electronic',
    status: 'draft',
    createdAt: '2026-08-01T09:00:00',
    updatedAt: '2026-08-01T09:00:00',
    questions: [
      'Total number of sanctioned teaching positions in government schools under this block.',
      'Number of teaching positions currently vacant as of the date of this application.',
      'Date and details of the last recruitment drive to fill vacant teaching positions.'
    ],
    quality: { clarity: 'good', completeness: 'good', relevance: 'high' }
  },
  {
    id: 'draft_004',
    title: 'Water Supply Pipeline Project Status',
    requirement: 'I want to know the current status of the water supply pipeline project announced for our locality last year.',
    publicAuthority: 'Jal Board Authority',
    department: 'Water Supply Division',
    timePeriod: { from: '2025-01-01', to: '2026-08-01' },
    responseFormat: 'electronic',
    status: 'completed',
    createdAt: '2026-06-10T11:00:00',
    updatedAt: '2026-06-10T12:30:00',
    questions: [
      'Current status of the water supply pipeline project announced for Sector 5 locality in the year 2025.',
      'Expected date of completion and reasons for any delay, if applicable.',
      'Total budget sanctioned and expenditure incurred on the project so far.'
    ],
    quality: { clarity: 'high', completeness: 'high', relevance: 'high' }
  },
  {
    id: 'draft_005',
    title: 'Solid Waste Management Records',
    requirement: 'What is the daily solid waste collection data for my ward and who is the contractor handling waste management?',
    publicAuthority: 'Municipal Corporation, Pune',
    department: 'Sanitation Department',
    timePeriod: { from: '2026-01-01', to: '2026-07-31' },
    responseFormat: 'inspection',
    status: 'draft',
    createdAt: '2026-08-05T16:00:00',
    updatedAt: '2026-08-05T16:00:00',
    questions: [
      'Average daily solid waste collected from Ward 8 between January 2026 and July 2026.',
      'Name and details of the contractor responsible for solid waste management in Ward 8.',
      'Copy of the contract agreement between the Municipal Corporation and the waste management contractor.'
    ],
    quality: { clarity: 'good', completeness: 'good', relevance: 'good' }
  }
]

export function DraftProvider({ children }) {
  const [drafts, setDrafts] = useState([])
  const [currentDraft, setCurrentDraft] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem('rti_drafts')
    if (stored) {
      setDrafts(JSON.parse(stored))
    } else {
      localStorage.setItem('rti_drafts', JSON.stringify(DEMO_DRAFTS))
      setDrafts(DEMO_DRAFTS)
    }
  }, [])

  const saveDrafts = (updatedDrafts) => {
    localStorage.setItem('rti_drafts', JSON.stringify(updatedDrafts))
    setDrafts(updatedDrafts)
  }

  const addDraft = (draft) => {
    const newDraft = {
      ...draft,
      id: 'draft_' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'completed'
    }
    const updated = [newDraft, ...drafts]
    saveDrafts(updated)
    setCurrentDraft(newDraft)
    return newDraft
  }

  const updateDraft = (id, updates) => {
    const updated = drafts.map(d =>
      d.id === id ? { ...d, ...updates, updatedAt: new Date().toISOString() } : d
    )
    saveDrafts(updated)
    if (currentDraft && currentDraft.id === id) {
      setCurrentDraft({ ...currentDraft, ...updates })
    }
  }

  const deleteDraft = (id) => {
    const updated = drafts.filter(d => d.id !== id)
    saveDrafts(updated)
  }

  const getDraft = (id) => {
    return drafts.find(d => d.id === id)
  }

  const stats = {
    total: drafts.length,
    thisMonth: drafts.filter(d => {
      const created = new Date(d.createdAt)
      const now = new Date()
      return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear()
    }).length,
    completed: drafts.filter(d => d.status === 'completed').length,
    saved: drafts.filter(d => d.status === 'draft').length
  }

  return (
    <DraftContext.Provider value={{
      drafts, currentDraft, setCurrentDraft, addDraft, updateDraft, deleteDraft, getDraft, stats
    }}>
      {children}
    </DraftContext.Provider>
  )
}

export function useDrafts() {
  const context = useContext(DraftContext)
  if (!context) throw new Error('useDrafts must be used within DraftProvider')
  return context
}
