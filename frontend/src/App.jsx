import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { AuthProvider } from './shared/context/AuthContext.jsx'
import { useAuth } from './shared/context/useAuth.js'
import ProtectedRoute from './shared/components/ProtectedRoute.jsx'
import { ROUTES, getDashboardRoute } from './shared/routes.js'

const LandingPage = lazy(() => import('./features/landing/pages/LandingPage.jsx'))
const LoginPage = lazy(() => import('./features/auth/pages/LoginPage.jsx'))
const RegisterPage = lazy(() => import('./features/auth/pages/RegisterPage.jsx'))
const RecoverPasswordPage = lazy(() => import('./features/auth/pages/RecoverPasswordPage.jsx'))
const ClientDashboard = lazy(() => import('./features/client/pages/ClientDashboard.jsx'))
const AdminDashboard = lazy(() => import('./features/admin/pages/AdminDashboard.jsx'))

const PageFallback = () => (
  <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', backgroundColor: 'background.default', gap: 2 }}>
    <CircularProgress color="primary" size={34} />
    <Typography variant="body2" color="text.secondary">Preparando tu próximo horizonte…</Typography>
  </Box>
)

const GuestOnlyRoute = () => {
  const { isAuthenticated, user } = useAuth()
  return isAuthenticated ? <Navigate to={getDashboardRoute(user?.rol)} replace /> : <Outlet />
}

const RouterContent = () => (
  <Suspense fallback={<PageFallback />}>
    <Routes>
      <Route path={ROUTES.home} element={<LandingPage />} />
      <Route element={<GuestOnlyRoute />}>
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route path={ROUTES.register} element={<RegisterPage />} />
        <Route path={ROUTES.recoverPassword} element={<RecoverPasswordPage />} />
      </Route>
      <Route element={<ProtectedRoute allowedRole="cliente" />}>
        <Route path={ROUTES.clientDashboard} element={<ClientDashboard />} />
      </Route>
      <Route element={<ProtectedRoute allowedRole="admin" />}>
        <Route path={ROUTES.adminDashboard} element={<AdminDashboard />} />
      </Route>
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  </Suspense>
)

const App = () => {
  const baseUrl = import.meta.env.BASE_URL
  const basename = baseUrl === '/' ? undefined : baseUrl.replace(/\/$/, '')

  return (
    <BrowserRouter basename={basename}>
      <AuthProvider>
        <RouterContent />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
