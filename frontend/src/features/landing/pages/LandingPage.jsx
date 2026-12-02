import { useMemo, useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded'
import FlightTakeoffRoundedIcon from '@mui/icons-material/FlightTakeoffRounded'
import FormatQuoteRoundedIcon from '@mui/icons-material/FormatQuoteRounded'
import PublicRoundedIcon from '@mui/icons-material/PublicRounded'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import TravelImage from '../../../shared/components/TravelImage.jsx'
import SiteHeader from '../../../shared/components/SiteHeader.jsx'
import SiteFooter from '../../../shared/components/SiteFooter.jsx'
import { destinations, packages, formatCOP } from '../data/travelData.js'
import { ROUTES } from '../../../shared/routes.js'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2200&q=82'
const STORY_IMAGE = 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=78'
const ISLAND_IMAGE = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=78'

const Eyebrow = ({ children, light = false, sx }) => (
  <Typography variant="overline" sx={{ color: light ? '#E8C5B5' : 'secondary.dark', display: 'block', ...sx }}>{children}</Typography>
)

const SectionHeading = ({ eyebrow, title, description, light = false, action }) => (
  <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ alignItems: { md: 'flex-end' }, justifyContent: 'space-between', mb: { xs: 3.5, md: 5 } }}>
    <Box sx={{ maxWidth: 690 }}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <Typography variant="h2" component="h2" sx={{ mt: 1, color: light ? '#FFFFFF' : 'primary.dark', fontFamily: 'Georgia, "Times New Roman", serif', fontSize: { xs: '2.5rem', md: '3.75rem' } }}>{title}</Typography>
      {description && <Typography sx={{ mt: 1.6, color: light ? 'rgba(255,255,255,.7)' : 'text.secondary', maxWidth: 540 }}>{description}</Typography>}
    </Box>
    {action}
  </Stack>
)

const DestinationCard = ({ destination, size = 'normal', onClick }) => (
  <Box component="article" sx={{ position: 'relative', minHeight: size === 'feature' ? { xs: 430, md: 590 } : { xs: 270, md: 280 }, overflow: 'hidden', backgroundColor: '#DCEFED', cursor: 'pointer', '&:hover img': { transform: 'scale(1.045)' }, '&:focus-within': { outline: '3px solid', outlineColor: 'secondary.main', outlineOffset: 3 } }}>
    <TravelImage src={destination.image} alt={destination.alt} sx={{ position: 'absolute', inset: 0 }} />
    <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(9,34,42,.02) 20%, rgba(9,34,42,.78) 100%)' }} />
    <Box sx={{ position: 'absolute', left: { xs: 2.5, md: 3.5 }, right: 2.5, bottom: { xs: 2.5, md: 3.5 }, color: '#FFFFFF' }}>
      <Typography variant="overline" sx={{ color: '#F5C2B1' }}>{destination.country} · {destination.label}</Typography>
      <Typography variant={size === 'feature' ? 'h3' : 'h5'} component="h3" sx={{ mt: 0.5, color: '#FFFFFF', fontFamily: 'Georgia, "Times New Roman", serif' }}>{destination.name}</Typography>
      <Typography sx={{ mt: 0.7, color: 'rgba(255,255,255,.82)', maxWidth: 390, fontSize: '0.9rem' }}>{destination.description}</Typography>
      <Button onClick={onClick} endIcon={<ArrowOutwardRoundedIcon />} sx={{ mt: 1.2, p: 0, minHeight: 34, color: '#FFFFFF', '&:hover': { backgroundColor: 'transparent', color: '#F5C2B1' } }}>Descubrir destino</Button>
    </Box>
  </Box>
)

