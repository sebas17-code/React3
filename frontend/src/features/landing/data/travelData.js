const photo = (id, width = 1200, quality = 78) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}`

export const destinations = [
  {
    id: 'cartagena',
    name: 'Cartagena de Indias',
    country: 'Colombia',
    region: 'Nacional',
    label: 'Patrimonio junto al mar',
    description: 'Calles de color, balcones floridos y atardeceres sobre el Caribe.',
    image: photo('photo-1714686495394-73e2bb1bbd39', 1500, 80),
    alt: 'Calle colonial de Cartagena con fachadas coloridas y balcones.',
    featured: true,
  },
  {
    id: 'san-andres',
    name: 'San Andrés',
    country: 'Colombia',
    region: 'Nacional',
    label: 'Siete tonos de azul',
    description: 'Un mar que cambia de color a cada paso.',
    image: photo('photo-1518509562904-e7ef99cdcc86', 1000, 76),
    alt: 'Isla tropical rodeada de mar azul intenso.',
  },
  {
    id: 'eje-cafetero',
    name: 'Eje Cafetero',
    country: 'Colombia',
    region: 'Nacional',
    label: 'Naturaleza que invita a parar',
    description: 'Paisajes verdes, pueblos tranquilos y cultura cafetera.',
    image: photo('photo-1470770841072-f978cf4d019e', 1000, 76),
    alt: 'Lago de montaña rodeado de bosque y cumbres al fondo.',
  },
  {
    id: 'amalfi',
    name: 'Costa Amalfitana',
    country: 'Italia',
    region: 'Internacional',
    label: 'La dolce vita',
    description: 'Pueblos suspendidos entre acantilados y Mediterráneo.',
    image: photo('photo-1516483638261-f4dbaf036963', 1200, 78),
    alt: 'Pueblo costero italiano sobre acantilados frente al mar.',
    featured: true,
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Internacional',
    label: 'Ritmo de isla',
    description: 'Templos, terrazas de arroz y calma tropical.',
    image: photo('photo-1653189382464-25302f3e7409', 1100, 76),
    alt: 'Templo balinés rodeado de vegetación tropical.',
  },
  {
    id: 'paris',
    name: 'París',
    country: 'Francia',
    region: 'Internacional',
    label: 'Una ciudad para perderse',
    description: 'Arte, gastronomía y paseos sin prisa.',
    image: photo('photo-1546702830-d64bd442b73f', 1100, 76),
    alt: 'Calles y tejados de París al atardecer.',
  },
]

export const packages = [
  {
    id: 'caribe-a-tu-ritmo',
    name: 'Caribe a tu ritmo',
    destination: 'Cartagena · Islas del Rosario',
    duration: '5 días · 4 noches',
    price: 1890000,
    currency: 'COP',
    tag: 'Favorito de viajeros',
    image: photo('photo-1507525428034-b723cf961d3e', 1200, 78),
    alt: 'Playa de arena clara y agua turquesa en el Caribe.',
    description: 'Una escapada entre ciudad amurallada, mar abierto y tardes largas.',
  },
  {
    id: 'italia-esencial',
    name: 'Italia esencial',
    destination: 'Roma · Florencia · Venecia',
    duration: '10 días · 9 noches',
    price: 7890000,
    currency: 'COP',
    tag: 'Selección editorial',
    image: photo('photo-1523906834658-6e24ef2386f9', 1200, 78),
    alt: 'Canal histórico de Venecia con arquitectura clásica.',
    description: 'Tres ciudades, siglos de arte y una mesa siempre memorable.',
  },
  {
    id: 'bali-pausa-natural',
    name: 'Bali, pausa natural',
    destination: 'Ubud · Uluwatu',
    duration: '8 días · 7 noches',
    price: 6290000,
    currency: 'COP',
    tag: 'Para desconectar',
    image: photo('photo-1537996194471-e657df975ab4', 1200, 78),
    alt: 'Santuario tradicional de Bali rodeado por vegetación.',
    description: 'Un viaje de naturaleza, bienestar y paisajes que se quedan contigo.',
  },
]

export const formatCOP = (amount) => new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
}).format(amount)

export const demoBookings = [
  { id: 'HE-2408', customer: 'Valentina Ríos', destination: 'Cartagena', date: '12 dic 2026', status: 'Confirmada', amount: 1890000 },
  { id: 'HE-2412', customer: 'Mateo Gómez', destination: 'Italia esencial', date: '18 ene 2027', status: 'Pendiente', amount: 7890000 },
  { id: 'HE-2417', customer: 'Isabella Mora', destination: 'Bali', date: '04 feb 2027', status: 'Confirmada', amount: 6290000 },
  { id: 'HE-2421', customer: 'Samuel Ortiz', destination: 'San Andrés', date: '20 feb 2027', status: 'En revisión', amount: 2150000 },
]
