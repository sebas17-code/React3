import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './authContext.js'
import {
  authenticateUser,
  clearSession,
  getStoredSession,
  registerUser,
  resetUserPassword,
  saveSession,
} from '../services/userService.js'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getStoredSession())

  const login = useCallback((correo, password, remember = true) => {
    const nextUser = authenticateUser(correo, password)
    saveSession(nextUser, remember)
    setUser(nextUser)
    return nextUser
  }, [])

  const register = useCallback((userData) => registerUser(userData), [])
  const logout = useCallback(() => {
    clearSession()
    setUser(null)
  }, [])
  const resetPassword = useCallback((correo, password) => resetUserPassword(correo, password), [])
  const refreshSession = useCallback(() => {
    const nextUser = getStoredSession()
    setUser(nextUser)
    return nextUser
  }, [])

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    isAdmin: user?.rol === 'admin',
    isClient: user?.rol === 'cliente',
    login,
    register,
    logout,
    resetPassword,
    refreshSession,
  }), [user, login, register, logout, resetPassword, refreshSession])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
