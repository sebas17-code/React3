
import { useState } from 'react';

import {
  Link as RouterLink,
  Navigate,
} from 'react-router-dom';

import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import AuthLayout from '../components/AuthLayout.jsx';
import { useAuth } from '../../../shared/context/useAuth.js';
import { ROUTES, getDashboardRoute } from '../../../shared/routes.js';

const RecoverPasswordPage = () => {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { resetPassword, isAuthenticated, user } = useAuth();

  if (isAuthenticated) {
    return (
      <Navigate
        to={getDashboardRoute(user?.rol)}
        replace
      />
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setSuccess(false);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      setError('Escribe un correo electrónico válido.');
      return;
    }

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setSubmitting(true);

    try {
      await resetPassword(correo, password);

      setSuccess(true);
      setPassword('');
      setConfirmPassword('');
    } catch (resetError) {
      setError(
        resetError.message || 'No fue posible actualizar la contraseña.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="RECUPERA EL ACCESO"
      title="Volvamos a poner el viaje en marcha."
      description="Recupera la contraseña de tu cuenta local de demostración."
    >
      <Alert severity="info" variant="outlined">
        Esta recuperación solo funciona con cuentas creadas en
        este navegador. Las contraseñas de los usuarios de Neon
        no se modifican desde aquí.
      </Alert>

      {error && (
        <Alert severity="error" role="alert">
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" role="status">
          Contraseña actualizada correctamente. Ya puedes iniciar sesión
          en modo demostración.
        </Alert>
      )}

      <Stack
        component="form"
        spacing={2}
        onSubmit={handleSubmit}
        noValidate
      >
        <TextField
          label="Correo electrónico de la cuenta"
          type="email"
          value={correo}
          onChange={(event) => setCorreo(event.target.value)}
          autoComplete="email"
          required
          fullWidth
        />

        <TextField
          label="Nueva contraseña"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="new-password"
          required
          fullWidth
        />

        <TextField
          label="Confirmar nueva contraseña"
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          autoComplete="new-password"
          required
          fullWidth
        />

        <Button
          type="submit"
          variant="contained"
          color="secondary"
          size="large"
          fullWidth
          disabled={
            submitting ||
            !correo.trim() ||
            !password ||
            !confirmPassword
          }
        >
          {submitting ? 'Actualizando...' : 'Actualizar contraseña'}
        </Button>
      </Stack>

      <Button
        component={RouterLink}
        to={ROUTES.login}
        state={{ mode: 'demo', correo }}
        variant="text"
        sx={{ alignSelf: 'center' }}
      >
        Volver al inicio de sesión
      </Button>

      <Typography variant="caption" color="text.secondary">
        Las cuentas de demostración son independientes de PostgreSQL
        y no se comparten entre dispositivos.
      </Typography>
    </AuthLayout>
  );
};

export default RecoverPasswordPage;
