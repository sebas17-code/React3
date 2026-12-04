
const path = require('path');

require('dotenv').config({
  path: path.resolve(__dirname, '../.env')
});
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth.routes');

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 64) {
  throw new Error('JWT_SECRET no está configurado correctamente.');
}

if (!process.env.FRONTEND_URL) {
  throw new Error('FRONTEND_URL no está configurada.');
}

const app = express();
const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

app.disable('x-powered-by');

app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));

app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

// Ruta principal: información del estado de la API.
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API de Horizonte Exquisito funcionando correctamente.',
    status: 'OK',
    service: 'horizonte-exquisito-api'
  });
});

app.use('/api/auth', authRoutes);

// Rutas no encontradas.
app.use((req, res) => {
  res.status(404).json({
    message: 'Ruta no encontrada.'
  });
});

app.use((error, req, res, next) => {
  console.error('Error del servidor:', error.message);

  res.status(error.status || 500).json({
    message: error.status
      ? error.message
      : 'Error interno del servidor.'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
