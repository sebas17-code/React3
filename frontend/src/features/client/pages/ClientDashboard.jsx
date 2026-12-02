import { useState } from 'react'
import Alert from '@mui/material/Alert'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import LuggageRoundedIcon from '@mui/icons-material/LuggageRounded'
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded'
import TravelImage from '../../../shared/components/TravelImage.jsx'
import DashboardLayout from '../../../shared/components/DashboardLayout.jsx'
import { useAuth } from '../../../shared/context/useAuth.js'
import { destinations } from '../../landing/data/travelData.js'
import { updateUser } from '../../../shared/services/userService.js'

const demoNextTrip = {
  destination: 'Cartagena de Indias',
  country: 'Colombia',
  date: '12 – 16 diciembre, 2026',
  duration: '5 días · 4 noches',
  reference: 'HE-DEMO-0248',
  image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1500&q=78',
  alt: 'Paisaje de playa caribeña con agua transparente.',
}

const ClientDashboard = () => {
  const { user, refreshSession } = useAuth()
  const [favorites, setFavorites] = useState(['amalfi', 'bali'])
  const [profile, setProfile] = useState({ nombre: user?.nombre || '', telefono: user?.telefono || '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const toggleFavorite = (id) => setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])

  const saveProfile = (event) => {
    event.preventDefault()
    setError('')
    try {
      updateUser(user.id, profile)
      refreshSession()
      setMessage('Tu información se actualizó en este navegador.')
    } catch (saveError) {
      setError(saveError.message || 'No fue posible actualizar el perfil.')
    }
  }

  const favoriteDestinations = destinations.filter((destination) => favorites.includes(destination.id))
  const firstName = user?.nombre?.trim().split(' ')[0] || 'Viajero'

  return (
    <DashboardLayout role="cliente" title="Tu espacio de viaje" subtitle="Todo lo que imaginas, organizado en un solo lugar.">
      <Stack spacing={3}>
        <Box id="resumen" sx={{ display: 'flex', alignItems: { xs: 'flex-start', sm: 'flex-end' }, justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="overline" color="secondary.dark">BIENVENIDO A TU HORIZONTE</Typography>
            <Typography variant="h3" component="h1" sx={{ mt: 0.7, fontFamily: 'Georgia, "Times New Roman", serif', color: 'primary.dark' }}>Hola, {firstName}.</Typography>
            <Typography color="text.secondary" sx={{ mt: 0.8 }}>Este es el punto de partida de tus próximas historias.</Typography>
          </Box>
          <Chip icon={<LuggageRoundedIcon />} label="Espacio de viajero" color="primary" variant="outlined" />
        </Box>

        <Alert severity="info" variant="outlined">Panel demostrativo: los viajes y reservas que ves aquí son ejemplos y no corresponden a compras reales.</Alert>

        <Paper id="proximo-viaje" sx={{ overflow: 'hidden', border: '1px solid rgba(24,52,60,.1)' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.08fr .92fr' }, minHeight: { md: 390 } }}>
            <Box sx={{ position: 'relative', minHeight: { xs: 260, md: 'auto' } }}>
              <TravelImage src={demoNextTrip.image} alt={demoNextTrip.alt} sx={{ position: 'absolute', inset: 0 }} />
              <Box sx={{ position: 'absolute', top: 18, left: 18 }}><Chip label="EJEMPLO DE PRÓXIMO VIAJE" sx={{ bgcolor: 'rgba(255,255,255,.94)', color: 'primary.dark', fontWeight: 700 }} /></Box>
            </Box>
            <Stack spacing={2} sx={{ justifyContent: 'center', p: { xs: 2.6, md: 4.5 } }}>
              <Typography variant="overline" color="secondary.dark">TU PRÓXIMO HORIZONTE</Typography>
              <Typography variant="h3" component="h2" sx={{ color: 'primary.dark', fontFamily: 'Georgia, "Times New Roman", serif' }}>{demoNextTrip.destination}</Typography>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}><PlaceRoundedIcon color="primary" fontSize="small" /><Typography color="text.secondary">{demoNextTrip.country}</Typography></Stack>
              <Divider />
              <Stack direction="row" spacing={1.2} sx={{ alignItems: 'center' }}><CalendarMonthRoundedIcon color="primary" /><Box><Typography variant="body2" sx={{ fontWeight: 700 }}>{demoNextTrip.date}</Typography><Typography variant="caption" color="text.secondary">{demoNextTrip.duration}</Typography></Box></Stack>
              <Typography variant="caption" color="text.secondary">Referencia de muestra: {demoNextTrip.reference}</Typography>
              <Button variant="contained" color="primary" endIcon={<ArrowOutwardRoundedIcon />} onClick={() => document.getElementById('favoritos')?.scrollIntoView({ behavior: 'smooth' })} sx={{ alignSelf: 'flex-start' }}>Explorar otros destinos</Button>
            </Stack>
          </Box>
        </Paper>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 1.5 }}>
          {[
            { label: 'Viajes en tu agenda', value: '01', detail: 'Ejemplo de reserva', icon: <LuggageRoundedIcon /> },
            { label: 'Destinos guardados', value: String(favorites.length).padStart(2, '0'), detail: 'Tu lista de inspiración', icon: <FavoriteRoundedIcon /> },
            { label: 'Próxima salida', value: 'DIC', detail: 'Cartagena · 2026', icon: <CalendarMonthRoundedIcon /> },
          ].map((item) => (
            <Paper key={item.label} sx={{ p: 2.3, border: '1px solid rgba(24,52,60,.1)' }}>
              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                <Box sx={{ color: 'secondary.main' }}>{item.icon}</Box>
              </Stack>
              <Typography variant="h3" sx={{ mt: 1, color: 'primary.dark', fontFamily: 'Georgia, "Times New Roman", serif' }}>{item.value}</Typography>
              <Typography variant="caption" color="text.secondary">{item.detail}</Typography>
            </Paper>
          ))}
        </Box>

        <Box id="favoritos" sx={{ pt: 2 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ alignItems: { sm: 'flex-end' }, justifyContent: 'space-between', gap: 1, mb: 2 }}>
            <Box><Typography variant="overline" color="secondary.dark">TU MAPA PERSONAL</Typography><Typography variant="h4" component="h2" sx={{ mt: 0.5, color: 'primary.dark', fontFamily: 'Georgia, "Times New Roman", serif' }}>Destinos que te llaman</Typography></Box>
            <Typography variant="body2" color="text.secondary">Guarda los lugares que quieras recordar.</Typography>
          </Stack>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2 }}>
            {favoriteDestinations.length ? favoriteDestinations.map((destination) => (
              <Paper key={destination.id} sx={{ display: 'grid', gridTemplateColumns: '120px 1fr', minHeight: 128, overflow: 'hidden', border: '1px solid rgba(24,52,60,.1)' }}>
                <TravelImage src={destination.image} alt={destination.alt} />
                <Stack sx={{ justifyContent: 'center', p: 1.8, minWidth: 0 }}>
                  <Typography variant="caption" color="secondary.dark">{destination.country}</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'primary.dark' }}>{destination.name}</Typography>
                  <Button size="small" color="inherit" onClick={() => toggleFavorite(destination.id)} sx={{ alignSelf: 'flex-start', minHeight: 30, px: 0, color: 'text.secondary' }}>Quitar de guardados</Button>
                </Stack>
              </Paper>
            )) : <Paper sx={{ p: 3 }}><Typography color="text.secondary">Aún no tienes destinos guardados. Explora y añade los que te inspiren.</Typography></Paper>}
          </Box>
        </Box>

        <Box id="historial" sx={{ pt: 2 }}>
          <Typography variant="overline" color="secondary.dark">RECUERDOS QUE YA SON TUYOS</Typography>
          <Typography variant="h4" component="h2" sx={{ mt: 0.5, mb: 2, color: 'primary.dark', fontFamily: 'Georgia, "Times New Roman", serif' }}>Viajes anteriores</Typography>
          <Paper sx={{ p: 2.2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, border: '1px solid rgba(24,52,60,.1)' }}>
            <Box><Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'primary.dark' }}>Punta Cana · República Dominicana</Typography><Typography variant="caption" color="text.secondary">Ejemplo de viaje completado · agosto de 2025</Typography></Box>
            <Chip label="Completado · Muestra" color="success" variant="outlined" />
          </Paper>
        </Box>

        <Paper id="perfil" sx={{ p: { xs: 2.5, md: 3.5 }, border: '1px solid rgba(24,52,60,.1)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
            <Avatar sx={{ bgcolor: 'primary.main' }}>{firstName.charAt(0).toUpperCase()}</Avatar>
            <Box><Typography variant="h5" component="h2" color="primary.dark">Tu perfil</Typography><Typography variant="caption" color="text.secondary">Información guardada en este navegador.</Typography></Box>
          </Box>
          {message && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setMessage('')}>{message}</Alert>}
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Stack component="form" onSubmit={saveProfile} direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
            <TextField label="Nombre completo" value={profile.nombre} onChange={(event) => setProfile((current) => ({ ...current, nombre: event.target.value }))} fullWidth />
            <TextField label="Teléfono" value={profile.telefono} onChange={(event) => setProfile((current) => ({ ...current, telefono: event.target.value }))} fullWidth />
            <Button type="submit" variant="contained" sx={{ flexShrink: 0 }}>Guardar perfil</Button>
          </Stack>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>Correo de la cuenta: {user?.correo}</Typography>
        </Paper>
      </Stack>
    </DashboardLayout>
  )
}

export default ClientDashboard
