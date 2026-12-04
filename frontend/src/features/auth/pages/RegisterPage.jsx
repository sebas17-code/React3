
import { useState } from 'react';

import {
  Link as RouterLink,
  Navigate,
  useNavigate,
} from 'react-router-dom';

import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import AuthLayout from '../components/AuthLayout.jsx';
import { useAuth } from '../../../shared/context/useAuth.js';
import { ROUTES, getDashboardRoute } from '../../../shared/routes.js';

const initialForm = {
  nombre: '',
  correo: '',
  telefono: '',
  password: '',
  confirmPassword: '',
};

const RegisterPage = () => {
  const [form, setForm] = useState(initialForm);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register, isAuthenticated, user } = useAuth();

  const navigate = useNavigate();

  if (isAuthenticated) {
    return (
      <Navigate
        to={getDashboardRoute(user?.rol)}
        replace
      />
    );
  }

  const update = (field) => (event) => {
    setForm((previous) => ({
      ...previous,
      [field]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!form.nombre.trim()) {
      setError('Escribe tu nombre completo.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) {
      setError('Escribe un correo electrónico válido.');
      return;
    }

    if (!accepted) {
      setError('Debes aceptar los términos para continuar.');
      return;
    }

    if (form.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setSubmitting(true);

    try {
      await register(form);

      navigate(ROUTES.login, {
        replace: true,
        state: {
          notice: 'Cuenta de demostración creada. Ya puedes iniciar sesión.',
          mode: 'demo',
          correo: form.correo.trim(),
        },
      });
    } catch (registerError) {
      setError(registerError.message || 'No fue posible crear la cuenta.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="EMPIEZA A DESCUBRIR"
      title="Hay un horizonte con tu nombre."
      description="Crea tu cuenta para guardar destinos, consultar tus viajes y tener tus planes en un solo lugar."
    >
      <Alert severity="info" variant="outlined">
        Registro de demostración: la cuenta se guarda únicamente
        en este navegador. No se crea un usuario en Neon.
      </Alert>

      {error && (
        <Alert severity="error" role="alert">
          {error}
        </Alert>
      )}

      <Stack
        component="form"
        spacing={1.8}
        onSubmit={handleSubmit}
        noValidate
      >
        <TextField
          label="Nombre completo"
          value={form.nombre}
          onChange={update('nombre')}
          autoComplete="name"
          required
          fullWidth
        />

        <TextField
          label="Correo electrónico"
          type="email"
          value={form.correo}
          onChange={update('correo')}
          autoComplete="email"
          required
          fullWidth
        />

        <TextField
          label="Teléfono (opcional)"
          value={form.telefono}
          onChange={update('telefono')}
          autoComplete="tel"
          fullWidth
        />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
        >
          <TextField
            label="Contraseña"
            type="password"
            value={form.password}
            onChange={update('password')}
            autoComplete="new-password"
            required
            fullWidth
          />

          <TextField
            label="Confirmar contraseña"
            type="password"
            value={form.confirmPassword}
            onChange={update('confirmPassword')}
            autoComplete="new-password"
            required
            fullWidth
          />
        </Stack>

        <FormControlLabel
          control={
            <Checkbox
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
              size="small"
            />
          }
          label={
            <Typography variant="body2" color="text.secondary">
              Acepto los términos de uso de esta demostración.
            </Typography>
          }
        />

        <Button
          type="submit"
          variant="contained"
          color="secondary"
          size="large"
          fullWidth
          disabled={
            submitting ||
            !form.nombre.trim() ||
            !form.correo.trim() ||
            !form.password ||
            !form.confirmPassword
          }
        >
          {submitting ? 'Creando cuenta...' : 'Crear mi cuenta'}
        </Button>
      </Stack>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ textAlign: 'center' }}
      >
        ¿Ya tienes una cuenta?{' '}
        <Button
          component={RouterLink}
          to={ROUTES.login}
          size="small"
          sx={{ px: 0.5 }}
        >
          Inicia sesión
        </Button>
      </Typography>
    </AuthLayout>
  );
};

export default RegisterPage;
