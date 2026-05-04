const express = require('express');
const router = express.Router();
const db = require('../config/database');

router.post('/', (req, res) => {
  const { maquina_id, problema, solucion, tipo } = req.body;

  const sql = `
    INSERT INTO mantenciones 
    (maquina_id, problema, solucion, tipo, fecha, estado)
    VALUES (?, ?, ?, ?, datetime('now'), 'pendiente')
  `;

  db.run(sql, [maquina_id, problema, solucion, tipo], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al guardar' });
    }

    res.json({ mensaje: 'Mantención registrada' });
  });
});

router.get('/', (req, res) => {
  const sql = `
    SELECT 
      mantenciones.id,
      maquinas.nombre AS maquina,
      maquinas.area,
      mantenciones.tipo,
      mantenciones.problema,
      mantenciones.solucion,
      mantenciones.fecha,
      mantenciones.estado,
      mantenciones.inocuidad,
      mantenciones.motivo_rechazo,
      mantenciones.observacion_inocuidad,
      mantenciones.validado_por,
      mantenciones.fecha_validacion
    FROM mantenciones
    INNER JOIN maquinas ON mantenciones.maquina_id = maquinas.id
    ORDER BY mantenciones.id DESC
  `;

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener mantenciones' });
    }

    res.json(rows);
  });
});

router.get('/buscar/filtros', (req, res) => {
  const { maquina, fecha, palabra } = req.query;

  let sql = `
    SELECT 
      mantenciones.id,
      maquinas.nombre AS maquina,
      maquinas.area,
      mantenciones.tipo,
      mantenciones.problema,
      mantenciones.solucion,
      mantenciones.fecha,
      mantenciones.estado
    FROM mantenciones
    INNER JOIN maquinas ON mantenciones.maquina_id = maquinas.id
    WHERE 1 = 1
  `;

  const params = [];

  if (maquina) {
    sql += ` AND maquinas.nombre LIKE ?`;
    params.push(`%${maquina}%`);
  }

  if (fecha) {
    sql += ` AND date(mantenciones.fecha) = date(?)`;
    params.push(fecha);
  }

  if (palabra) {
    sql += ` AND (
      mantenciones.problema LIKE ? 
      OR mantenciones.solucion LIKE ?
    )`;
    params.push(`%${palabra}%`, `%${palabra}%`);
  }

  sql += ` ORDER BY mantenciones.id DESC`;

  db.all(sql, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error al buscar mantenciones' });
    }

    res.json(rows);
  });
});

router.put('/:id/aprobar', (req, res) => {
  const { id } = req.params;
  const { inocuidad, observacion_inocuidad, usuario, password } = req.body;

  if (password !== '1234') {
    return res.status(401).json({ error: 'Contraseña incorrecta' });
  }

  if (!inocuidad) {
    return res.status(400).json({ error: 'Debe indicar cumplimiento de inocuidad' });
  }

  const sql = `
    UPDATE mantenciones
    SET estado = 'aprobada',
        motivo_rechazo = NULL,
        inocuidad = ?,
        observacion_inocuidad = ?,
        validado_por = ?,
        fecha_validacion = datetime('now')
    WHERE id = ?
  `;

  db.run(sql, [inocuidad, observacion_inocuidad || '', usuario, id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al aprobar mantención' });
    }

    res.json({ mensaje: 'Mantención aprobada con validación digital' });
  });
});

router.put('/:id/rechazar', (req, res) => {
  const { id } = req.params;
  const { motivo, inocuidad, observacion_inocuidad, usuario, password } = req.body;

  if (password !== '1234') {
    return res.status(401).json({ error: 'Contraseña incorrecta' });
  }

  if (!motivo) {
    return res.status(400).json({ error: 'Debe ingresar motivo de rechazo' });
  }

  const sql = `
    UPDATE mantenciones
    SET estado = 'rechazada',
        motivo_rechazo = ?,
        inocuidad = ?,
        observacion_inocuidad = ?,
        validado_por = ?,
        fecha_validacion = datetime('now')
    WHERE id = ?
  `;

  db.run(sql, [motivo, inocuidad || 'No cumple', observacion_inocuidad || '', usuario, id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error al rechazar mantención' });
    }

    res.json({ mensaje: 'Mantención rechazada con validación digital' });
  });
});

router.get('/reporte/diario', (req, res) => {
  const sql = `
    SELECT 
      mantenciones.id,
      maquinas.nombre AS maquina,
      maquinas.area,
      mantenciones.tipo,
      mantenciones.problema,
      mantenciones.solucion,
      mantenciones.fecha,
      mantenciones.estado
    FROM mantenciones
    INNER JOIN maquinas ON mantenciones.maquina_id = maquinas.id
    WHERE date(mantenciones.fecha) = date('now','localtime')
    ORDER BY mantenciones.id DESC
  `;

    // WHERE date(mantenciones.fecha) = date('now') //

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error al generar reporte diario' });
    }

    res.json(rows);
  });
});



module.exports = router;