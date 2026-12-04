import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded'
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import ConfirmationNumberRoundedIcon from '@mui/icons-material/ConfirmationNumberRounded'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded'
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded'
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import Groups2OutlinedIcon from '@mui/icons-material/Groups2Outlined'
import EventNoteRoundedIcon from '@mui/icons-material/EventNoteRounded'
import Brand from './Brand.jsx'
import { useAuth } from '../context/useAuth.js'
import { ROUTES } from '../routes.js'

const clientItems = [
  { label: 'Mi resumen', href: '#resumen', icon: <DashboardRoundedIcon /> },
  { label: 'Mi próximo viaje', href: '#proximo-viaje', icon: <ConfirmationNumberRoundedIcon /> },
  { label: 'Destinos guardados', href: '#favoritos', icon: <FavoriteBorderRoundedIcon /> },
  { label: 'Viajes anteriores', href: '#historial', icon: <HistoryRoundedIcon /> },
  { label: 'Mi perfil', href: '#perfil', icon: <PersonOutlineRoundedIcon /> },
]

const adminItems = [
  { label: 'Vista general', href: '#resumen', icon: <DashboardRoundedIcon /> },
  { label: 'Reservas', href: '#reservas', icon: <EventNoteRoundedIcon /> },
  { label: 'Destinos', href: '#destinos', icon: <ExploreRoundedIcon /> },
  { label: 'Paquetes', href: '#paquetes', icon: <Inventory2OutlinedIcon /> },
  { label: 'Usuarios', href: '#usuarios', icon: <Groups2OutlinedIcon /> },
]

const DashboardLayout = ({ children, role = 'cliente', title = 'Mi espacio', subtitle = 'Tu viaje, a tu manera.' }) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const isAdmin = role === 'admin'
  const items = isAdmin ? adminItems : clientItems
  const initials = (user?.nombre || 'V').split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()

  const handleLogout = async () => {
    await logout()
    navigate(ROUTES.home, { replace: true })
  }

  const drawerContent = (
    <Stack sx={{ height: '100%', px: 2.5, py: 3 }}>
      <Box sx={{ px: 1, pb: 3 }}><Box component={RouterLink} to={ROUTES.home} sx={{ textDecoration: 'none' }}><Brand compact /></Box></Box>
      <Box sx={{ p: 2, mb: 2, backgroundColor: isAdmin ? 'rgba(12,83,100,.08)' : 'rgba(22,140,145,.09)' }}>
        <Typography variant="overline" color="text.secondary">{isAdmin ? 'ÁREA DE GESTIÓN' : 'TU ESPACIO DE VIAJE'}</Typography>
        <Typography variant="subtitle2" sx={{ mt: 0.5, color: 'primary.dark' }}>{isAdmin ? 'Panel administrativo' : 'Viaja a tu manera'}</Typography>
      </Box>
      <Typography variant="overline" color="text.secondary" sx={{ px: 1, mb: 1 }}>MENÚ</Typography>
      <List disablePadding sx={{ display: 'grid', gap: 0.5 }}>
        {items.map((item, index) => (
          <ListItemButton
            key={item.href}
            component="a"
            href={item.href}
            onClick={() => setMobileOpen(false)}
            sx={{ py: 1.15, px: 1.2, borderRadius: 1, color: index === 0 ? 'primary.dark' : 'text.secondary', backgroundColor: index === 0 ? 'rgba(12,83,100,.08)' : 'transparent', '&:hover': { backgroundColor: 'rgba(12,83,100,.07)', color: 'primary.dark' } }}
          >
            <ListItemIcon sx={{ minWidth: 38, color: 'inherit' }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ my: 2 }} />
      <Button component={RouterLink} to={ROUTES.home} color="inherit" sx={{ justifyContent: 'flex-start', mb: 1 }}>Volver al sitio</Button>
      <Button onClick={handleLogout} startIcon={<LogoutRoundedIcon />} color="inherit" sx={{ justifyContent: 'flex-start', color: 'error.main' }}>Cerrar sesión</Button>
      <Typography variant="caption" color="text.secondary" sx={{ mt: 3, px: 1 }}>Horizonte Exquisito · Demo</Typography>
    </Stack>
  )

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#F4F6F3' }}>
      <AppBar position="fixed" color="inherit" elevation={0} sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, borderBottom: '1px solid', borderColor: 'divider', backgroundColor: 'rgba(255,255,255,.94)', backdropFilter: 'blur(12px)', width: { lg: 'calc(100% - 268px)' }, ml: { lg: '268px' } }}>
        <Toolbar sx={{ minHeight: { xs: 68, md: 76 }, px: { xs: 2, md: 3.5 } }}>
          <IconButton onClick={() => setMobileOpen(true)} aria-label="Abrir navegación" sx={{ display: { lg: 'none' }, mr: 1 }}><MenuRoundedIcon /></IconButton>
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'primary.dark', lineHeight: 1.25 }}>{title}</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>{subtitle}</Typography>
          </Box>
          <Tooltip title="Notificaciones de demostración"><IconButton aria-label="Notificaciones" sx={{ mr: 1 }}><NotificationsNoneRoundedIcon /></IconButton></Tooltip>
          <Avatar sx={{ width: 38, height: 38, bgcolor: isAdmin ? 'secondary.main' : 'primary.main', fontSize: '0.82rem' }}>{initials}</Avatar>
          <Box sx={{ ml: 1.2, display: { xs: 'none', sm: 'block' }, maxWidth: 170 }}>
            <Typography variant="body2" noWrap sx={{ fontWeight: 700 }}>{user?.nombre || 'Viajero'}</Typography>
            <Typography variant="caption" color="text.secondary">{isAdmin ? 'Administrador' : 'Viajero'}</Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer variant="permanent" sx={{ display: { xs: 'none', lg: 'block' }, width: 268, flexShrink: 0, '& .MuiDrawer-paper': { width: 268, boxSizing: 'border-box', borderRight: '1px solid', borderColor: 'divider', backgroundColor: '#FFFFFF' } }}>
        {drawerContent}
      </Drawer>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        slotProps={{ paper: { sx: { width: 290, backgroundColor: '#FFFFFF' } } }}
        sx={{ display: { xs: 'block', lg: 'none' } }}
      >
        {drawerContent}
      </Drawer>

      <Box component="main" sx={{ minWidth: 0, ml: { lg: '268px' }, pt: { xs: '88px', md: '100px' }, px: { xs: 2, sm: 3, xl: 4 }, pb: 5 }}>
        <Box sx={{ width: '100%', maxWidth: 1440, mx: 'auto' }}>{children}</Box>
      </Box>
    </Box>
  )
}

export default DashboardLayout
