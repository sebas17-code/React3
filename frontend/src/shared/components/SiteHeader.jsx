import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import Brand from './Brand.jsx'
import { ROUTES, getDashboardRoute } from '../routes.js'
import { useAuth } from '../context/useAuth.js'

const navItems = [
  { label: 'Destinos', href: '#destinos' },
  { label: 'Experiencias', href: '#experiencias' },
  { label: 'Nuestra esencia', href: '#esencia' },
]

const SiteHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const accountPath = isAuthenticated ? getDashboardRoute(user?.rol) : ROUTES.login

  const closeMenu = () => setMenuOpen(false)

  return (
    <AppBar position="absolute" color="transparent" elevation={0} sx={{ top: 0, left: 0, right: 0, backgroundColor: 'rgba(12, 40, 48, 0.17)', borderBottom: '1px solid rgba(255,255,255,.19)', backdropFilter: 'blur(12px)', zIndex: 5 }}>
      <Toolbar disableGutters sx={{ width: 'min(100% - 40px, 1320px)', mx: 'auto', minHeight: { xs: 76, md: 88 }, justifyContent: 'space-between' }}>
        <Box component={RouterLink} to={ROUTES.home} aria-label="Horizonte Exquisito, inicio" sx={{ textDecoration: 'none' }}>
          <Brand light />
        </Box>

        <Stack component="nav" aria-label="Navegación principal" direction="row" spacing={{ md: 3, lg: 4 }} sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
          {navItems.map((item) => (
            <Button key={item.href} component="a" href={item.href} sx={{ color: '#FFFFFF', minWidth: 0, px: 0, fontSize: '0.85rem', fontWeight: 500, '&:hover': { backgroundColor: 'transparent', color: '#F3C7B6' } }}>
              {item.label}
            </Button>
          ))}
        </Stack>

        <Stack direction="row" spacing={1.2} sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
          <Button onClick={() => navigate(accountPath)} sx={{ color: '#FFFFFF', fontSize: '0.85rem' }}>
            {isAuthenticated ? 'Mi espacio' : 'Iniciar sesión'}
          </Button>
          <Button variant="contained" color="secondary" endIcon={<ArrowOutwardRoundedIcon />} onClick={() => navigate(isAuthenticated ? accountPath : ROUTES.register)} sx={{ minHeight: 42, px: 2.2 }}>
            {isAuthenticated ? 'Continuar' : 'Planear mi viaje'}
          </Button>
        </Stack>

        <IconButton aria-label="Abrir menú de navegación" onClick={() => setMenuOpen(true)} sx={{ display: { xs: 'inline-flex', md: 'none' }, color: '#FFFFFF' }}>
          <MenuRoundedIcon />
        </IconButton>
      </Toolbar>

      <Drawer anchor="right" open={menuOpen} onClose={closeMenu} slotProps={{ paper: { sx: { width: 'min(86vw, 360px)', p: 3, backgroundColor: 'background.paper' } } }}>
        <Stack spacing={3} sx={{ height: '100%' }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Brand compact />
            <IconButton onClick={closeMenu} aria-label="Cerrar menú"><CloseRoundedIcon /></IconButton>
          </Stack>
          <Stack component="nav" aria-label="Navegación móvil" spacing={1}>
            {navItems.map((item) => (
              <Button key={item.href} component="a" href={item.href} onClick={closeMenu} sx={{ justifyContent: 'flex-start', color: 'text.primary', py: 1.4, fontSize: '1rem' }}>
                {item.label}
              </Button>
            ))}
          </Stack>
          <Box sx={{ flexGrow: 1 }} />
          <Typography variant="caption" color="text.secondary">Viajar también es descubrir otra forma de mirar.</Typography>
          <Button fullWidth variant="outlined" onClick={() => { closeMenu(); navigate(accountPath) }}>
            {isAuthenticated ? 'Mi espacio' : 'Iniciar sesión'}
          </Button>
          <Button fullWidth variant="contained" color="secondary" onClick={() => { closeMenu(); navigate(isAuthenticated ? accountPath : ROUTES.register) }}>
            Planear mi viaje
          </Button>
        </Stack>
      </Drawer>
    </AppBar>
  )
}

export default SiteHeader
