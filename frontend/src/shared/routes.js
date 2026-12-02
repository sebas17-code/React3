export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/registro',
  recoverPassword: '/recuperar-contrasena',
  clientDashboard: '/cliente/dashboard',
  adminDashboard: '/admin/dashboard',
}

export const getDashboardRoute = (role) =>
  role === 'admin' ? ROUTES.adminDashboard : ROUTES.clientDashboard
