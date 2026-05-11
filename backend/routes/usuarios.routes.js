const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Listar usuarios
router.get('/', (req, res) => {
  db.all('SELECT id, nombre, usuario, rol, estado FROM usuarios ORDER BY id DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener usuarios' });
    }

    res.json(rows);
  });
});

// Crear usuario
router.post('/', (req, res) => {
  const { nombre, usuario, password, rol } = req.body;

  if (!nombre || !usuario || !password || !rol) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  const sql = `
    INSERT INTO usuarios (nombre, usuario, password, rol, estado)
    VALUES (?, ?, ?, ?, 'Activo')
  `;

  db.run(sql, [nombre, usuario, password, rol], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Usuario ya existe o error al crear' });
    }

    res.json({ mensaje: 'Usuario creado correctamente', id: this.lastID });
  });
});

// Cambiar estado activo/inactivo
router.put('/:id/estado', (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  db.run('UPDATE usuarios SET estado = ? WHERE id = ?', [estado, id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al actualizar usuario' });
    }

    res.json({ mensaje: 'Estado actualizado correctamente' });
  });
});

// Eliminar usuario
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM usuarios WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al eliminar usuario' });
    }

    res.json({ mensaje: 'Usuario eliminado correctamente' });
  });
});

router.post('/login', (req, res) => {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({ error: 'Usuario y contraseña obligatorios' });
  }

  const sql = `
    SELECT id, nombre, usuario, rol, estado
    FROM usuarios
    WHERE usuario = ? AND password = ? AND estado = 'Activo'
  `;

  db.get(sql, [usuario, password], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Error al iniciar sesión' });
    }

    if (!row) {
      return res.status(401).json({ error: 'Credenciales incorrectas o usuario inactivo' });
    }

    res.json(row);
  });
});

router.get('/seed/inicial', (req, res) => {
  const usuarios = [
    ['Administrador Sistema', 'admin', '1234', 'Administrador'],
    ['Carlos Varela', 'tecnico1', '1234', 'Técnico'],
    ['María González', 'tecnico2', '1234', 'Técnico'],
    ['Juan Pérez', 'tecnico3', '1234', 'Técnico'],
    ['Luis Ramírez', 'supervisor1', '1234', 'Supervisor'],
    ['Ana Martínez', 'supervisor2', '1234', 'Supervisor'],
    ['Pedro López', 'calidad1', '1234', 'Calidad'],
    ['Ana García', 'calidad2', '1234', 'Calidad']
  ];

  const sql = `
    INSERT OR IGNORE INTO usuarios (nombre, usuario, password, rol, estado)
    VALUES (?, ?, ?, ?, 'Activo')
  `;

  usuarios.forEach(u => {
    db.run(sql, u);
  });

  res.json({ mensaje: 'Usuarios iniciales creados' });
});

module.exports = router;