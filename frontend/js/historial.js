const API_HISTORIAL = 'http://localhost:3000/api/mantenciones';

async function cargarHistorial() {
  const res = await fetch(API_HISTORIAL);
  const data = await res.json();

  const tabla = document.getElementById('tablaHistorial');
  tabla.innerHTML = '';

  if (data.length === 0) {
    tabla.innerHTML = `
      <tr>
        <td colspan="11">No existen mantenciones registradas</td>
      </tr>
    `;
    return;
  }

  data.forEach(m => {
    const claseEstado = obtenerClaseEstado(m.estado);
    const claseInocuidad = obtenerClaseInocuidad(m.inocuidad);

    tabla.innerHTML += `
      <tr>
        <td>${m.id}</td>
        <td>${m.maquina}</td>
        <td>${m.area}</td>
        <td>${m.tipo}</td>
        <td>${m.problema || '-'}</td>
        <td>${m.solucion || '-'}</td>
        <td><span class="badge ${claseEstado}">${m.estado || 'Sin estado'}</span></td>
        <td><span class="badge ${claseInocuidad}">${m.inocuidad || 'Sin validar'}</span></td>
        <td>${m.observacion_inocuidad || '-'}</td>
        <td>${m.validado_por || 'Sin validar'}</td>
        <td>${m.fecha_validacion || 'Sin validar'}</td>
      </tr>
    `;
  });
}

function obtenerClaseEstado(estado) {
  if (estado === 'aprobada') return 'aprobada';
  if (estado === 'rechazada') return 'rechazada';
  if (estado === 'pendiente') return 'pendiente';
  return '';
}

function obtenerClaseInocuidad(inocuidad) {
  if (inocuidad === 'Cumple') return 'aprobada';
  if (inocuidad === 'No cumple') return 'rechazada';
  return 'pendiente';
}

cargarHistorial();