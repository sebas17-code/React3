require('dotenv').config({
  path: require('path').resolve(__dirname, '../.env')
});

const bcrypt = require('bcryptjs');
const pool = require('../src/config/database');

const users = [
  {
    nombre: 'Ana Pérez',
    correo: 'ana@empresa.com',
    password: process.env.SEED_ANA_PASSWORD,
    asignaciones: [
      { proyecto: 'P10', rol: 'Admin', horas: 15 },
      { proyecto: 'P20', rol: 'Editor', horas: 10 }
    ]
  },
  {
    nombre: 'Luis Gómez',
    correo: 'luis@empresa.com',
    password: process.env.SEED_LUIS_PASSWORD,
    asignaciones: [
      { proyecto: 'P10', rol: 'Lector', horas: 8 }
    ]
  },
  {
    nombre: 'Carla Ruiz',
    correo: 'carla@empresa.com',
    password: process.env.SEED_CARLA_PASSWORD,
    asignaciones: [
      { proyecto: 'P10', rol: 'Editor', horas: 20 }
    ]
  }
];

async function seedUsers() {
  const client = await pool.connect();

  try {
    for (const user of users) {
      if (!user.password || user.password.length < 12) {
        throw new Error(`Contraseña inválida para ${user.correo}`);
      }
    }

    await client.query('BEGIN');

    for (const user of users) {
      const hash = await bcrypt.hash(user.password, 12);

      const existing = await client.query(
        `SELECT id_usuario FROM usuario
         WHERE LOWER(correo) = LOWER($1)`,
        [user.correo]
      );

      let userId;

      if (existing.rows.length) {
        userId = existing.rows[0].id_usuario;

        await client.query(
          `UPDATE usuario
           SET nombre_usuario = $1, password = $2
           WHERE id_usuario = $3`,
          [user.nombre, hash, userId]
        );
      } else {
        const result = await client.query(
          `INSERT INTO usuario (nombre_usuario, correo, password)
           VALUES ($1, $2, $3)
           RETURNING id_usuario`,
          [user.nombre, user.correo, hash]
        );

        userId = result.rows[0].id_usuario;
      }

      for (const asignacion of user.asignaciones) {
        const result = await client.query(
          `INSERT INTO asignacion
            (id_usuario, id_proyecto, id_rol, horas_asignadas)
           SELECT $1, p.id_proyecto, r.id_rol, $4
           FROM proyecto p
           CROSS JOIN rol r
           WHERE p.id_proyecto = $2 AND r.rol = $3
           ON CONFLICT (id_usuario, id_proyecto, id_rol)
           DO UPDATE SET horas_asignadas = EXCLUDED.horas_asignadas`,
          [userId, asignacion.proyecto, asignacion.rol, asignacion.horas]
        );

        if (result.rowCount === 0) {
          throw new Error(`No se pudo asignar rol a ${user.correo}`);
        }
      }

      console.log(`Usuario configurado: ${user.correo}`);
    }

    await client.query('COMMIT');
    console.log('Usuarios y asignaciones creados correctamente.');

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error:', error.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

seedUsers();
