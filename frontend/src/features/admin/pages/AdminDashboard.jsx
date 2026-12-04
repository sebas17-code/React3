import { useEffect, useMemo, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Select from '@mui/material/Select'
import Stack from '@mui/material/Stack'
import Switch from '@mui/material/Switch'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import Groups2OutlinedIcon from '@mui/icons-material/Groups2Outlined'
import ConfirmationNumberRoundedIcon from '@mui/icons-material/ConfirmationNumberRounded'
import PublicRoundedIcon from '@mui/icons-material/PublicRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import DashboardLayout from '../../../shared/components/DashboardLayout.jsx'
import { getUsers, updateUser } from '../../../shared/services/userService.js'
import { demoBookings, destinations, packages, formatCOP } from '../../landing/data/travelData.js'
import { useAuth } from '../../../shared/context/useAuth.js'

const statusColor = (status) => status === 'Confirmada' ? 'success' : status === 'Pendiente' ? 'warning' : 'default'

const Metric = ({ label, value, detail, icon, accent = false }) => (
  <Paper sx={{ p: 2.5, border: '1px solid rgba(24,52,60,.1)', height: '100%' }}>
    <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
      <Typography variant="caption" color="text.secondary">{label}</Typography>
      <Box sx={{ color: accent ? 'secondary.main' : 'primary.main' }}>{icon}</Box>
    </Stack>
    <Typography variant="h3" sx={{ mt: 1.1, color: 'primary.dark', fontFamily: 'Georgia, "Times New Roman", serif' }}>{value}</Typography>
    <Typography variant="caption" color="text.secondary">{detail}</Typography>
  </Paper>
)

const AdminDashboard = () => {
  const { user } = useAuth()

  const [users, setUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [selectedUser, setSelectedUser] = useState(null)
  const [form, setForm] = useState({
    nombre: '',
    correo: '',
    telefono: '',
    rol: 'cliente',
    estado: 'activo',
  })
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [catalogState, setCatalogState] = useState(() =>
    Object.fromEntries(
      [...destinations, ...packages].map((item) => [item.id, true])
    )
  )

  // Cargar usuarios locales al abrir el dashboard.
  useEffect(() => {
    let active = true

    getUsers()
      .then((result) => {
        if (active) setUsers(result)
      })
      .catch((loadError) => {
        if (active) {
          setError(
            loadError.message ||
            'No fue posible cargar los usuarios locales.'
          )
        }
      })
      .finally(() => {
        if (active) setUsersLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const filteredUsers = useMemo(() => users.filter((item) => `${item.nombre} ${item.correo}`.toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es'))), [users, query])
  const clients = users.filter((item) => item.rol === 'cliente')
  const activeCatalog = Object.values(catalogState).filter(Boolean).length

  const openEdit = (target) => {
    setSelectedUser(target)
    setForm({ nombre: target.nombre || '', correo: target.correo || '', telefono: target.telefono || '', rol: target.rol || 'cliente', estado: target.estado || 'activo' })
    setError('')
  }

const saveEdit = async () => {
  try {
    await updateUser(selectedUser.id, form)

    const updatedUsers = await getUsers()
    setUsers(updatedUsers)

    setNotice(
      'Los datos del usuario de demostración se actualizaron correctamente.'
    )

    setSelectedUser(null)
    setError('')
  } catch (saveError) {
    setError(
      saveError.message ||
      'No fue posible guardar los cambios.'
    )
  }
}

  const toggleCatalogItem = (id) => setCatalogState((current) => ({ ...current, [id]: !current[id] }))

  return (
    <DashboardLayout role="admin" title="Centro de operaciones" subtitle="Una mirada clara a los viajes y a la comunidad Horizonte.">
      <Stack spacing={3}>
        <Box id="resumen" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: { sm: 'flex-end' }, flexWrap: 'wrap', gap: 2 }}>
          <Box><Typography variant="overline" color="secondary.dark">HORIZONTE EXQUISITO · ADMINISTRACIÓN</Typography><Typography variant="h3" component="h1" sx={{ mt: 0.7, color: 'primary.dark', fontFamily: 'Georgia, "Times New Roman", serif' }}>Buen día, equipo.</Typography><Typography color="text.secondary" sx={{ mt: 0.8 }}>Este es el estado general de tu agencia demostrativa.</Typography></Box>
          <Chip label="Modo demostración" color="warning" variant="outlined" />
        </Box>
        {notice && <Alert severity="success" onClose={() => setNotice('')}>{notice}</Alert>}
        <Alert severity="info" variant="outlined">Las reservas, ingresos y métricas que aparecen en este panel son datos de ejemplo. No representan operaciones reales.</Alert>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', xl: 'repeat(4, 1fr)' }, gap: 1.5 }}>
          <Metric label="Clientes registrados" value={String(clients.length).padStart(2, '0')} detail="Cuentas locales" icon={<Groups2OutlinedIcon />} />
          <Metric label="Reservas de muestra" value="24" detail="Datos ilustrativos" icon={<ConfirmationNumberRoundedIcon />} accent />
          <Metric label="Destinos y paquetes activos" value={String(activeCatalog).padStart(2, '0')} detail="Catálogo de demostración" icon={<PublicRoundedIcon />} />
          <Metric label="Ingresos ilustrativos" value={formatCOP(28450000)} detail="No corresponde a ventas reales" icon={<TrendingUpRoundedIcon />} />
        </Box>

        <Box id="reservas" sx={{ pt: 1 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ justifyContent: 'space-between', alignItems: { sm: 'flex-end' }, mb: 1.8, gap: 1 }}>
            <Box><Typography variant="overline" color="secondary.dark">ACTIVIDAD RECIENTE</Typography><Typography variant="h4" component="h2" color="primary.dark" sx={{ fontFamily: 'Georgia, "Times New Roman", serif', mt: 0.5 }}>Reservas de ejemplo</Typography></Box>
            <Typography variant="caption" color="text.secondary">Últimos movimientos de muestra</Typography>
          </Stack>
          <TableContainer component={Paper} sx={{ border: '1px solid rgba(24,52,60,.1)' }}>
            <Table size="small" aria-label="Tabla de reservas de demostración">
              <TableHead><TableRow><TableCell>Referencia</TableCell><TableCell>Viajero</TableCell><TableCell>Destino</TableCell><TableCell>Fecha</TableCell><TableCell>Estado</TableCell><TableCell align="right">Valor</TableCell></TableRow></TableHead>
              <TableBody>
                {demoBookings.map((booking) => <TableRow key={booking.id} hover><TableCell sx={{ fontWeight: 700, color: 'primary.dark' }}>{booking.id}</TableCell><TableCell>{booking.customer}</TableCell><TableCell>{booking.destination}</TableCell><TableCell>{booking.date}</TableCell><TableCell><Chip size="small" label={booking.status} color={statusColor(booking.status)} variant="outlined" /></TableCell><TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>{formatCOP(booking.amount)}</TableCell></TableRow>)}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        <Box id="destinos" sx={{ pt: 1 }}>
          <Typography variant="overline" color="secondary.dark">CURADURÍA DE VIAJES</Typography>
          <Typography variant="h4" component="h2" color="primary.dark" sx={{ fontFamily: 'Georgia, "Times New Roman", serif', mt: 0.5, mb: 2 }}>Destinos destacados</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', xl: 'repeat(3, 1fr)' }, gap: 1.5 }}>
            {destinations.slice(0, 3).map((destination) => (
              <Paper key={destination.id} sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(24,52,60,.1)' }}>
                <Box sx={{ minWidth: 0 }}><Typography variant="subtitle2" color="primary.dark">{destination.name}</Typography><Typography variant="caption" color="text.secondary">{destination.country}</Typography></Box>
                <Stack direction="row" sx={{ alignItems: 'center' }}><Typography variant="caption" color="text.secondary">{catalogState[destination.id] ? 'Visible' : 'Oculto'}</Typography><Switch checked={Boolean(catalogState[destination.id])} onChange={() => toggleCatalogItem(destination.id)} slotProps={{ input: { 'aria-label': `Mostrar ${destination.name}` } }} size="small" /></Stack>
              </Paper>
            ))}
          </Box>
        </Box>

        <Box id="paquetes" sx={{ pt: 1 }}>
          <Typography variant="overline" color="secondary.dark">OFERTA DE EXPERIENCIAS</Typography>
          <Typography variant="h4" component="h2" color="primary.dark" sx={{ fontFamily: 'Georgia, "Times New Roman", serif', mt: 0.5, mb: 2 }}>Paquetes turísticos</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 1.5 }}>
            {packages.map((item) => (
              <Paper key={item.id} sx={{ p: 2, border: '1px solid rgba(24,52,60,.1)' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'primary.dark' }}>{item.name}</Typography>
                <Typography variant="caption" color="text.secondary">{item.destination}</Typography>
                <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mt: 1.5 }}><Typography variant="body2" sx={{ fontWeight: 700 }}>{formatCOP(item.price)}</Typography><Switch checked={Boolean(catalogState[item.id])} onChange={() => toggleCatalogItem(item.id)} slotProps={{ input: { 'aria-label': `Activar paquete ${item.name}` } }} size="small" /></Stack>
              </Paper>
            ))}
          </Box>
        </Box>

        <Box id="usuarios" sx={{ pt: 1 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ alignItems: { sm: 'flex-end' }, justifyContent: 'space-between', gap: 1, mb: 2 }}>
            <Box><Typography variant="overline" color="secondary.dark">COMUNIDAD HORIZONTE</Typography><Typography variant="h4" component="h2" color="primary.dark" sx={{ fontFamily: 'Georgia, "Times New Roman", serif', mt: 0.5 }}>Usuarios registrados</Typography></Box>
            <TextField size="small" label="Buscar por nombre o correo" value={query} onChange={(event) => setQuery(event.target.value)} sx={{ width: { xs: '100%', sm: 290 } }} />
          </Stack>
          <TableContainer component={Paper} sx={{ border: '1px solid rgba(24,52,60,.1)' }}>
            <Table size="small" aria-label="Usuarios registrados localmente">
              <TableHead><TableRow><TableCell>Usuario</TableCell><TableCell>Correo</TableCell><TableCell>Rol</TableCell><TableCell>Estado</TableCell><TableCell align="right">Acción</TableCell></TableRow></TableHead>
              <TableBody>
                  {usersLoading && (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      Cargando cuentas de demostración...
                    </TableCell>
                  </TableRow>
                )}
                {filteredUsers.map((item) => <TableRow key={item.id} hover>
                  <TableCell><Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}><Avatar sx={{ width: 30, height: 30, bgcolor: item.rol === 'admin' ? 'secondary.main' : 'primary.main', fontSize: '0.72rem' }}>{item.nombre?.charAt(0)?.toUpperCase()}</Avatar><Typography variant="body2" sx={{ fontWeight: 600 }}>{item.nombre}</Typography></Stack></TableCell>
                  <TableCell>{item.correo}</TableCell><TableCell><Chip size="small" label={item.rol === 'admin' ? 'Administrador' : 'Cliente'} variant="outlined" /></TableCell><TableCell><Chip size="small" label={item.estado} color={item.estado === 'activo' ? 'success' : 'default'} variant="outlined" /></TableCell>
                  <TableCell align="right"><Button size="small" startIcon={<EditRoundedIcon />} onClick={() => openEdit(item)} disabled={item.id === user?.id}>Editar</Button></TableCell>
                </TableRow>)}
                {!usersLoading && !filteredUsers.length && <TableRow><TableCell colSpan={5} align="center">No hay usuarios que coincidan con la búsqueda.</TableCell></TableRow>}
              </TableBody>
            </Table>
          </TableContainer>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>Los cambios se guardan únicamente en localStorage de este navegador. No son una administración segura de usuarios reales.</Typography>
        </Box>
      </Stack>

      <Dialog open={Boolean(selectedUser)} onClose={() => setSelectedUser(null)} fullWidth maxWidth="sm">
        <DialogTitle>Editar usuario</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField label="Nombre completo" value={form.nombre} onChange={(event) => setForm((current) => ({ ...current, nombre: event.target.value }))} fullWidth />
            <TextField label="Correo electrónico" type="email" value={form.correo} onChange={(event) => setForm((current) => ({ ...current, correo: event.target.value }))} fullWidth />
            <TextField label="Teléfono" value={form.telefono} onChange={(event) => setForm((current) => ({ ...current, telefono: event.target.value }))} fullWidth />
            <FormControl fullWidth><InputLabel id="role-label">Rol</InputLabel><Select labelId="role-label" label="Rol" value={form.rol} onChange={(event) => setForm((current) => ({ ...current, rol: event.target.value }))}><MenuItem value="cliente">Cliente</MenuItem><MenuItem value="admin">Administrador</MenuItem></Select></FormControl>
            <FormControl fullWidth><InputLabel id="status-label">Estado</InputLabel><Select labelId="status-label" label="Estado" value={form.estado} onChange={(event) => setForm((current) => ({ ...current, estado: event.target.value }))}><MenuItem value="activo">Activo</MenuItem><MenuItem value="inactivo">Inactivo</MenuItem></Select></FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}><Button onClick={() => setSelectedUser(null)} color="inherit">Cancelar</Button><Button onClick={saveEdit} variant="contained">Guardar cambios</Button></DialogActions>
      </Dialog>
    </DashboardLayout>
  )
}

export default AdminDashboard
