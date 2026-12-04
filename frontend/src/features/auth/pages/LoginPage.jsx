
import { useState } from 'react';

import {
  Link as RouterLink,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom';

import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';

import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

import AuthLayout from '../components/AuthLayout.jsx';
import { useAuth } from '../../../shared/context/useAuth.js';
import { ROUTES, getDashboardRoute } from '../../../shared/routes.js';

const LoginPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [correo, setCorreo] = useState(location.state?.correo || '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [mode, setMode] = useState(
    location.state?.mode === 'demo' ? 'demo' : 'neon'
  );

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login, isAuthenticated, user } = useAuth();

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

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      setError('Escribe un correo electrónico válido.');
      return;
    }

    if (!password) {
      setError('Ingresa tu contraseña.');
      return;
    }

    setSubmitting(true);

    try {
      const authenticatedUser = await login(
        correo,
        password,
        remember,
        mode
      );

      const requestedPath = location.state?.from?.pathname;

      navigate(
        requestedPath || getDashboardRoute(authenticatedUser.rol),
        { replace: true }
      );
    } catch (loginError) {
      setError(loginError.message || 'No fue posible iniciar sesión.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="BIENVENIDO DE NUEVO"
      title="Tu próximo viaje empieza aquí."
      description="Ingresa a tu espacio y continúa organizando las experiencias que quieres vivir."
    >
      {location.state?.notice && (
        <Alert severity="success">
          {location.state.notice}
        </Alert>
      )}

      <Stack spacing={1}>
        <Typography variant="subtitle2" color="primary.dark">
          Tipo de acceso
        </Typography>

        <ToggleButtonGroup
          exclusive
          fullWidth
          color="primary"
          size="small"
          value={mode}
          onChange={(event, nextMode) => {
            if (nextMode) {
              setMode(nextMode);
              setError('');
              setPassword('');
            }
          }}
        >
          <ToggleButton value="neon">
            Cuenta Neon
          </ToggleButton>

          <ToggleButton value="demo">
            Demo local
          </ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      {mode === 'neon' ? (
        <Alert severity="info" variant="outlined">
          Acceso para usuarios registrados en la base de datos de Neon.
        </Alert>
      ) : (
        <Alert severity="info" variant="outlined">
          Modo de demostración. Las cuentas se guardan en este navegador.
          <br />
          Administrador demo:
          <strong> admin@horizonteexquisito.com</strong>
          <br />
          Contraseña: <strong>Admin123!</strong>
        </Alert>
      )}

      {error && (
        <Alert severity="error" role="alert">
          {error}
        </Alert>
      )}

      <Stack
        component="form"
        spacing={2.2}
        onSubmit={handleSubmit}
        noValidate
      >
        <TextField
          label="Correo electrónico"
          type="email"
          value={correo}
          onChange={(event) => setCorreo(event.target.value)}
          autoComplete="username"
          required
          fullWidth
        />

        <TextField
          label="Contraseña"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
          fullWidth
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showPassword
                        ? 'Ocultar contraseña'
                        : 'Mostrar contraseña'
                    }
                    onClick={() => setShowPassword((value) => !value)}
                    edge="end"
                  >
                    {showPassword
                      ? <VisibilityOffRoundedIcon />
                      : <VisibilityRoundedIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Stack
          direction="row"
          sx={{
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1,
          }}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                size="small"
              />
            }
            label={
              <Typography variant="body2" color="text.secondary">
                Mantener mi sesión
              </Typography>
            }
          />

          <Button
            component={RouterLink}
            to={ROUTES.recoverPassword}
            color="primary"
            size="small"
            sx={{ px: 0 }}
          >
            ¿Olvidaste tu contraseña?
          </Button>
        </Stack>

        <Button
          type="submit"
          variant="contained"
          color="secondary"
          size="large"
          fullWidth
          endIcon={<ArrowForwardRoundedIcon />}
          disabled={submitting || !correo.trim() || !password}
        >
          {submitting ? 'Ingresando...' : 'Entrar a mi espacio'}
        </Button>
      </Stack>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ textAlign: 'center' }}
      >
        ¿Aún no tienes una cuenta?{' '}
        <Button
          component={RouterLink}
          to={ROUTES.register}
          size="small"
          sx={{ px: 0.5 }}
        >
          Crear cuenta demo
        </Button>
      </Typography>
    </AuthLayout>
  );
};

export default LoginPage;
