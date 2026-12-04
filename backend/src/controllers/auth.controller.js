
const pool = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const COOKIE_NAME = 'horizonte_session';

const normalizeRole = (role) =>
  String(role)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();

function cookieOptions() {
  const production = process.env.NODE_ENV === 'production';

  return {
    httpOnly: true,
    secure: production,
    sameSite: production ? 'none' : 'lax',
    path: '/'
  };
}

async function login(req, res, next) {
  try {
    const { email, password, remember } = req.body || {};

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password ||
      Buffer.byteLength(password, 'utf8') > 72
    ) {
      return res.status(400).json({
        message: 'Correo o contraseña inválidos.'
      });
    }

    // Buscar usuario por correo.
    const result = await pool.query(
      `SELECT id_usuario, nombre_usuario, correo, password
       FROM usuario
       WHERE LOWER(correo) = LOWER($1)
       LIMIT 1`,
      [email.trim()]
    );

    if (!result.rows.length) {
      return res.status(401).json({
        message: 'Credenciales incorrectas.'
      });
    }

    const dbUser = result.rows[0];

    // Verificar contraseña con bcrypt.
    const validPassword = await bcrypt.compare(
      password,
      dbUser.password
    );

    if (!validPassword) {
      return res.status(401).json({
        message: 'Credenciales incorrectas.'
      });
    }

    // Consultar roles y proyectos del usuario.
    const assignmentsResult = await pool.query(
      `SELECT
         r.rol,
         p.id_proyecto,
         p.nombre_proyecto,
         a.horas_asignadas
       FROM asignacion a
       INNER JOIN rol r ON r.id_rol = a.id_rol
       INNER JOIN proyecto p ON p.id_proyecto = a.id_proyecto
       WHERE a.id_usuario = $1
       ORDER BY p.nombre_proyecto, r.rol`,
      [dbUser.id_usuario]
    );

    const assignments = assignmentsResult.rows.map(item => ({
      role: item.rol,
      projectId: item.id_proyecto,
      projectName: item.nombre_proyecto,
      assignedHours: item.horas_asignadas
    }));

    // Obtener roles únicos.
    const roles = [
      ...new Set(assignments.map(item => item.role))
    ];

    const normalizedRoles = roles.map(normalizeRole);

    // El administrador tiene prioridad sobre los demás roles.
    const isAdmin = normalizedRoles.some(role =>
      ['admin', 'administrador'].includes(role)
    );

    // Editor y Lector tienen permisos exclusivamente de consulta.
    const normalizedRole = isAdmin ? 'admin' : 'cliente';
    const isReadOnly = !isAdmin;

    // Configurar duración de la sesión.
    const rememberSession = remember === true;

    const duration = rememberSession
      ? 7 * 24 * 60 * 60 * 1000
      : 30 * 60 * 1000;

    // Generar JWT.
    const token = jwt.sign(
      {
        email: dbUser.correo,
        roles,
        rol: normalizedRole
      },
      process.env.JWT_SECRET,
      {
        subject: String(dbUser.id_usuario),
        expiresIn: rememberSession ? '7d' : '30m',
        issuer: 'horizonte-exquisito',
        audience: 'horizonte-web'
      }
    );

    // Guardar JWT en cookie segura.
    res.cookie(COOKIE_NAME, token, {
      ...cookieOptions(),
      maxAge: duration
    });

    return res.status(200).json({
      message: 'Inicio de sesión exitoso.',
      expiresAt: Date.now() + duration,

      user: {
        id: dbUser.id_usuario,
        nombre: dbUser.nombre_usuario,
        correo: dbUser.correo,
        rol: normalizedRole,
        roles,
        isReadOnly,

        permissions: {
          canManageUsers: isAdmin,
          canEdit: isAdmin,
          canView: true
        },

        assignments
      }
    });

  } catch (error) {
    next(error);
  }
}

// Cerrar sesión eliminando la cookie.
function logout(req, res) {
  res.clearCookie(COOKIE_NAME, cookieOptions());

  return res.status(200).json({
    message: 'Sesión cerrada correctamente.'
  });
}

module.exports = {
  login,
  logout
};
