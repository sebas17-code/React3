# ✈️ Horizonte Exquisito

> **Agencia de viajes nacionales e internacionales**  
> Aplicación web académica con frontend en React + Material UI, backend en Node.js + Express y base de datos PostgreSQL alojada en Neon.

<p align="center">
  <strong>🌎 Explora destinos · 🧳 Organiza tus viajes · ✨ Vive nuevas experiencias</strong>
</p>

---

## 📌 Tabla de contenido

- [📖 Descripción](#-descripción)
- [🎯 Objetivos](#-objetivos)
- [🏗️ Arquitectura](#️-arquitectura)
- [🧰 Tecnologías y herramientas](#-tecnologías-y-herramientas)
- [📁 Estructura del proyecto](#-estructura-del-proyecto)
- [✨ Funcionalidades](#-funcionalidades)
- [🔐 Autenticación y tipos de cuenta](#-autenticación-y-tipos-de-cuenta)
- [👥 Usuarios académicos de prueba](#-usuarios-académicos-de-prueba)
- [🗄️ Base de datos](#️-base-de-datos)
- [⚙️ Requisitos previos](#️-requisitos-previos)
- [🚀 Instalación y ejecución local](#-instalación-y-ejecución-local)
- [🔌 API y endpoints](#-api-y-endpoints)
- [☁️ Despliegue](#️-despliegue)
- [🔒 Seguridad y consideraciones](#-seguridad-y-consideraciones)
- [🧪 Comprobaciones](#-comprobaciones)
- [🌿 Git y colaboración](#-git-y-colaboración)
- [📝 Estado y mejoras conocidas](#-estado-y-mejoras-conocidas)

---

## 📖 Descripción

**Horizonte Exquisito** es una aplicación web que representa una agencia de viajes con destinos nacionales e internacionales. El proyecto utiliza una arquitectura separada entre frontend y backend:

- El **frontend** presenta la experiencia de usuario, los formularios y los dashboards.
- El **backend** expone los servicios de autenticación mediante una API REST.
- **PostgreSQL en Neon** almacena los usuarios, roles, proyectos y asignaciones utilizados por las cuentas reales.
- **Render** aloja el backend y **Vercel** aloja el frontend.

El alcance de la integración con PostgreSQL se concentra en el inicio y cierre de sesión. El registro y la recuperación de contraseña existentes se mantienen como funcionalidades demostrativas locales del frontend.

## 🎯 Objetivos

- Construir una interfaz de agencia de viajes con React y Material UI.
- Separar la presentación del frontend de los servicios de backend.
- Conectar el login real con PostgreSQL mediante Express.
- Gestionar roles y permisos para distinguir administradores de usuarios de consulta.
- Mantener las funcionalidades de demostración local sin mezclarlas con las cuentas de Neon.
- Publicar el frontend y el backend en servicios independientes.

## 🏗️ Arquitectura

```mermaid
flowchart TD
    A[Usuario / Navegador] --> B[Frontend React + Material UI]
    B -->|HTTPS /api/auth/login y logout| C[Backend Node.js + Express]
    C -->|pg / SSL| D[(PostgreSQL en Neon)]
    B -.->|Registro y recuperación demo| E[(localStorage del navegador)]
    B --> F[Vercel]
    C --> G[Render]
    G --> D
```

| Componente | Tecnología | Plataforma |
|---|---|---|
| Interfaz web | React + Material UI | Vercel |
| Herramientas de frontend | Vite, Emotion, React Router | Vercel |
| API | Node.js + Express | Render |
| Persistencia real | PostgreSQL | Neon |
| Persistencia demo | `localStorage` / `sessionStorage` | Navegador |
| Control de versiones | Git y GitHub | GitHub |

### 🌐 Direcciones

| Servicio | Dirección |
|---|---|
| Backend Render | [https://react3-tfql.onrender.com](https://react3-tfql.onrender.com) |
| Estado de la API | [https://react3-tfql.onrender.com/](https://react3-tfql.onrender.com/) |
| Frontend Vercel | https://react3-colse.vercel.app/](https://react3-colse.vercel.app/) |
| Repositorio GitHub | [https://github.com/sebas17-code/React3](https://github.com/sebas17-code/React3) |
| Consola Neon | [https://console.neon.tech/](https://console.neon.tech/) |

La ruta principal del backend (`GET /`) devuelve un JSON de estado de la API. No es una página web del frontend.

## 🧰 Tecnologías y herramientas

### Frontend

- **React 19** — construcción de interfaces mediante componentes.
- **Vite 8** — servidor de desarrollo y compilación.
- **Material UI 9 (MUI)** — componentes visuales.
- **Emotion** — motor de estilos utilizado por MUI.
- **React Router** — navegación y rutas protegidas.
- **Roboto** — tipografía de la interfaz.
- **vite-plugin-pwa / Workbox** — generación de los recursos de la Progressive Web App.
- **JavaScript** — lógica de la aplicación.

La interfaz utiliza Material UI, `ThemeProvider`, `CssBaseline` y la propiedad `sx` para los estilos. No utiliza Bootstrap ni Tailwind como framework de interfaz.

### Backend

- **Node.js 24.x** — entorno de ejecución.
- **Express 5** — servidor y rutas HTTP.
- **pg** — conexión y consultas a PostgreSQL.
- **bcryptjs** — comparación de contraseñas con hashes bcrypt.
- **jsonwebtoken** — generación de tokens JWT.
- **cookie-parser** — lectura y manejo de cookies.
- **cors** — control de orígenes permitidos.
- **helmet** — cabeceras HTTP de seguridad.
- **express-rate-limit** — limitación de intentos de login.
- **dotenv** — carga de variables de entorno.

### Servicios y herramientas de desarrollo

- **Neon:** base de datos PostgreSQL administrada.
- **Render:** despliegue del backend.
- **Vercel:** despliegue del frontend.
- **Git y GitHub:** control de versiones y repositorio remoto.
- **Visual Studio Code:** editor recomendado.
- **PowerShell:** terminal utilizada para los comandos de desarrollo en Windows.

## 📁 Estructura del proyecto

El repositorio está organizado en dos aplicaciones independientes:

```text
React3/
│
├── backend/
│   ├── db/
│   │   └── schema.sql
│   │
│   ├── scripts/
│   │   └── seed-users.js
│   │
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── test-connection.js
│   │   │
│   │   ├── controllers/
│   │   │   └── auth.controller.js
│   │   │
│   │   ├── routes/
│   │   │   └── auth.routes.js
│   │   │
│   │   └── server.js
│   │
│   ├── .env                  # Local; no se sube a Git
│   ├── .env.example          # Plantilla; sí se sube a Git
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/               # Favicon, imágenes e iconos PWA
│   ├── src/
│   │   ├── features/
│   │   │   ├── admin/
│   │   │   │   └── pages/
│   │   │   │       └── AdminDashboard.jsx
│   │   │   ├── auth/
│   │   │   │   └── pages/
│   │   │   │       ├── LoginPage.jsx
│   │   │   │       ├── RegisterPage.jsx
│   │   │   │       └── RecoverPasswordPage.jsx
│   │   │   └── client/
│   │   │       └── pages/
│   │   │           └── ClientDashboard.jsx
│   │   │
│   │   └── shared/
│   │       ├── components/
│   │       │   └── DashboardLayout.jsx
│   │       ├── context/
│   │       │   └── AuthContext.jsx
│   │       └── services/
│   │           ├── authService.js
│   │           └── userService.js
│   │
│   ├── .env.local            # Local; no se sube a Git
│   ├── .env.example          # Plantilla; sí se sube a Git
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

> La estructura muestra los archivos principales relacionados con la arquitectura y la autenticación. Se omiten algunos componentes, páginas, recursos y archivos auxiliares del frontend para facilitar la lectura.

### 📂 Archivos importantes

| Archivo | Responsabilidad |
|---|---|
| `backend/db/schema.sql` | Crea las tablas y relaciones de PostgreSQL. |
| `backend/scripts/seed-users.js` | Inserta los usuarios y asignaciones académicas iniciales. |
| `backend/src/config/database.js` | Configura el pool de conexiones de PostgreSQL. |
| `backend/src/config/test-connection.js` | Comprueba la conexión con Neon. |
| `backend/src/controllers/auth.controller.js` | Implementa login y logout. |
| `backend/src/routes/auth.routes.js` | Declara las rutas de autenticación y el límite de intentos. |
| `backend/src/server.js` | Configura Express, CORS, Helmet, cookies y servidor HTTP. |
| `frontend/src/shared/services/authService.js` | Realiza las solicitudes HTTP al backend. |
| `frontend/src/shared/services/userService.js` | Administra las cuentas demo locales. |
| `frontend/src/shared/context/AuthContext.jsx` | Mantiene el estado de autenticación de la interfaz. |

## ✨ Funcionalidades

### 🌍 Experiencia de viajes

- Landing page de la agencia.
- Destinos nacionales e internacionales de demostración.
- Navegación pública y páginas de autenticación.
- Dashboard de cliente.
- Dashboard administrativo.
- Diseño adaptable basado en Material UI.
- Instalación como PWA mediante el manifiesto y el service worker generados por Vite PWA.

### 🔑 Autenticación real con Neon

- Inicio de sesión validado contra PostgreSQL.
- Comparación de contraseñas con bcrypt.
- Consulta de roles, proyectos y asignaciones.
- Generación de JWT.
- Entrega del JWT mediante cookie `httpOnly`.
- Cierre de sesión mediante eliminación de la cookie.

### 🧪 Funcionalidades de demostración local

- Registro de usuarios demo en el navegador.
- Inicio de sesión demo.
- Recuperación local de contraseña.
- Administración de cuentas demo desde el dashboard administrativo.
- Los datos demo se guardan en el navegador y no se sincronizan con Neon.

## 🔐 Autenticación y tipos de cuenta

La pantalla de login permite seleccionar entre dos modalidades independientes:

### 1. Cuenta Neon (real)

- Las credenciales se validan en el backend.
- El usuario debe existir en la tabla `usuario` de Neon.
- Las contraseñas se almacenan como hashes bcrypt.
- Los roles y asignaciones se consultan desde PostgreSQL.
- La cookie de sesión se llama `horizonte_session`.

### 2. Cuenta demo (local)

- Las cuentas se almacenan en `localStorage` del navegador.
- El registro no crea usuarios en Neon.
- La recuperación no modifica contraseñas de Neon.
- Las cuentas demo no se comparten entre navegadores ni dispositivos.
- Las contraseñas demo utilizan PBKDF2 con SHA-256, 600.000 iteraciones y sal aleatoria individual.
- Es un mecanismo para demostración académica, no un sistema de autenticación de producción.

### 🧑‍💼 Roles y permisos

Los roles proceden de las asignaciones guardadas en Neon. La aplicación aplica esta equivalencia:

| Rol almacenado en Neon | Rol en React | Acceso |
|---|---|---|
| Admin | `admin` | Dashboard administrativo y permisos de gestión. |
| Editor | `cliente` | Dashboard de cliente, solo consulta. |
| Lector | `cliente` | Dashboard de cliente, solo consulta. |

**Prioridad:** si un usuario tiene varios roles, `Admin` prevalece sobre los demás. Por ejemplo, Ana tiene Admin y Editor, pero accede como administradora.

Permisos devueltos por el backend:

| Permiso | Admin | Editor / Lector |
|---|---:|---:|
| `canManageUsers` | `true` | `false` |
| `canEdit` | `true` | `false` |
| `canView` | `true` | `true` |
| `isReadOnly` | `false` | `true` |

El dashboard administrativo gestiona cuentas demo locales. No modifica los usuarios reales de Neon. Las funciones de catálogo, reservas y estadísticas que aparecen en la interfaz son demostrativas.

## 👥 Usuarios académicos de prueba

> ⚠️ **Credenciales exclusivamente académicas.** Se documentan para facilitar la evaluación y las pruebas del proyecto. No reutilizar estas contraseñas en servicios reales ni en otras aplicaciones.

### 🗄️ Cuentas reales de Neon

Seleccionar **Cuenta Neon** en el formulario de login.

| Usuario | Correo | Contraseña | Rol efectivo | Asignaciones |
|---|---|---|---|---|
| Ana Pérez | `ana@empresa.com` | `Ana123456789` | Admin | Portal Web: Admin, 15 h; Aplicación Móvil: Editor, 10 h. |
| Luis Gómez | `luis@empresa.com` | `Luis12345678` | Cliente (Lector) | Portal Web: Lector, 8 h. |
| Carla Ruiz | `carla@empresa.com` | `Carla1234567` | Cliente (Editor) | Portal Web: Editor, 20 h. |

### 💻 Administrador demo local

Seleccionar **Modo de demostración** en el formulario de login.

| Usuario | Correo | Contraseña |
|---|---|---|
| Administrador demo | `admin@horizonteexquisito.com` | `Admin123!` |

Esta cuenta se crea o inicializa en el almacenamiento local del navegador. No es una cuenta de Neon.

### 🧩 Resumen de asignaciones en Neon

| Usuario | Rol | Proyecto | Horas asignadas |
|---|---|---|---:|
| Ana Pérez | Admin | Portal Web (P10) | 15 |
| Ana Pérez | Editor | Aplicación Móvil (P20) | 10 |
| Luis Gómez | Lector | Portal Web (P10) | 8 |
| Carla Ruiz | Editor | Portal Web (P10) | 20 |

## 🗄️ Base de datos

**Motor:** PostgreSQL  
**Proveedor:** Neon  
**Base de datos:** `neondb`  
**Usuario de conexión utilizado en el entorno académico:** `neondb_owner`

La base de datos contiene cuatro tablas principales:

### `usuario`

| Columna | Uso |
|---|---|
| `id_usuario` | Clave primaria. |
| `nombre_usuario` | Nombre de la persona. |
| `correo` | Correo de acceso. |
| `password` | Hash de contraseña bcrypt. |

### `rol`

| Columna | Uso |
|---|---|
| `id_rol` | Clave primaria. |
| `rol` | Nombre del rol: Admin, Editor o Lector. |
| `descripcion_rol` | Descripción del rol. |

### `proyecto`

| Columna | Uso |
|---|---|
| `id_proyecto` | Clave primaria. |
| `nombre_proyecto` | Nombre del proyecto. |

Proyectos académicos iniciales:

- `P10`: Portal Web.
- `P20`: Aplicación Móvil.

### `asignacion`

| Columna | Uso |
|---|---|
| `id_asignacion` | Clave primaria. |
| `id_usuario` | Relación con `usuario`. |
| `id_proyecto` | Relación con `proyecto`. |
| `id_rol` | Relación con `rol`. |
| `horas_asignadas` | Horas asignadas al usuario en el proyecto. |

Las relaciones entre las cuatro tablas se encuentran definidas en `backend/db/schema.sql`.

## ⚙️ Requisitos previos

Instalar en el equipo:

- Node.js 24.x.
- npm incluido con Node.js.
- Git.
- Visual Studio Code (recomendado).
- Una cuenta de Neon para usar la base de datos.

El backend se probó localmente con Node `24.22.0`; Render informó Node `24.22.1` durante el despliegue.

## 🚀 Instalación y ejecución local

### 1. Clonar el repositorio

```powershell
git clone https://github.com/sebas17-code/React3.git
cd React3
```

### 2. Configurar el backend

Entrar a la carpeta e instalar dependencias:

```powershell
cd backend
npm ci
```

Crear el archivo local de variables de entorno a partir de la plantilla:

```powershell
Copy-Item .env.example .env
```

Abrir `backend/.env` y completar los valores locales:

```ini
PORT=3000
NODE_ENV=development
DATABASE_URL=PEGAR_AQUI_LA_URL_DE_NEON
JWT_SECRET=PEGAR_AQUI_UN_SECRETO_ALEATORIO
FRONTEND_URL=http://localhost:5173
```

La URL de Neon debe incluir SSL. En el entorno probado se utilizó `sslmode=verify-full`.

Generar un secreto JWT desde PowerShell:

```powershell
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copiar el resultado en `JWT_SECRET`. No publicar el valor.

### 3. Crear el esquema de la base de datos

1. Abrir el proyecto en Neon Console.
2. Entrar al SQL Editor.
3. Abrir el archivo `backend/db/schema.sql` en el editor local.
4. Copiar su contenido al SQL Editor de Neon.
5. Ejecutar el script una sola vez en la base de datos correspondiente.

> Si las tablas ya existen y contienen los usuarios de prueba, no vuelvas a ejecutar un esquema que no esté preparado para una instalación repetida. Revisa primero el estado de la base de datos.

### 4. Crear los usuarios académicos iniciales

El proyecto incluye `backend/scripts/seed-users.js` y el comando `npm run seed`.

El script utiliza estas variables opcionales de entorno para las contraseñas iniciales:

```ini
SEED_ANA_PASSWORD=Ana123456789
SEED_LUIS_PASSWORD=Luis12345678
SEED_CARLA_PASSWORD=Carla1234567
```

Añadirlas al `.env` local únicamente cuando se vaya a ejecutar el seed. Las contraseñas se procesan con bcrypt; no se almacenan en texto plano en PostgreSQL.

Ejecutar el seed una sola vez en una base preparada para la carga inicial:

```powershell
npm run seed
```

Si los usuarios ya existen en Neon, no es necesario volver a ejecutar el script.

### 5. Probar la conexión con Neon

Desde `backend`:

```powershell
node .\src\config\test-connection.js
```

La conexión correcta muestra un mensaje similar a:

```text
Conexión con Neon exitosa.
database_name: neondb
database_user: neondb_owner
```

### 6. Iniciar el backend

Modo desarrollo:

```powershell
npm run dev
```

Modo normal:

```powershell
npm start
```

El backend local utiliza:

```text
http://localhost:3000
```

Comprobar la ruta principal desde otra terminal:

```powershell
Invoke-RestMethod http://localhost:3000/
```

Respuesta esperada:

```json
{
  "message": "API de Horizonte Exquisito funcionando correctamente.",
  "status": "OK",
  "service": "horizonte-exquisito-api"
}
```

### 7. Configurar el frontend

Abrir una segunda terminal desde la raíz del repositorio:

```powershell
cd frontend
npm ci
```

Crear las variables locales:

```powershell
Copy-Item .env.example .env.local
```

El archivo `frontend/.env.local` debe contener:

```ini
VITE_API_URL=http://localhost:3000
```

Iniciar Vite:

```powershell
npm run dev
```

La dirección habitual de desarrollo es:

```text
http://localhost:5173
```

Para compilar una versión de producción local:

```powershell
npm run build
```

Para revisar el código con Oxlint:

```powershell
npm run lint
```

## 🔌 API y endpoints

**URL base Render:** `https://react3-tfql.onrender.com`

La API de autenticación expone exclusivamente estos dos endpoints:

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/api/auth/login` | Valida las credenciales en Neon, consulta roles y asignaciones y establece la cookie de sesión. |
| `POST` | `/api/auth/logout` | Elimina la cookie `horizonte_session`. |

Además, `GET /` devuelve el estado informativo de la API.

### 🔑 Login

**Ruta:** `POST /api/auth/login`  
**Content-Type:** `application/json`

Ejemplo de solicitud:

```json
{
  "email": "ana@empresa.com",
  "password": "Ana123456789",
  "remember": true
}
```

Parámetros:

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---:|---|
| `email` | string | Sí | Correo registrado en Neon. |
| `password` | string | Sí | Contraseña de la cuenta Neon. |
| `remember` | boolean | No | `true`: cookie de 7 días; `false`: cookie de 30 minutos. |

Respuesta exitosa: `200 OK`. El backend devuelve información del usuario y establece una cookie `httpOnly` llamada `horizonte_session`.

Respuestas de error contempladas:

- `400`: datos de entrada inválidos.
- `401`: credenciales incorrectas.
- `429`: se excedió el límite de intentos.
- `500`: error interno del servidor.

### 🚪 Logout

**Ruta:** `POST /api/auth/logout`

El endpoint elimina la cookie `horizonte_session` y devuelve una respuesta de confirmación.

Ejemplo de respuesta:

```json
{
  "message": "Sesión cerrada correctamente."
}
```

### 🛡️ Protección de login

La ruta de login utiliza `express-rate-limit` con un límite de 10 intentos por ventana de 15 minutos.

### 🧾 Datos devueltos por el login

El objeto `user` incluye información equivalente a:

```json
{
  "id": 1,
  "nombre": "Ana Pérez",
  "correo": "ana@empresa.com",
  "rol": "admin",
  "roles": ["Admin", "Editor"],
  "isReadOnly": false,
  "permissions": {
    "canManageUsers": true,
    "canEdit": true,
    "canView": true
  },
  "assignments": []
}
```

El contenido de `assignments` se obtiene de las asignaciones reales de la base de datos.

## ☁️ Despliegue

### 🟣 Backend en Render

Servicio desplegado:

`https://react3-tfql.onrender.com`

Configuración utilizada:

| Campo | Valor |
|---|---|
| Repository | `sebas17-code/React3` |
| Branch | `main` |
| Root Directory | `backend` |
| Runtime | Node |
| Build Command | `npm ci` |
| Start Command | `npm start` |

Variables de entorno configuradas en Render:

| Variable | Valor esperado |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | URL privada de conexión de Neon; no documentar el valor real. |
| `JWT_SECRET` | Secreto aleatorio fuerte; no documentar el valor real. |
| `FRONTEND_URL` | Origen público exacto de Vercel, sin barra final. |

Render proporciona `PORT`; no es necesario fijarlo manualmente. El servidor escucha en `0.0.0.0`.

### ▲ Frontend en Vercel

Configuración del proyecto:

| Campo | Valor |
|---|---|
| Repository | `sebas17-code/React3` |
| Branch | `main` |
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Variable de entorno de Vercel:

| Variable | Valor |
|---|---|
| `VITE_API_URL` | `https://react3-tfql.onrender.com` |

El frontend utiliza conexión directa desde el navegador hacia Render. No se utiliza `frontend/vercel.json` ni un proxy de Vercel en esta modalidad.

**Después de obtener el dominio público de Vercel:** actualizar `FRONTEND_URL` en Render con ese origen exacto, por ejemplo `https://nombre-del-proyecto.vercel.app`, guardar los cambios y volver a desplegar el backend.

> **Pendiente de completar:** agregar aquí la URL pública definitiva de Vercel una vez confirmada.

## 🔒 Seguridad y consideraciones

- Los archivos `.env` y `.env.local` contienen valores locales y no deben subirse al repositorio.
- Los archivos `.env.example` son plantillas sin secretos y sí deben versionarse.
- No publicar `DATABASE_URL`, `JWT_SECRET` ni credenciales reales de administración de Neon.
- Las contraseñas Neon se almacenan como hashes bcrypt.
- La cookie de sesión es `httpOnly`; en producción utiliza `Secure` y `SameSite=None`.
- El frontend utiliza `credentials: 'include'` en las solicitudes de autenticación.
- CORS permite el origen indicado por `FRONTEND_URL` y credenciales.
- Express utiliza Helmet y limita el tamaño del JSON recibido a 10 KB.
- El login tiene un límite de intentos mediante `express-rate-limit`.
- Las cuentas demo son manipulables desde el navegador y son exclusivamente académicas.

### ⚠️ Limitaciones conocidas de la autenticación

1. **Cookies entre dominios:** el frontend Vercel y el backend Render tienen dominios diferentes. Aunque la cookie usa `SameSite=None; Secure` y CORS permite credenciales, algunos navegadores o configuraciones de privacidad pueden bloquear cookies de terceros. Es necesario probar login y logout desde el dominio público de Vercel.
2. **Sesión restaurada en el frontend:** el contexto conserva información del usuario y la expiración en `localStorage` o `sessionStorage`, pero no existe un endpoint `/me` para verificar la sesión contra el servidor al recargar la página.
3. **Revocación de JWT:** logout elimina la cookie del navegador, pero no revoca un JWT que haya sido copiado previamente. Ese token puede seguir siendo válido hasta su expiración.
4. **Registro y recuperación:** solo funcionan para cuentas demo locales. No crean ni modifican cuentas de Neon.
5. **Dashboards:** algunas funciones de viajes, reservas, catálogo y estadísticas son demostrativas y no representan operaciones persistidas en el backend.

Estas limitaciones deben tenerse presentes antes de utilizar el proyecto con datos o usuarios reales.

## 🧪 Comprobaciones

### Backend

Desde `backend`:

```powershell
npm audit
node --check .\src\server.js
node --check .\src\controllers\auth.controller.js
node --check .\src\routes\auth.routes.js
node .\src\config\test-connection.js
```

### Frontend

Desde `frontend`:

```powershell
npm run lint
npm run build
npm audit --omit=dev
```

En la última validación registrada durante el desarrollo:

- Oxlint: 0 warnings y 0 errors.
- Vite Build: exitoso, 709 módulos transformados.
- Auditoría de dependencias de producción del frontend: 0 vulnerabilidades.
- Auditoría del backend: 0 vulnerabilidades.

Las auditorías pueden cambiar cuando se actualicen dependencias; repetirlas antes de cada entrega.

## 🌿 Git y colaboración

Repositorio:

[https://github.com/sebas17-code/React3](https://github.com/sebas17-code/React3)

Rama principal: `main`.

Comandos habituales desde la raíz:

```powershell
git status
git add backend frontend
git commit -m "mensaje del cambio"
git push origin main
```

Antes de subir cambios, verificar que no estén incluidos archivos `.env` reales:

```powershell
git status --short
git diff --cached --name-only
git check-ignore -v backend/.env frontend/.env.local
```

Los archivos `.env.example` deben permanecer versionados.

## 📝 Estado y mejoras conocidas

### Implementado

- Frontend React + Material UI.
- Backend Express conectado a Neon.
- Tablas `usuario`, `rol`, `proyecto` y `asignacion`.
- Usuarios académicos iniciales y asignaciones.
- Login Neon con bcrypt y JWT en cookie `httpOnly`.
- Logout que elimina la cookie.
- Roles Admin, Editor y Lector con permisos diferenciados.
- Registro, login y recuperación de cuentas demo locales.
- Despliegue del backend en Render.
- Ruta raíz informativa de estado de la API.

### Pendiente de verificación en producción

- Confirmar el dominio definitivo del frontend Vercel y documentarlo arriba.
- Configurar `FRONTEND_URL` en Render con el dominio definitivo.
- Probar login y logout Neon desde el navegador en Vercel.
- Probar el comportamiento de cookies en los navegadores objetivo.
- Probar las rutas de React al recargar páginas internas.
- Confirmar el flujo de registro y recuperación demo en el frontend desplegado.

---
## Autor
Sebastian Monsalve
<p align="center">
  **🌅 Horizonte Exquisito — Cada destino comienza con una experiencia.**
</p>