const PackageCard = ({ item, featured = false, onClick }) => (
  <Box component="article" sx={{ display: 'flex', flexDirection: featured ? { xs: 'column', md: 'row' } : 'column', backgroundColor: '#FFFFFF', minWidth: 0, border: '1px solid rgba(24,52,60,.1)' }}>
    <Box sx={{ width: featured ? { xs: '100%', md: '54%' } : '100%', minHeight: featured ? { xs: 270, md: 420 } : 240, position: 'relative', overflow: 'hidden' }}>
      <TravelImage src={item.image} alt={item.alt} sx={{ position: 'absolute', inset: 0 }} />
      <Box sx={{ position: 'absolute', top: 18, left: 18, px: 1.4, py: 0.8, backgroundColor: 'rgba(247,245,239,.94)', color: 'primary.dark' }}>
        <Typography variant="caption" sx={{ fontWeight: 700, letterSpacing: '0.06em' }}>{item.tag}</Typography>
      </Box>
    </Box>
    <Stack sx={{ flex: 1, p: { xs: 2.5, md: featured ? 4 : 2.5 }, justifyContent: 'space-between', gap: 2.5 }}>
      <Box>
        <Typography variant="overline" color="secondary.dark">{item.destination}</Typography>
        <Typography variant={featured ? 'h3' : 'h5'} component="h3" sx={{ mt: 0.8, fontFamily: 'Georgia, "Times New Roman", serif', color: 'primary.dark' }}>{item.name}</Typography>
        <Typography color="text.secondary" sx={{ mt: 1.1, maxWidth: 440 }}>{item.description}</Typography>
      </Box>
      <Box>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">Desde</Typography>
            <Typography variant="h5" color="primary.dark">{formatCOP(item.price)}</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">{item.duration}</Typography>
        </Stack>
        <Button onClick={onClick} variant="outlined" color="primary" endIcon={<ArrowForwardRoundedIcon />} fullWidth>Ver experiencia</Button>
      </Box>
    </Stack>
  </Box>
)

