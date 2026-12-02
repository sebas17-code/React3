import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import TravelImage from '../../../shared/components/TravelImage.jsx'
import Brand from '../../../shared/components/Brand.jsx'
import { ROUTES } from '../../../shared/routes.js'

const AUTH_IMAGE = 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1500&q=78'

const AuthLayout = ({ eyebrow, title, description, children, imageAlt = 'Mar abierto y horizonte en calma' }) => (
  <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(380px, .9fr)' }, backgroundColor: 'background.paper' }}>
    <Box sx={{ px: { xs: 2.5, sm: 4, lg: 7 }, py: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Box sx={{ width: '100%', maxWidth: 540, mx: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box component={RouterLink} to={ROUTES.home} aria-label="Volver al inicio" sx={{ textDecoration: 'none' }}><Brand /></Box>
        <Button component={RouterLink} to={ROUTES.home} color="inherit" size="small" startIcon={<ArrowBackRoundedIcon />} sx={{ color: 'text.secondary' }}>Volver al inicio</Button>
      </Box>

      <Container maxWidth="sm" disableGutters sx={{ my: 'auto', py: { xs: 6, md: 8 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="overline" sx={{ color: 'secondary.main' }}>{eyebrow}</Typography>
            <Typography variant="h3" component="h1" sx={{ mt: 1, color: 'primary.dark', maxWidth: 520 }}>{title}</Typography>
            <Typography color="text.secondary" sx={{ mt: 1.4, maxWidth: 460 }}>{description}</Typography>
          </Box>
          {children}
        </Stack>
      </Container>
      <Typography variant="caption" color="text.secondary" sx={{ width: '100%', maxWidth: 540, mx: 'auto' }}>© 2026 Horizonte Exquisito · Tu próximo horizonte empieza aquí.</Typography>
    </Box>

    <Box sx={{ display: { xs: 'none', md: 'block' }, position: 'relative', minHeight: '100vh', overflow: 'hidden', backgroundColor: 'primary.dark' }}>
      <TravelImage src={AUTH_IMAGE} alt={imageAlt} loading="eager" fetchPriority="high" sx={{ position: 'absolute', inset: 0 }} />
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,35,43,.1) 10%, rgba(8,35,43,.78) 100%)' }} />
      <Box sx={{ position: 'absolute', left: { md: 5, lg: 8 }, right: { md: 5, lg: 8 }, bottom: { md: 7, lg: 9 }, color: '#FFFFFF', maxWidth: 560 }}>
        <Typography variant="overline" sx={{ color: '#F3B7A8' }}>HORIZONTES QUE SE QUEDAN CONTIGO</Typography>
        <Typography variant="h2" sx={{ mt: 2, fontFamily: 'Georgia, "Times New Roman", serif', fontSize: { md: '2.8rem', lg: '4.2rem' }, color: '#FFFFFF' }}>
          El mundo cambia cuando te permites descubrirlo.
        </Typography>
        <Typography sx={{ mt: 2, maxWidth: 390, color: 'rgba(255,255,255,.78)' }}>
          Viajes elegidos con intención. Experiencias para recordar mucho después de volver.
        </Typography>
      </Box>
    </Box>
  </Box>
)

export default AuthLayout
