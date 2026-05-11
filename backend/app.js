const express = require('express');
const cors = require('cors');
const path = require('path');
const maquinasRoutes = require('./routes/maquinas.routes');
const mantencionesRoutes = require('./routes/mantenciones.routes');
const preventivasRoutes = require('./routes/preventivas.routes');
const usuariosRoutes = require('./routes/usuarios.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
  res.send('API Sistema de Mantenciones funcionando');
});

app.use('/api/maquinas', maquinasRoutes);
app.use('/api/mantenciones', mantencionesRoutes);
app.use('/api/preventivas', preventivasRoutes);
app.use('/api/usuarios', usuariosRoutes);

module.exports = app;