const LandingPage = () => {
  const navigate = useNavigate()
  const [region, setRegion] = useState('Todos')
  const [destinationQuery, setDestinationQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')

  const visibleDestinations = useMemo(() => destinations.filter((destination) => {
    const regionMatch = region === 'Todos' || destination.region === region
    const query = submittedQuery.trim().toLocaleLowerCase('es')
    const queryMatch = !query || `${destination.name} ${destination.country} ${destination.label}`.toLocaleLowerCase('es').includes(query)
    return regionMatch && queryMatch
  }), [region, submittedQuery])

  const goToRegister = () => navigate(ROUTES.register)

  const handleSearch = (event) => {
    event.preventDefault()
    setSubmittedQuery(destinationQuery)
    document.getElementById('destinos')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <Box component="main" id="contenido" sx={{ overflow: 'hidden', backgroundColor: 'background.default' }}>
      <Box component="a" href="#hero-title" sx={{ position: 'absolute', top: 8, left: 8, zIndex: 20, px: 2, py: 1, color: '#FFFFFF', backgroundColor: 'primary.dark', transform: 'translateY(-160%)', '&:focus': { transform: 'translateY(0)' } }}>Saltar al contenido</Box>
      <Box component="section" id="inicio" aria-labelledby="hero-title" sx={{ position: 'relative', minHeight: { xs: 720, sm: 760, lg: 840 }, display: 'flex', alignItems: 'center', backgroundColor: '#113D49', color: '#FFFFFF' }}>
        <TravelImage src={HERO_IMAGE} alt="Olas del océano extendiéndose hacia un horizonte abierto." loading="eager" fetchPriority="high" sizes="100vw" objectPosition="center 54%" sx={{ position: 'absolute', inset: 0 }} />
        <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(7,31,39,.75) 0%, rgba(7,31,39,.40) 48%, rgba(7,31,39,.08) 100%), linear-gradient(0deg, rgba(7,31,39,.42), transparent 55%)' }} />
        <SiteHeader />
        <Container maxWidth={false} sx={{ position: 'relative', zIndex: 1, width: 'min(100% - 40px, 1240px)', mx: 'auto', pt: { xs: 12, md: 14 }, pb: { xs: 9, md: 13 } }}>
          <Box sx={{ maxWidth: 850 }}>
            <Eyebrow light>COLOMBIA Y EL MUNDO · VIAJES CON INTENCIÓN</Eyebrow>
            <Typography id="hero-title" component="h1" sx={{ mt: 2.2, color: '#FFFFFF', fontFamily: 'Georgia, "Times New Roman", serif', fontSize: { xs: '3.55rem', sm: '5rem', md: '6.25rem', lg: '7.35rem' }, lineHeight: 0.92, letterSpacing: '-0.06em', fontWeight: 400 }}>
              Hay lugares que te encuentran.
            </Typography>
            <Typography sx={{ mt: 3, maxWidth: 490, color: 'rgba(255,255,255,.84)', fontSize: { xs: '1rem', md: '1.12rem' }, lineHeight: 1.75 }}>
              Viajes pensados para mirar más despacio, descubrir con todos los sentidos y volver con historias propias.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4, alignItems: { xs: 'stretch', sm: 'center' } }}>
              <Button onClick={() => document.getElementById('destinos')?.scrollIntoView({ behavior: 'smooth' })} variant="contained" color="secondary" size="large" endIcon={<ArrowOutwardRoundedIcon />}>Encuentra tu horizonte</Button>
              <Button component="a" href="#esencia" color="inherit" endIcon={<ArrowDownwardRoundedIcon />} sx={{ color: '#FFFFFF', justifyContent: { xs: 'center', sm: 'flex-start' } }}>Conoce nuestra mirada</Button>
            </Stack>
          </Box>
          <Box sx={{ position: { xs: 'static', md: 'absolute' }, right: 0, bottom: { xs: 0, md: 70 }, mt: { xs: 6, md: 0 }, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ width: 42, height: 1, backgroundColor: '#E8C5B5' }} />
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,.78)', letterSpacing: '0.13em' }}>VIAJA A TU MANERA · VUELVE DISTINTO</Typography>
          </Box>
        </Container>
      </Box>

      <Container maxWidth={false} sx={{ width: 'min(100% - 32px, 1160px)', mx: 'auto', position: 'relative', zIndex: 2, mt: { xs: -4, md: -6 } }}>
        <Box component="form" onSubmit={handleSearch} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1.3fr 1fr auto' }, alignItems: 'center', gap: 1.5, p: { xs: 2, md: 2.2 }, backgroundColor: '#FFFFFF', boxShadow: '0 18px 55px rgba(18,54,66,.13)', border: '1px solid rgba(18,54,66,.08)' }}>
          <TextField label="¿Qué lugar te gustaría descubrir?" placeholder="Ej. Cartagena, Italia, Bali…" value={destinationQuery} onChange={(event) => setDestinationQuery(event.target.value)} size="small" fullWidth />
          <FormControl size="small" fullWidth>
            <InputLabel id="region-label">Tipo de viaje</InputLabel>
            <Select labelId="region-label" label="Tipo de viaje" value={region} onChange={(event) => setRegion(event.target.value)}>
              <MenuItem value="Todos">Todos los destinos</MenuItem>
              <MenuItem value="Nacional">Colombia</MenuItem>
              <MenuItem value="Internacional">Internacionales</MenuItem>
            </Select>
          </FormControl>
          <Button type="submit" variant="contained" color="primary" size="large" endIcon={<ExploreRoundedIcon />}>Explorar</Button>
        </Box>
      </Container>

      <Box component="section" id="esencia" sx={{ py: { xs: 9, md: 15 } }}>
        <Container maxWidth={false} sx={{ width: 'min(100% - 40px, 1180px)', mx: 'auto' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.94fr 1.06fr' }, gap: { xs: 5, md: 10 }, alignItems: 'center' }}>
            <Box>
              <Eyebrow>NO SE TRATA SOLO DE LLEGAR</Eyebrow>
              <Typography variant="h2" component="h2" sx={{ mt: 1.5, color: 'primary.dark', fontFamily: 'Georgia, "Times New Roman", serif', fontSize: { xs: '2.8rem', md: '4.45rem' } }}>
                El viaje empieza mucho antes del destino.
              </Typography>
              <Typography sx={{ mt: 2.5, maxWidth: 490, color: 'text.secondary' }}>
                Creemos en los viajes que conectan con el lugar y con quien los vive. Por eso elegimos cada experiencia con una idea sencilla: que el camino tenga tanto sentido como llegar.
              </Typography>
              <Stack direction="row" spacing={4} sx={{ mt: 4 }}>
                <Box>
                  <Typography variant="h4" sx={{ color: 'secondary.dark', fontFamily: 'Georgia, "Times New Roman", serif' }}>Cerca</Typography>
                  <Typography variant="caption" color="text.secondary">Colombia por descubrir</Typography>
                </Box>
                <Divider orientation="vertical" flexItem />
                <Box>
                  <Typography variant="h4" sx={{ color: 'secondary.dark', fontFamily: 'Georgia, "Times New Roman", serif' }}>Lejos</Typography>
                  <Typography variant="caption" color="text.secondary">El mundo por recorrer</Typography>
                </Box>
              </Stack>
            </Box>
            <Box sx={{ position: 'relative', minHeight: { xs: 390, md: 560 }, pl: { md: 5 }, pr: { xs: 3, md: 0 }, pb: { xs: 4, md: 5 } }}>
              <TravelImage src={STORY_IMAGE} alt="Lago de montaña rodeado de bosque y cumbres al fondo." sx={{ position: 'absolute', inset: { xs: '0 0 34px 20px', md: '0 0 42px 45px' } }} />
              <Box sx={{ position: 'absolute', left: 0, bottom: 0, width: { xs: 145, md: 205 }, backgroundColor: 'secondary.main', color: '#FFFFFF', p: { xs: 2, md: 2.5 } }}>
                <Typography sx={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: { xs: '2.5rem', md: '3.5rem' }, lineHeight: 1 }}>01.</Typography>
                <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#FFFFFF', lineHeight: 1.5 }}>Cada destino guarda una forma distinta de sentir el mundo.</Typography>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box component="section" id="destinos" sx={{ py: { xs: 8, md: 12 }, backgroundColor: '#EFECE4' }}>
        <Container maxWidth={false} sx={{ width: 'min(100% - 40px, 1240px)', mx: 'auto' }}>
          <SectionHeading
            eyebrow="LUGARES CON ALGO QUE CONTAR"
            title="El mundo, visto desde otra perspectiva."
            description="Desde paisajes que tenemos cerca hasta rincones que parecen estar al otro lado del tiempo."
            action={<Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
              {['Todos', 'Nacional', 'Internacional'].map((value) => (
                <Button key={value} onClick={() => { setRegion(value); setSubmittedQuery(''); setDestinationQuery('') }} variant={region === value ? 'contained' : 'text'} color={region === value ? 'primary' : 'inherit'} size="small" sx={{ minWidth: 0 }}>{value === 'Nacional' ? 'Colombia' : value === 'Internacional' ? 'El mundo' : value}</Button>
              ))}
            </Stack>}
          />
          {visibleDestinations.length > 0 ? (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.18fr .82fr' }, gap: 2 }}>
              <DestinationCard destination={visibleDestinations[0]} size="feature" onClick={goToRegister} />
              <Box sx={{ display: 'grid', gridTemplateRows: visibleDestinations.length <= 2 ? '1fr' : { xs: 'repeat(2, minmax(270px, 1fr))', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }}>
                {visibleDestinations.slice(1, 3).map((destination) => <DestinationCard key={destination.id} destination={destination} onClick={goToRegister} />)}
                {visibleDestinations.length === 1 && <Box sx={{ p: 4, backgroundColor: 'background.paper', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}><Typography variant="h5" color="primary.dark">Un destino, muchas formas de vivirlo.</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>Explora nuestros viajes y encuentra el que conecte contigo.</Typography></Box>}
              </Box>
            </Box>
          ) : (
            <Box sx={{ p: 5, backgroundColor: 'background.paper', textAlign: 'center' }}>
              <Typography variant="h5">No encontramos ese destino todavía.</Typography>
              <Button onClick={() => { setSubmittedQuery(''); setDestinationQuery(''); setRegion('Todos') }} sx={{ mt: 1 }}>Ver todos los destinos</Button>
            </Box>
          )}
          {visibleDestinations.length > 3 && (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2, mt: 2 }}>
              {visibleDestinations.slice(3).map((destination) => <DestinationCard key={destination.id} destination={destination} onClick={goToRegister} />)}
            </Box>
          )}
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>La disponibilidad de destinos y experiencias se presenta con fines demostrativos.</Typography>
        </Container>
      </Box>

      <Box component="section" id="experiencias" sx={{ py: { xs: 9, md: 14 } }}>
        <Container maxWidth={false} sx={{ width: 'min(100% - 40px, 1240px)', mx: 'auto' }}>
          <SectionHeading eyebrow="VIAJES ELEGIDOS CON INTENCIÓN" title="Experiencias para vivir, no solo para fotografiar." description="Una selección de ideas para empezar a imaginar tu próxima historia." action={<Button component={RouterLink} to={ROUTES.register} endIcon={<ArrowOutwardRoundedIcon />} sx={{ color: 'primary.main' }}>Crear mi cuenta</Button>} />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr .8fr' }, gap: 2 }}>
            <PackageCard item={packages[0]} featured onClick={goToRegister} />
            <Stack spacing={2}>
              {packages.slice(1).map((item) => <PackageCard key={item.id} item={item} onClick={goToRegister} />)}
            </Stack>
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ position: 'relative', minHeight: { xs: 540, md: 640 }, display: 'flex', alignItems: 'center', backgroundColor: 'primary.dark', overflow: 'hidden' }}>
        <TravelImage src={ISLAND_IMAGE} alt="Playa tropical de arena clara y mar turquesa." sizes="100vw" sx={{ position: 'absolute', inset: 0 }} />
        <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(11,43,52,.84), rgba(11,43,52,.25) 85%)' }} />
        <Container maxWidth={false} sx={{ width: 'min(100% - 40px, 1180px)', mx: 'auto', position: 'relative', zIndex: 1 }}>
          <Box sx={{ maxWidth: 650, py: { xs: 8, md: 10 } }}>
            <Eyebrow light>NO HAY UNA SOLA FORMA DE VIAJAR</Eyebrow>
            <Typography variant="h2" component="h2" sx={{ color: '#FFFFFF', fontFamily: 'Georgia, "Times New Roman", serif', mt: 1.7, fontSize: { xs: '3rem', md: '5.1rem' } }}>
              A veces solo necesitas cambiar el horizonte.
            </Typography>
            <Typography sx={{ mt: 2.5, maxWidth: 460, color: 'rgba(255,255,255,.82)' }}>
              Un fin de semana junto al mar. Una ciudad que siempre imaginaste. Un viaje que todavía no sabes cómo contar.
            </Typography>
            <Button onClick={goToRegister} variant="contained" color="secondary" size="large" endIcon={<ArrowOutwardRoundedIcon />} sx={{ mt: 3.5 }}>Empezar a descubrir</Button>
          </Box>
        </Container>
      </Box>

      <Box component="section" aria-labelledby="travel-stories-title" sx={{ py: { xs: 8, md: 11 }, backgroundColor: '#E9E5DB' }}>
        <Container maxWidth={false} sx={{ width: 'min(100% - 40px, 1180px)', mx: 'auto' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.85fr 1.15fr' }, gap: { xs: 3, md: 9 }, alignItems: 'start' }}>
            <Box>
              <Eyebrow>VOCES QUE SIGUEN VIAJANDO</Eyebrow>
              <Typography id="travel-stories-title" variant="h2" component="h2" sx={{ mt: 1.4, fontFamily: 'Georgia, "Times New Roman", serif', color: 'primary.dark', fontSize: { xs: '2.6rem', md: '3.9rem' } }}>Lo que te llevas también importa.</Typography>
              <Typography sx={{ mt: 2, color: 'text.secondary', maxWidth: 390 }}>Cada viaje se recuerda de una manera distinta. Estas historias son ejemplos editoriales para mostrar cómo podría sentirse la experiencia.</Typography>
              <Chip label="RESEÑAS DE MUESTRA" variant="outlined" sx={{ mt: 2, borderColor: 'rgba(12,83,100,.3)', color: 'primary.dark', letterSpacing: '.08em', fontSize: '.65rem' }} />
            </Box>
            <Stack spacing={2}>
              <Box sx={{ p: { xs: 2.5, md: 4 }, backgroundColor: '#FFFFFF' }}>
                <FormatQuoteRoundedIcon sx={{ color: 'secondary.main', fontSize: 42 }} />
                <Typography variant="h4" component="blockquote" sx={{ mt: 1, fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 400, color: 'primary.dark', lineHeight: 1.4 }}>
                  “No fue solo conocer un lugar nuevo. Fue tener tiempo para disfrutarlo sin sentir que estaba corriendo de un sitio a otro.”
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>VIAJERA DE MUESTRA · EXPERIENCIA CARIBE</Typography>
              </Box>
              <Box sx={{ p: { xs: 2.5, md: 3.2 }, border: '1px solid rgba(18,54,66,.2)' }}>
                <Typography variant="h5" component="blockquote" sx={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 400, color: 'primary.dark', lineHeight: 1.5 }}>
                  “Volví con fotografías, sí, pero sobre todo con ganas de volver a viajar de otra manera.”
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>VIAJERO DE MUESTRA · RUTA INTERNACIONAL</Typography>
              </Box>
            </Stack>
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 9, md: 13 }, backgroundColor: '#F7F5EF' }}>
        <Container maxWidth={false} sx={{ width: 'min(100% - 40px, 1120px)', mx: 'auto' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.75fr 1.25fr' }, gap: { xs: 3, md: 10 }, alignItems: 'start' }}>
            <Box>
              <Eyebrow>UNA FORMA DE ENTENDER EL VIAJE</Eyebrow>
              <Typography variant="h3" component="h2" sx={{ mt: 1.4, fontFamily: 'Georgia, "Times New Roman", serif', color: 'primary.dark' }}>Menos itinerarios iguales. Más historias propias.</Typography>
            </Box>
            <Stack spacing={2.5}>
              <Typography variant="h5" sx={{ fontWeight: 400, lineHeight: 1.55, color: 'text.primary' }}>
                “El mejor recuerdo no siempre es el lugar al que llegaste. A veces es la conversación, el sabor o la pausa que no tenías planeada.”
              </Typography>
              <Divider />
              <Stack direction="row" spacing={3} sx={{ flexWrap: 'wrap', rowGap: 2 }}>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}><PublicRoundedIcon color="primary" /><Typography variant="body2" color="text.secondary">Destinos locales y globales</Typography></Stack>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}><FavoriteBorderRoundedIcon color="primary" /><Typography variant="body2" color="text.secondary">Experiencias con intención</Typography></Stack>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}><FlightTakeoffRoundedIcon color="primary" /><Typography variant="body2" color="text.secondary">Planes a tu propio ritmo</Typography></Stack>
              </Stack>
            </Stack>
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ backgroundColor: 'primary.dark', py: { xs: 8, md: 10 } }}>
        <Container maxWidth={false} sx={{ width: 'min(100% - 40px, 1180px)', mx: 'auto' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr auto' }, alignItems: 'center', gap: 3 }}>
            <Box>
              <Eyebrow light>EL SIGUIENTE CAPÍTULO PUEDE EMPEZAR HOY</Eyebrow>
              <Typography variant="h2" component="h2" sx={{ mt: 1.4, color: '#FFFFFF', fontFamily: 'Georgia, "Times New Roman", serif', fontSize: { xs: '2.6rem', md: '4rem' } }}>¿Qué horizonte te gustaría encontrar?</Typography>
            </Box>
            <Button onClick={goToRegister} variant="contained" color="secondary" size="large" endIcon={<ArrowOutwardRoundedIcon />}>Planear un viaje</Button>
          </Box>
        </Container>
      </Box>
      <SiteFooter />
    </Box>
  )
}

export default LandingPage
