import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('echo_user')
    return saved ? JSON.parse(saved) : null
  })

  const signup = ({ name, email }) => {
    const newUser = { name, email, avatar: name[0].toUpperCase() }
    localStorage.setItem('echo_user', JSON.stringify(newUser))
    setUser(newUser)
  }

  const login = ({ email }) => {
    const saved = localStorage.getItem('echo_user')
    if (saved) {
      const existing = JSON.parse(saved)
      if (existing.email === email) {
        setUser(existing)
        return true
      }
    }
    const demoUser = { name: email.split('@')[0], email, avatar: email[0].toUpperCase() }
    localStorage.setItem('echo_user', JSON.stringify(demoUser))
    setUser(demoUser)
    return true
  }

  const logout = () => {
    localStorage.removeItem('echo_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
