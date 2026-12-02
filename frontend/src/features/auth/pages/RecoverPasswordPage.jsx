import { useState } from 'react'
import { Link as RouterLink, Navigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import AuthLayout from '../components/AuthLayout.jsx'
import { useAuth } from '../../../shared/context/useAuth.js'
import { ROUTES, getDashboardRoute } from '../../../shared/routes.js'

const RecoverPasswordPage = () => {
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const { resetPassword, isAuthenticated, user } = useAuth()

  if (isAuthenticated) return <Navigate to={getDashboardRoute(user?.rol)} replace />

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    setSuccess(false)
    if (password.length < 8) return setError('La contraseña debe tener al menos 8 caracteres.')
    if (password !== confirmPassword) return setError('Las contraseñas no coinciden.')
    try {
      resetPassword(correo, password)
      setSuccess(true)
      setPassword('')
      setConfirmPassword('')
    } catch (resetError) {
      setError(resetError.message || 'No fue posible actualizar la contraseña.')
    }
  }

  return (
    <AuthLayout eyebrow="RECUPERA EL ACCESO" title="Volvamos a poner el viaje en marcha." description="En esta versión demostrativa puedes actualizar la contraseña de una cuenta registrada en este navegador.">
      {error && <Alert severity="error" role="alert">{error}</Alert>}
      {success && <Alert severity="success" role="status">Contraseña actualizada. Ya puedes iniciar sesión.</Alert>}
      <Stack component="form" spacing={2} onSubmit={handleSubmit} noValidate>
        <TextField label="Correo electrónico de la cuenta" type="email" value={correo} onChange={(event) => setCorreo(event.target.value)} autoComplete="email" required fullWidth />
        <TextField label="Nueva contraseña" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" required fullWidth />
        <TextField label="Confirmar nueva contraseña" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" required fullWidth />
        <Button type="submit" variant="contained" color="secondary" size="large" fullWidth disabled={!correo.trim() || !password || !confirmPassword}>Actualizar contraseña</Button>
      </Stack>
      <Button component={RouterLink} to={ROUTES.login} variant="text" sx={{ alignSelf: 'center' }}>Volver al inicio de sesión</Button>
      <Typography variant="caption" color="text.secondary">No utilices contraseñas reales: este proyecto guarda datos de demostración en localStorage.</Typography>
    </AuthLayout>
  )
}

export default RecoverPasswordPage
