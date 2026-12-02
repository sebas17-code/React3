const pool = require('./database');

async function testConnection() {
  try {
    const result = await pool.query(`
      SELECT
        NOW() AS server_time,
        current_database() AS database_name,
        current_user AS database_user
    `);

    console.log('Conexión con Neon exitosa.');
    console.log(result.rows[0]);

  } catch (error) {
    console.error('Error conectando con Neon:', error.message);
    process.exitCode = 1;

  } finally {
    await pool.end();
  }
}

testConnection();