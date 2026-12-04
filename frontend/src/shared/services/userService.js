
import { ADMIN_DEMO, STORAGE_KEYS, USER_ROLES } from './authConfig.js';

const ITERATIONS = 600000;
const KEY_LENGTH = 256;
const encoder = new TextEncoder();

const canUseStorage = () =>
  typeof window !== 'undefined' && Boolean(window.localStorage);

const ensureCrypto = () => {
  if (
    !globalThis.crypto?.subtle ||
    !globalThis.crypto?.getRandomValues ||
    typeof btoa !== 'function' ||
    typeof atob !== 'function'
  ) {
    throw new Error(
      'La autenticación de demostración requiere localhost o HTTPS.'
    );
  }
};

const readUsers = () => {
  if (!canUseStorage()) return [];

  try {
    const data = window.localStorage.getItem(STORAGE_KEYS.users);
    const users = data ? JSON.parse(data) : [];
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
};

const saveUsers = (users) => {
  if (!canUseStorage()) {
    throw new Error('El almacenamiento local no está disponible.');
  }

  try {
    window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  } catch {
    throw new Error('No fue posible guardar los datos de demostración.');
  }
};

const bytesToBase64 = (bytes) => {
  let binary = '';

  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  return btoa(binary);
};

const base64ToBytes = (value) =>
  Uint8Array.from(atob(value), (character) => character.charCodeAt(0));

const deriveHash = async (password, salt, iterations = ITERATIONS) => {
  ensureCrypto();

  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations,
      hash: 'SHA-256',
    },
    key,
    KEY_LENGTH
  );

  return bytesToBase64(new Uint8Array(bits));
};

const createPasswordRecord = async (password) => {
  const salt = crypto.getRandomValues(new Uint8Array(16));

  return {
    salt: bytesToBase64(salt),
    passwordHash: await deriveHash(password, salt),
    hashAlgorithm: 'PBKDF2-SHA256',
    iterations: ITERATIONS,
  };
};

const verifyPassword = async (password, user) => {
  if (!user.passwordHash || !user.salt) return false;

  const iterations = Number(user.iterations);

  if (
    !Number.isInteger(iterations) ||
    iterations < 100000 ||
    iterations > 1000000
  ) {
    return false;
  }

  const salt = base64ToBytes(user.salt);
  const calculatedHash = await deriveHash(password, salt, iterations);

  const left = encoder.encode(calculatedHash);
  const right = encoder.encode(user.passwordHash);

  if (left.length !== right.length) return false;

  let difference = 0;

  for (let index = 0; index < left.length; index += 1) {
    difference |= left[index] ^ right[index];
  }

  return difference === 0;
};

