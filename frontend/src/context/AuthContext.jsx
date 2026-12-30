import { createContext, useContext, useState, useEffect } from 'react'
import { apiLogin, apiSignup } from '../utils/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      const stored = localStorage.getItem('rti_user')
      if (stored) {
        const parsed = JSON.parse(stored)
        // If it was the old automatic guest user, clear it so user can log in with their real account
        const isExplicitGuest = localStorage.getItem('rti_explicit_guest') === 'true'
        if (parsed?.email === 'guest@rtiassistant.ai' && !isExplicitGuest) {
          localStorage.removeItem('rti_user')
          setUser(null)
        } else {
          setUser(parsed)
        }
      } else {
        setUser(null)
      }
    } catch (e) {
      console.error('Failed to parse user session', e)
      setUser(null)
    }
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    const cleanEmail = email.trim().toLowerCase()
    const cleanPassword = password.trim()
    const username = cleanEmail.split('@')[0].trim().toLowerCase()
    const expectedPassword = `${username}@123`

    if (!cleanEmail || !cleanPassword) {
      throw new Error('Please enter both your email address and password.')
    }

    if (cleanPassword.toLowerCase() !== expectedPassword) {
      throw new Error(`Invalid password! Password must be in the format: username@123 (e.g., ${username || 'user'}@123)`)
    }
    
    // 1. Try Backend API
    const apiData = await apiLogin(cleanEmail, cleanPassword)
    if (apiData && apiData.user) {
      localStorage.removeItem('rti_explicit_guest')
      localStorage.setItem('rti_user', JSON.stringify(apiData.user))
      setUser(apiData.user)
      return apiData.user
    }

    // 2. Client-side / Offline fallback
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const registeredUsers = JSON.parse(localStorage.getItem('rti_registered_users') || '[]')
          const existing = registeredUsers.find(u => u.email?.toLowerCase() === cleanEmail)

          let userData
          if (existing) {
            userData = {
              id: existing.id || 'usr_' + Date.now(),
              name: existing.name,
              email: existing.email,
              address: existing.address || '',
              phone: existing.phone || '',
              joinedDate: existing.joinedDate || new Date().toISOString().split('T')[0]
            }
          } else {
            // Extract clean formatted name from email (e.g. gopika.b@gmail.com -> Gopika B)
            const namePart = cleanEmail.split('@')[0].replace(/[._-]/g, ' ')
            const formattedName = namePart
              .split(' ')
              .filter(Boolean)
              .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
              .join(' ') || 'User'

            userData = {
              id: 'usr_' + Date.now(),
              name: formattedName,
              email: cleanEmail,
              address: '',
              phone: '',
              joinedDate: new Date().toISOString().split('T')[0]
            }
            // Save to registered list
            registeredUsers.push({ ...userData, password: cleanPassword })
            localStorage.setItem('rti_registered_users', JSON.stringify(registeredUsers))
          }

          localStorage.removeItem('rti_explicit_guest')
          localStorage.setItem('rti_user', JSON.stringify(userData))
          setUser(userData)
          resolve(userData)
        } catch (err) {
          reject(new Error('Login failed. Please try again.'))
        }
      }, 400)
    })
  }

  const signup = async (name, email, password) => {
    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()
    const cleanPassword = password.trim()
    const username = cleanEmail.split('@')[0].trim().toLowerCase()
    const expectedPassword = `${username}@123`

    if (!cleanName || !cleanEmail || !cleanPassword) {
      throw new Error('Please fill in all required fields.')
    }

    if (cleanPassword.toLowerCase() !== expectedPassword) {
      throw new Error(`Password must follow the required format: username@123 (e.g., ${username || 'name'}@123)`)
    }

    // 1. Try Backend API
    const apiData = await apiSignup(cleanName, cleanEmail, cleanPassword)
    if (apiData && apiData.user) {
      localStorage.removeItem('rti_explicit_guest')
      localStorage.setItem('rti_user', JSON.stringify(apiData.user))
      setUser(apiData.user)
      return apiData.user
    }

    // 2. Client-side / Offline fallback
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const registeredUsers = JSON.parse(localStorage.getItem('rti_registered_users') || '[]')
          const existingIndex = registeredUsers.findIndex(u => u.email?.toLowerCase() === cleanEmail)

          const userData = {
            id: 'usr_' + Date.now(),
            name: cleanName,
            email: cleanEmail,
            address: '',
            phone: '',
            joinedDate: new Date().toISOString().split('T')[0]
          }

          if (existingIndex >= 0) {
            registeredUsers[existingIndex] = { ...userData, password: cleanPassword }
          } else {
            registeredUsers.push({ ...userData, password: cleanPassword })
          }

          localStorage.setItem('rti_registered_users', JSON.stringify(registeredUsers))
          localStorage.removeItem('rti_explicit_guest')
          localStorage.setItem('rti_user', JSON.stringify(userData))
          setUser(userData)
          resolve(userData)
        } catch (err) {
          reject(new Error('Sign up failed. Please try again.'))
        }
      }, 400)
    })
  }

  const continueAsGuest = () => {
    const guestUser = {
      id: 'usr_guest',
      name: 'Guest User',
      email: 'guest@rtiassistant.ai',
      address: '',
      phone: '',
      joinedDate: new Date().toISOString().split('T')[0]
    }
    localStorage.setItem('rti_explicit_guest', 'true')
    localStorage.setItem('rti_user', JSON.stringify(guestUser))
    setUser(guestUser)
    return guestUser
  }

  const logout = () => {
    localStorage.removeItem('rti_user')
    localStorage.removeItem('rti_explicit_guest')
    setUser(null)
  }

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates }
    localStorage.setItem('rti_user', JSON.stringify(updated))
    setUser(updated)

    try {
      const registeredUsers = JSON.parse(localStorage.getItem('rti_registered_users') || '[]')
      const idx = registeredUsers.findIndex(u => u.email?.toLowerCase() === updated.email?.toLowerCase())
      if (idx >= 0) {
        registeredUsers[idx] = { ...registeredUsers[idx], ...updated }
        localStorage.setItem('rti_registered_users', JSON.stringify(registeredUsers))
      }
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, continueAsGuest, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
