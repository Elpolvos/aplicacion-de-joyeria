import { getDb } from './db';

export const login = async (email, password) => {
  const db = await getDb();
  try {
    const user = await db.getFirstAsync(
      'SELECT * FROM usuarios WHERE email = ? AND password = ?',
      [email, password]
    );

    if (user && user.estado !== 'activo') {
        if (user.estado === 'baneo_permanente') {
            throw new Error('Tu cuenta ha sido baneada permanentemente.');
        }
        if (user.estado === 'baneo_temporal') {
            const now = new Date();
            const fechaDesbaneo = new Date(user.fecha_desbaneo);
            if (now < fechaDesbaneo) {
                throw new Error(`Tu cuenta está suspendida hasta ${user.fecha_desbaneo}`);
            } else {
                // Reactivar cuenta automáticamente
                await db.runAsync('UPDATE usuarios SET estado = "activo", fecha_desbaneo = NULL WHERE id_usuario = ?', [user.id_usuario]);
            }
        }
    }

    return user;
  } catch (error) {
    console.error("Login error", error);
    throw error;
  }
};

// --- Gestión de Productos ---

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

// --- Favoritos ---

export const toggleFavorito = async (id_usuario, id_producto) => {
    const db = await getDb();
    const fav = await db.getFirstAsync('SELECT * FROM favoritos WHERE id_usuario = ? AND id_producto = ?', [id_usuario, id_producto]);
    if (fav) {
        await db.runAsync('DELETE FROM favoritos WHERE id_usuario = ? AND id_producto = ?', [id_usuario, id_producto]);
        return false;
    } else {
        await db.runAsync('INSERT INTO favoritos (id_usuario, id_producto) VALUES (?, ?)', [id_usuario, id_producto]);
        return true;
    }
};

export const esFavorito = async (id_usuario, id_producto) => {
    const db = await getDb();
    const fav = await db.getFirstAsync('SELECT * FROM favoritos WHERE id_usuario = ? AND id_producto = ?', [id_usuario, id_producto]);
    return !!fav;
};

// --- Gestión de Usuarios (Admin) ---

export const getUsuariosConCompras = async () => {
    const db = await getDb();
    // Obtener usuarios con su resumen de compras
    return await db.getAllAsync(`
        SELECT u.id_usuario, u.nombre, u.email, u.estado, u.rol,
               COUNT(DISTINCT gv.id_pedido) as total_pedidos,
               SUM(dp.cantidad) as total_productos_comprados
        FROM usuarios u
        LEFT JOIN gestion_de_ventas gv ON u.id_usuario = gv.id_usuario
        LEFT JOIN detalles_pedido dp ON gv.id_pedido = dp.id_pedido
        WHERE u.rol != 'admin'
        GROUP BY u.id_usuario
    `);
};

export const banearUsuario = async (id_usuario, tipo, dias = 0) => {
    const db = await getDb();
    if (tipo === 'permanente') {
        await db.runAsync('UPDATE usuarios SET estado = "baneo_permanente" WHERE id_usuario = ?', [id_usuario]);
    } else if (tipo === 'temporal') {
        const fecha = new Date();
        fecha.setDate(fecha.getDate() + dias);
        const fechaStr = fecha.toISOString().split('T')[0];
        await db.runAsync('UPDATE usuarios SET estado = "baneo_temporal", fecha_desbaneo = ? WHERE id_usuario = ?', [fechaStr, id_usuario]);
    } else {
        await db.runAsync('UPDATE usuarios SET estado = "activo", fecha_desbaneo = NULL WHERE id_usuario = ?', [id_usuario]);
    }
};

export const eliminarUsuario = async (id_usuario) => {
    const db = await getDb();
    await db.runAsync('DELETE FROM usuarios WHERE id_usuario = ?', [id_usuario]);
};
