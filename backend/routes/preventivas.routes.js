const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Listar preventivas
router.get('/', (req, res) => {
  const sql = `
    SELECT 
      preventivas.id,
      maquinas.nombre AS maquina,
      maquinas.area,
      preventivas.tarea,
      preventivas.descripcion,
      preventivas.frecuencia,
      preventivas.fecha_programada,
      preventivas.fecha_realizada,
      preventivas.estado,
      preventivas.observacion
    FROM preventivas
    INNER JOIN maquinas ON preventivas.maquina_id = maquinas.id
    ORDER BY preventivas.fecha_programada ASC
  `;

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener preventivas' });
    }

    res.json(rows);
  });
});

// Crear preventiva programada
router.post('/', (req, res) => {
  const { maquina_id, tarea, descripcion, frecuencia, fecha_programada } = req.body;

  if (!maquina_id || !tarea || !fecha_programada) {
    return res.status(400).json({ error: 'Máquina, tarea y fecha programada son obligatorias' });
  }

  const sql = `
    INSERT INTO preventivas 
    (maquina_id, tarea, descripcion, frecuencia, fecha_programada, estado)
    VALUES (?, ?, ?, ?, ?, 'pendiente')
  `;

  db.run(sql, [maquina_id, tarea, descripcion, frecuencia, fecha_programada], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al crear mantención preventiva' });
    }

    res.json({ mensaje: 'Mantención preventiva programada correctamente', id: this.lastID });
  });
});

// Marcar como realizada
router.put('/:id/realizar', (req, res) => {
  const { id } = req.params;
  const { observacion } = req.body;

  const sql = `
    UPDATE preventivas
    SET estado = 'realizada',
        fecha_realizada = datetime('now'),
        observacion = ?
    WHERE id = ?
  `;

  db.run(sql, [observacion || '', id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al marcar preventiva como realizada' });
    }

    res.json({ mensaje: 'Mantención preventiva realizada correctamente' });
  });
});

module.exports = router;