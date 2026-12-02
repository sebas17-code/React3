import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import { ROUTES, getDashboardRoute } from '../routes.js'

const ProtectedRoute = ({ allowedRole }) => {
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) return <Navigate to={ROUTES.login} replace state={{ from: location }} />
  if (allowedRole && user?.rol !== allowedRole) return <Navigate to={getDashboardRoute(user?.rol)} replace />
  return <Outlet />
}

export default ProtectedRoute
