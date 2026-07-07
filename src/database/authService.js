import { getDb } from './db';

export const login = async (email, password) => {
  const db = await getDb();
  try {
    const user = await db.getFirstAsync(
      'SELECT * FROM usuarios WHERE email = ? AND password = ?',
      [email, password]
    );
    return user;
  } catch (error) {
    console.error("Login error", error);
    return null;
  }
};

export const register = async (nombre, email, password, rol = 'cliente') => {
  const db = await getDb();
  try {
    const result = await db.runAsync(
      'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
      [nombre, email, password, rol]
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.error("Register error", error);
    throw error;
  }
};

export const getProductos = async () => {
  const db = await getDb();
  return await db.getAllAsync('SELECT * FROM catalogo');
};

export const addProducto = async (producto) => {
  const db = await getDb();
  const { nombre, descripcion, categoria, material, precio_base, cantidad_disponible, imagen } = producto;
  return await db.runAsync(
    'INSERT INTO catalogo (nombre, descripcion, categoria, material, precio_base, cantidad_disponible, imagen) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [nombre, descripcion, categoria, material, precio_base, cantidad_disponible, imagen]
  );
};

export const updateProducto = async (id, producto) => {
  const db = await getDb();
  const { nombre, descripcion, categoria, material, precio_base, cantidad_disponible, imagen } = producto;
  return await db.runAsync(
    'UPDATE catalogo SET nombre=?, descripcion=?, categoria=?, material=?, precio_base=?, cantidad_disponible=?, imagen=? WHERE id_producto=?',
    [nombre, descripcion, categoria, material, precio_base, cantidad_disponible, imagen, id]
  );
};

export const deleteProducto = async (id) => {
  const db = await getDb();
  return await db.runAsync('DELETE FROM catalogo WHERE id_producto = ?', [id]);
};
