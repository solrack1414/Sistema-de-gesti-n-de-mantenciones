CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    usuario TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    rol TEXT NOT NULL,
    estado TEXT DEFAULT 'Activo'
);

CREATE TABLE IF NOT EXISTS maquinas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
   
    area TEXT NOT NULL,
    estado TEXT NOT NULL DEFAULT 'Habilitada'
);

CREATE TABLE IF NOT EXISTS mantenciones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    maquina_id INTEGER,
    tipo TEXT,
    problema TEXT,
    solucion TEXT,
    fecha TEXT,
    estado TEXT,
    motivo_rechazo TEXT,
    inocuidad TEXT,
    observacion_inocuidad TEXT,
    validado_por TEXT,
    fecha_validacion TEXT,
    FOREIGN KEY (maquina_id) REFERENCES maquinas(id)
);

CREATE TABLE IF NOT EXISTS preventivas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    maquina_id INTEGER NOT NULL,
    tarea TEXT NOT NULL,
    descripcion TEXT,
    frecuencia TEXT,
    fecha_programada TEXT,
    fecha_realizada TEXT,
    estado TEXT DEFAULT 'pendiente',
    observacion TEXT,
    FOREIGN KEY (maquina_id) REFERENCES maquinas(id)
);