const generateId = () =>
  globalThis.crypto?.randomUUID?.() ||
  `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const sanitizeUser = (user) => {
  if (!user) return null;

  const publicUser = { ...user };

  delete publicUser.password;
  delete publicUser.passwordHash;
  delete publicUser.salt;
  delete publicUser.iterations;
  delete publicUser.hashAlgorithm;

  const isAdmin = user.rol === USER_ROLES.ADMIN;

  return {
    ...publicUser,
    roles: user.roles || [
      isAdmin ? 'Administrador (Demo)' : 'Cliente (Demo)',
    ],
    authMode: 'demo',
    isReadOnly: !isAdmin,
    permissions: {
      canManageUsers: isAdmin,
      canEdit: isAdmin,
      canView: true,
    },
  };
};

// Inicializa administrador demo y migra usuarios antiguos.
const loadDemoUsers = async () => {
  ensureCrypto();

  const users = readUsers();
  let changed = false;

  for (let index = 0; index < users.length; index += 1) {
    const currentUser = users[index];

    if (typeof currentUser.password === 'string') {
      const credentials = await createPasswordRecord(currentUser.password);

      const migratedUser = {
        ...currentUser,
        ...credentials,
      };

      delete migratedUser.password;

      users[index] = migratedUser;
      changed = true;
    }
  }

  const adminExists = users.some(
    (user) =>
      user.correo?.toLowerCase() === ADMIN_DEMO.correo.toLowerCase()
  );

  if (!adminExists) {
    const credentials = await createPasswordRecord(ADMIN_DEMO.password);

    const admin = {
      ...ADMIN_DEMO,
      ...credentials,
    };

    delete admin.password;

    users.unshift(admin);
    changed = true;
  }

  if (changed) saveUsers(users);

  return users;
};

export const registerUser = async (userData) => {
  const users = await loadDemoUsers();

  const nombre = userData.nombre?.trim();
  const correo = userData.correo?.trim().toLowerCase();
  const telefono = userData.telefono?.trim() || '';
  const password = userData.password || '';

  if (!nombre || !correo || !password) {
    throw new Error('Completa los campos obligatorios.');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    throw new Error('Escribe un correo electrónico válido.');
  }

  if (users.some((user) => user.correo?.toLowerCase() === correo)) {
    throw new Error('Este correo ya está registrado localmente.');
  }

  if (password.length < 8) {
    throw new Error('La contraseña debe tener al menos 8 caracteres.');
  }

  const credentials = await createPasswordRecord(password);

  const newUser = {
    id: generateId(),
    nombre,
    correo,
    telefono,
    rol: USER_ROLES.CLIENT,
    estado: 'activo',
    creadoEn: new Date().toISOString(),
    ...credentials,
  };

  users.push(newUser);
  saveUsers(users);

  return sanitizeUser(newUser);
};

export const authenticateDemoUser = async (correo, password) => {
  const users = await loadDemoUsers();

  const normalizedEmail = correo?.trim().toLowerCase();

  const user = users.find(
    (item) => item.correo?.toLowerCase() === normalizedEmail
  );

  if (!user) {
    throw new Error('No existe una cuenta local con ese correo.');
  }

  if (user.estado !== 'activo') {
    throw new Error('Esta cuenta se encuentra desactivada.');
  }

  const validPassword = await verifyPassword(password, user);

  if (!validPassword) {
    throw new Error('Correo electrónico o contraseña incorrectos.');
  }

  return sanitizeUser(user);
};

export const resetUserPassword = async (correo, newPassword) => {
  const users = await loadDemoUsers();
  const email = correo?.trim().toLowerCase();

  const index = users.findIndex(
    (user) => user.correo?.toLowerCase() === email
  );

  if (index === -1) {
    throw new Error(
      'No existe una cuenta local con ese correo.'
    );
  }

  if (!newPassword || newPassword.length < 8) {
    throw new Error('La contraseña debe tener al menos 8 caracteres.');
  }

  const credentials = await createPasswordRecord(newPassword);

  users[index] = {
    ...users[index],
    ...credentials,
  };

  saveUsers(users);

  return true;
};

// Obtiene las cuentas locales de demostración.
export const getUsers = async () => {
  const users = await loadDemoUsers();
  return users.map(sanitizeUser);
};

// Actualiza una cuenta local de demostración.
export const updateUser = async (userId, updatedData) => {
  const users = await loadDemoUsers();

  const userIndex = users.findIndex(
    (user) => user.id === userId
  );

  if (userIndex === -1) {
    throw new Error('Usuario de demostración no encontrado.');
  }

  const currentUser = users[userIndex];
  const changes = {};

  if (typeof updatedData.nombre === 'string') {
    changes.nombre = updatedData.nombre.trim();
  }

  if (typeof updatedData.telefono === 'string') {
    changes.telefono = updatedData.telefono.trim();
  }

  if (typeof updatedData.correo === 'string') {
    changes.correo = updatedData.correo.trim().toLowerCase();
  }

  if (Object.hasOwn(updatedData, 'rol')) {
    if (
      ![USER_ROLES.ADMIN, USER_ROLES.CLIENT].includes(updatedData.rol)
    ) {
      throw new Error('El rol seleccionado no es válido.');
    }

    changes.rol = updatedData.rol;
  }

  if (Object.hasOwn(updatedData, 'estado')) {
    if (!['activo', 'inactivo'].includes(updatedData.estado)) {
      throw new Error('El estado seleccionado no es válido.');
    }

    changes.estado = updatedData.estado;
  }

  const nextEmail = changes.correo || currentUser.correo;

  if (
    users.some(
      (item) =>
        item.id !== userId &&
        item.correo?.toLowerCase() === nextEmail
    )
  ) {
    throw new Error('El correo ya pertenece a otro usuario.');
  }

  users[userIndex] = {
    ...currentUser,
    ...changes,
  };

  saveUsers(users);

  return sanitizeUser(users[userIndex]);
};
