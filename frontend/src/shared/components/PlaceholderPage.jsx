import { Link as RouterLink, useLocation } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import TravelExploreIcon from '@mui/icons-material/TravelExplore'
import { ROUTES } from '../routes.js'

const quickLinks = [
  { label: 'Landing', to: ROUTES.home },
  { label: 'Iniciar sesión', to: ROUTES.login },
  { label: 'Registro', to: ROUTES.register },
  { label: 'Recuperar contraseña', to: ROUTES.recoverPassword },
  { label: 'Dashboard cliente', to: ROUTES.clientDashboard },
  { label: 'Dashboard admin', to: ROUTES.adminDashboard },
]

const PlaceholderPage = ({ title, description }) => {
  const { palette } = useTheme()
  const { pathname } = useLocation()

  // Los colores se leen del tema para comprobar que está bien conectado
  const swatches = [
    { name: 'Turquesa', color: palette.primary.main },
    { name: 'Azul océano', color: palette.primary.main },
    { name: 'Coral', color: palette.secondary.main },
    { name: 'Blanco', color: palette.background.paper },
    { name: 'Azul profundo', color: palette.text.primary },
    { name: 'Fondo claro', color: palette.background.default },
  ]

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', py: 6 }}>
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 6 },
            border: 1,
            borderColor: 'divider',
            boxShadow: 3,
          }}
        >
          <Stack spacing={4}>
            <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap>
              <TravelExploreIcon color="primary" sx={{ fontSize: 40 }} />
              <Chip label="Etapa 1 · Base del proyecto" color="secondary" size="small" />
            </Stack>

            <Box>
              <Typography variant="h3" component="h1" gutterBottom>
                Horizonte Exquisito
              </Typography>
              <Typography variant="h5" component="h2" gutterBottom>
                {title}
              </Typography>
              <Typography color="text.secondary">{description}</Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 700 }}>
                Paleta cargada desde el tema
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gap: 1.5,
                  gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' },
                }}
              >
                {swatches.map(({ name, color }) => (
                  <Box
                    key={name}
                    sx={{
                      bgcolor: color,
                      color: palette.getContrastText(color),
                      border: 1,
                      borderColor: 'divider',
                      borderRadius: 1,
                      p: 2,
                      minHeight: 84,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'inherit' }}>
                      {name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'inherit' }}>
                      {color.toUpperCase()}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 700 }}>
                Prueba de navegación
              </Typography>
              <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                {quickLinks.map(({ label, to }) => {
                  const isCurrent = pathname === to
                  return (
                    <Button
                      key={to}
                      component={RouterLink}
                      to={to}
                      variant={isCurrent ? 'contained' : 'outlined'}
                      color={isCurrent ? 'secondary' : 'inherit'}
                      sx={
                        isCurrent
                          ? undefined
                          : { color: 'ocean.main', borderColor: 'ocean.main' }
                      }
                    >
                      {label}
                    </Button>
                  )
                })}
              </Stack>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  )
}

export default PlaceholderPage