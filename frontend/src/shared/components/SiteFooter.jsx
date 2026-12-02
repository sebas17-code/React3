import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import Brand from './Brand.jsx'
import { ROUTES } from '../routes.js'

const COPYRIGHT_YEAR = '2026'

const SiteFooter = () => (
  <Box component="footer" sx={{ backgroundColor: '#102F39', color: '#FFFFFF', pt: { xs: 7, md: 10 }, pb: 3 }}>
    <Box sx={{ width: 'min(100% - 40px, 1240px)', mx: 'auto' }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.5fr 1fr 1fr' }, gap: { xs: 4, md: 8 }, pb: 7 }}>
        <Box>
          <Brand light />
          <Typography sx={{ mt: 2.5, maxWidth: 360, color: 'rgba(255,255,255,.68)', fontSize: '0.94rem' }}>
            Diseñamos viajes que se sienten propios. Lugares con historia, tiempo para descubrir y recuerdos que siguen contigo.
          </Typography>
        </Box>
        <Stack spacing={1.3}>
          <Typography variant="overline" sx={{ color: '#C9B99F' }}>Explora</Typography>
          <Button component="a" href="#destinos" sx={{ justifyContent: 'flex-start', px: 0, color: '#FFFFFF' }}>Destinos</Button>
          <Button component="a" href="#experiencias" sx={{ justifyContent: 'flex-start', px: 0, color: '#FFFFFF' }}>Experiencias</Button>
          <Button component="a" href="#esencia" sx={{ justifyContent: 'flex-start', px: 0, color: '#FFFFFF' }}>Nuestra esencia</Button>
        </Stack>
        <Stack spacing={1.3}>
          <Typography variant="overline" sx={{ color: '#C9B99F' }}>Hablemos de tu próximo viaje</Typography>
          <Typography sx={{ color: 'rgba(255,255,255,.7)', fontSize: '0.92rem' }}>Cuéntanos qué lugar tienes en mente. El primer paso es imaginarlo.</Typography>
          <Button component={RouterLink} to={ROUTES.register} variant="contained" color="secondary" endIcon={<ArrowOutwardRoundedIcon />} sx={{ alignSelf: 'flex-start', mt: 1 }}>Empezar a planear</Button>
        </Stack>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,.15)' }} />
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, pt: 2.5 }}>
        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,.56)' }}>© {COPYRIGHT_YEAR} Horizonte Exquisito. Proyecto demostrativo.</Typography>
        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,.56)' }}>Viajar también es volver distinto.</Typography>
      </Stack>
    </Box>
  </Box>
)

export default SiteFooter
