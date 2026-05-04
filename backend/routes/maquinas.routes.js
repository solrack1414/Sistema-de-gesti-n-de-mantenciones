const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Listar máquinas
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM maquinas ORDER BY id DESC';

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener máquinas' });
    }

    res.json(rows);
  });
});

// Crear máquina
router.post('/', (req, res) => {
  const { nombre, area } = req.body;

  if (!nombre || !area) {
    return res.status(400).json({ error: 'Nombre y área son obligatorios' });
  }

  const sql = `
    INSERT INTO maquinas (nombre, area, estado)
    VALUES (?, ?, 'Habilitada')
  `;

  db.run(sql, [nombre, area], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al registrar máquina' });
    }

    res.json({
      mensaje: 'Máquina registrada correctamente',
      id: this.lastID
    });
  });
});

// Cambiar estado
router.put('/:id/estado', (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  if (!estado) {
    return res.status(400).json({ error: 'Estado obligatorio' });
  }

  const sql = 'UPDATE maquinas SET estado = ? WHERE id = ?';

  db.run(sql, [estado, id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al actualizar estado' });
    }

    res.json({ mensaje: 'Estado actualizado correctamente' });
  });
});

module.exports = router;