const API_VALIDACION = 'http://localhost:3000/api/mantenciones';

async function cargarPendientes() {
  const res = await fetch(API_VALIDACION);
  const data = await res.json();

  const pendientes = data.filter(m => m.estado === 'pendiente');

  const tabla = document.getElementById('tablaValidacion');
  tabla.innerHTML = '';

  if (pendientes.length === 0) {
    tabla.innerHTML = `
      <tr>
        <td colspan="9">No hay mantenciones pendientes por validar</td>
      </tr>
    `;
    return;
  }

  pendientes.forEach(m => {
    tabla.innerHTML += `
      <tr>
        <td>${m.id}</td>
        <td>${m.maquina}</td>
        <td>${m.area}</td>
        <td>${m.tipo}</td>
        <td>${m.problema || '-'}</td>
        <td>${m.solucion || '-'}</td>
        <td>${m.fecha}</td>
        <td><span class="badge pendiente">${m.estado}</span></td>
        <td>
          <button onclick="abrirModal(${m.id}, 'aprobar')">Aprobar</button>
          <button class="btn-danger" onclick="abrirModal(${m.id}, 'rechazar')">Rechazar</button>
        </td>
      </tr>
    `;
  });
}

function abrirModal(id, accion) {
  document.getElementById('mantencionId').value = id;
  document.getElementById('accionValidacion').value = accion;

  document.getElementById('inocuidad').value = accion === 'rechazar' ? 'No cumple' : '';
  document.getElementById('observacionInocuidad').value = '';
  document.getElementById('motivoRechazo').value = '';
  document.getElementById('passwordValidacion').value = '';

  const titulo = accion === 'aprobar'
    ? 'Aprobar mantención'
    : 'Rechazar mantención';

  document.getElementById('modalTitulo').textContent = titulo;

  const grupoMotivo = document.getElementById('grupoMotivoRechazo');

  if (accion === 'rechazar') {
    grupoMotivo.classList.remove('oculto');
  } else {
    grupoMotivo.classList.add('oculto');
  }

  document.getElementById('modalValidacion').classList.remove('oculto');
}

function cerrarModal() {
  document.getElementById('modalValidacion').classList.add('oculto');
}

async function confirmarValidacion() {
  const usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo'));

  const id = document.getElementById('mantencionId').value;
  const accion = document.getElementById('accionValidacion').value;
  const inocuidad = document.getElementById('inocuidad').value;
  const observacion_inocuidad = document.getElementById('observacionInocuidad').value;
  const motivo = document.getElementById('motivoRechazo').value;
  const password = document.getElementById('passwordValidacion').value;

  if (!inocuidad) {
    mostrarAlerta('Debe seleccionar cumplimiento de inocuidad', 'error');
    return;
  }

  if (!password) {
    mostrarAlerta('Debe ingresar contraseña de validación', 'error');
    return;
  }

  if (accion === 'rechazar' && !motivo) {
    mostrarAlerta('Debe ingresar motivo de rechazo', 'error');
    return;
  }

  const url = accion === 'aprobar'
    ? `${API_VALIDACION}/${id}/aprobar`
    : `${API_VALIDACION}/${id}/rechazar`;

  const body = {
    inocuidad,
    observacion_inocuidad,
    usuario: usuarioActivo.usuario,
    password
  };

  if (accion === 'rechazar') {
    body.motivo = motivo;
  }

  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  const data = await res.json();

  if (!res.ok) {
    mostrarAlerta(data.error || 'Error al validar mantención', 'error');
    return;
  }

  mostrarAlerta(data.mensaje, 'success');
  cerrarModal();
  cargarPendientes();
}

cargarPendientes();