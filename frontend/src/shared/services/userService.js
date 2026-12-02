import { ADMIN_DEMO, STORAGE_KEYS, USER_ROLES } from './authConfig.js'

const canUseStorage = () => typeof window !== 'undefined' && Boolean(window.localStorage)

const readStorage = (key, fallback) => {
  if (!canUseStorage()) return fallback
  try {
    const rawValue = window.localStorage.getItem(key)
    return rawValue ? JSON.parse(rawValue) : fallback
  } catch {
    return fallback
  }
}

const saveStorage = (key, value) => {
  if (!canUseStorage()) throw new Error('El almacenamiento local no está disponible en este navegador.')
  window.localStorage.setItem(key, JSON.stringify(value))
}

const generateId = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`

export const sanitizeUser = (user) => {
  if (!user) return null
  const { password: _password, ...publicUser } = user
  return publicUser
}

export const initializeUsers = () => {
  const savedUsers = readStorage(STORAGE_KEYS.users, [])
  const users = Array.isArray(savedUsers) ? [...savedUsers] : []
  const adminIndex = users.findIndex((user) => user?.correo?.toLowerCase() === ADMIN_DEMO.correo.toLowerCase())

  if (adminIndex === -1) {
    users.unshift({ ...ADMIN_DEMO })
    saveStorage(STORAGE_KEYS.users, users)
  } else if (!users[adminIndex].id || !users[adminIndex].rol) {
    users[adminIndex] = { ...ADMIN_DEMO, ...users[adminIndex], rol: USER_ROLES.ADMIN }
    saveStorage(STORAGE_KEYS.users, users)
  }

  return users
}

export const getUsers = () => initializeUsers().map(sanitizeUser)

export const registerUser = (userData) => {
  const users = initializeUsers()
  const nombre = userData.nombre?.trim()
  const correo = userData.correo?.trim().toLowerCase()
  const telefono = userData.telefono?.trim() || ''
  const password = userData.password || ''

  if (!nombre || !correo || !password) throw new Error('Completa los campos obligatorios.')
  if (users.some((user) => user.correo?.toLowerCase() === correo)) throw new Error('Este correo electrónico ya está registrado.')
  if (password.length < 8) throw new Error('La contraseña debe tener al menos 8 caracteres.')

  const newUser = {
    id: generateId(),
    nombre,
    correo,
    telefono,
    password,
    rol: USER_ROLES.CLIENT,
    estado: 'activo',
    creadoEn: new Date().toISOString(),
  }

  users.push(newUser)
  saveStorage(STORAGE_KEYS.users, users)
  return sanitizeUser(newUser)
}

export const authenticateUser = (correo, password) => {
  const users = initializeUsers()
  const normalizedEmail = correo?.trim().toLowerCase()
  const user = users.find((item) => item.correo?.toLowerCase() === normalizedEmail)

  if (!user || user.password !== password) throw new Error('Correo electrónico o contraseña incorrectos.')
  if (user.estado !== 'activo') throw new Error('Esta cuenta se encuentra desactivada.')
  return sanitizeUser(user)
}

export const saveSession = (user, remember = true) => {
  const session = JSON.stringify({ userId: user.id, rol: user.rol })
  window.localStorage.removeItem(STORAGE_KEYS.session)
  window.sessionStorage.removeItem(STORAGE_KEYS.session)
  const storage = remember ? window.localStorage : window.sessionStorage
  storage.setItem(STORAGE_KEYS.session, session)
}

export const getStoredSession = () => {
  try {
    const rawSession = window.sessionStorage.getItem(STORAGE_KEYS.session)
      || window.localStorage.getItem(STORAGE_KEYS.session)
    if (!rawSession) return null
    const session = JSON.parse(rawSession)
    const user = initializeUsers().find((item) => item.id === session.userId)
    if (!user || user.estado !== 'activo' || user.rol !== session.rol) {
      clearSession()
      return null
    }
    return sanitizeUser(user)
  } catch {
    clearSession()
    return null
  }
}

export const clearSession = () => {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(STORAGE_KEYS.session)
  window.sessionStorage.removeItem(STORAGE_KEYS.session)
}

// Recuperación demostrativa: no verifica identidad ni envía correos.
export const resetUserPassword = (correo, newPassword) => {
  const users = initializeUsers()
  const email = correo?.trim().toLowerCase()
  const userIndex = users.findIndex((user) => user.correo?.toLowerCase() === email)
  if (userIndex === -1) throw new Error('No existe una cuenta con ese correo electrónico.')
  if (!newPassword || newPassword.length < 8) throw new Error('La contraseña debe tener al menos 8 caracteres.')
  users[userIndex] = { ...users[userIndex], password: newPassword }
  saveStorage(STORAGE_KEYS.users, users)
  return true
}

export const updateUser = (userId, updatedData) => {
  const users = initializeUsers()
  const userIndex = users.findIndex((user) => user.id === userId)
  if (userIndex === -1) throw new Error('Usuario no encontrado.')

  const currentUser = users[userIndex]
  const changes = {}
  if (typeof updatedData.nombre === 'string') changes.nombre = updatedData.nombre.trim()
  if (typeof updatedData.telefono === 'string') changes.telefono = updatedData.telefono.trim()
  if (typeof updatedData.correo === 'string') changes.correo = updatedData.correo.trim().toLowerCase()
  if (Object.hasOwn(updatedData, 'rol')) {
    if (![USER_ROLES.ADMIN, USER_ROLES.CLIENT].includes(updatedData.rol)) throw new Error('El rol seleccionado no es válido.')
    changes.rol = updatedData.rol
  }
  if (Object.hasOwn(updatedData, 'estado')) {
    if (!['activo', 'inactivo'].includes(updatedData.estado)) throw new Error('El estado seleccionado no es válido.')
    changes.estado = updatedData.estado
  }

  const nextEmail = changes.correo || currentUser.correo
  if (users.some((user) => user.id !== userId && user.correo?.toLowerCase() === nextEmail)) {
    throw new Error('El correo ya pertenece a otro usuario.')
  }
  users[userIndex] = { ...currentUser, ...changes }
  saveStorage(STORAGE_KEYS.users, users)
  return sanitizeUser(users[userIndex])
}
