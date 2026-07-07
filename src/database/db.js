import * as SQLite from 'expo-sqlite';

const dbName = 'joyeria.db';

export const initDatabase = async () => {
  const db = await SQLite.openDatabaseAsync(dbName);

  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS usuarios (
      id_usuario INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      rol TEXT NOT NULL, -- 'admin', 'cliente', 'invitado'
      estado TEXT DEFAULT 'activo', -- 'activo', 'baneo_temporal', 'baneo_permanente'
      fecha_desbaneo TEXT
    );

    CREATE TABLE IF NOT EXISTS catalogo (
      id_producto INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      descripcion TEXT NOT NULL,
      categoria TEXT NOT NULL,
      material TEXT NOT NULL,
      precio_base REAL NOT NULL,
      cantidad_disponible INTEGER NOT NULL,
      imagen TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS favoritos (
      id_favorito INTEGER PRIMARY KEY AUTOINCREMENT,
      id_usuario INTEGER NOT NULL,
      id_producto INTEGER NOT NULL,
      FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
      FOREIGN KEY (id_producto) REFERENCES catalogo(id_producto) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS gestion_de_ventas (
      id_pedido INTEGER PRIMARY KEY AUTOINCREMENT,
      id_usuario INTEGER NOT NULL,
      fecha_pedido TEXT NOT NULL,
      estado TEXT NOT NULL,
      tipo_pedido TEXT NOT NULL,
      total REAL NOT NULL,
      FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS detalles_pedido (
      id_detalle INTEGER PRIMARY KEY AUTOINCREMENT,
      id_pedido INTEGER NOT NULL,
      id_producto INTEGER NOT NULL,
      cantidad INTEGER NOT NULL,
      precio_unitario REAL NOT NULL,
      FOREIGN KEY (id_pedido) REFERENCES gestion_de_ventas(id_pedido) ON DELETE CASCADE,
      FOREIGN KEY (id_producto) REFERENCES catalogo(id_producto)
    );

    CREATE TABLE IF NOT EXISTS la_clave_de_tu_app (
      id_personalizado INTEGER PRIMARY KEY AUTOINCREMENT,
      id_pedido INTEGER NOT NULL,
      tipo_joya TEXT NOT NULL,
      metal_elegido TEXT NOT NULL,
      piedra_preciosa TEXT NOT NULL,
      texto_grabado TEXT NOT NULL,
      medida INTEGER NOT NULL,
      bocet_del_cliente TEXT NOT NULL,
      FOREIGN KEY (id_pedido) REFERENCES gestion_de_ventas(id_pedido) ON DELETE CASCADE
    );
  `);

  // Initial data
  const admin = await db.getFirstAsync('SELECT * FROM usuarios WHERE email = ?', ['admin@joyeria.com']);
  if (!admin) {
    await db.runAsync('INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
      ['Administrador', 'admin@joyeria.com', 'admin123', 'admin']);
    await db.runAsync('INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
      ['Usuario Prueba', 'user@joyeria.com', 'user123', 'cliente']);

    await db.runAsync('INSERT INTO catalogo (nombre, descripcion, categoria, material, precio_base, cantidad_disponible, imagen) VALUES (?, ?, ?, ?, ?, ?, ?)',
      ['Anillo de Oro', 'Anillo de oro 18k con diamante', 'Anillos', 'Oro', 500.0, 10, 'https://via.placeholder.com/150']);

    // Simular una compra para el usuario de prueba
    await db.runAsync('INSERT INTO gestion_de_ventas (id_usuario, fecha_pedido, estado, tipo_pedido, total) VALUES (?, ?, ?, ?, ?)',
      [2, '2026-05-04', 'completado', 'entrega', 500.0]);
    await db.runAsync('INSERT INTO detalles_pedido (id_pedido, id_producto, cantidad, precio_unitario) VALUES (?, ?, ?, ?)',
      [1, 1, 1, 500.0]);
  }

  return db;
};

export const getDb = async () => {
  return await SQLite.openDatabaseAsync(dbName);
};
