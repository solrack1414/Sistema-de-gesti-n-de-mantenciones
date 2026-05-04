const API_MAQUINAS = 'http://localhost:3000/api/maquinas';
const API_PREVENTIVAS = 'http://localhost:3000/api/preventivas';

async function cargarMaquinas() {
  const res = await fetch(API_MAQUINAS);
  const maquinas = await res.json();

  const select = document.getElementById('maquina');
  select.innerHTML = '<option value="">Seleccione máquina</option>';

  maquinas.forEach(m => {
    if (m.estado === 'Habilitada') {
      select.innerHTML += `<option value="${m.id}">${m.nombre} - ${m.area}</option>`;
    }
  });
}

async function cargarPreventivas() {
  const res = await fetch(API_PREVENTIVAS);
  const data = await res.json();

  const tabla = document.getElementById('tablaPreventivas');
  tabla.innerHTML = '';

  if (data.length === 0) {
    tabla.innerHTML = `<tr><td colspan="8">No hay mantenciones preventivas programadas</td></tr>`;
    return;
  }

  data.forEach(p => {
    tabla.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.maquina}</td>
        <td>${p.area}</td>
        <td>${p.tarea}</td>
        <td>${p.frecuencia || '-'}</td>
        <td>${p.fecha_programada}</td>
        <td><span class="badge ${p.estado}">${p.estado}</span></td>
        <td>
          ${p.estado === 'pendiente'
            ? `<button onclick="realizarPreventiva(${p.id})">Marcar realizada</button>`
            : 'Realizada'}
        </td>
      </tr>
    `;
  });
}

async function crearPreventiva() {
  const maquina_id = document.getElementById('maquina').value;
  const tarea = document.getElementById('tarea').value;
  const descripcion = document.getElementById('descripcion').value;
  const frecuencia = document.getElementById('frecuencia').value;
  const fecha_programada = document.getElementById('fecha_programada').value;

  if (!maquina_id || !tarea || !fecha_programada) {
    mostrarAlerta('Máquina, tarea y fecha programada son obligatorias', 'error');
    return;
  }

  await fetch(API_PREVENTIVAS, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ maquina_id, tarea, descripcion, frecuencia, fecha_programada })
  });

  mostrarAlerta('Mantención preventiva programada', 'success');

  document.getElementById('tarea').value = '';
  document.getElementById('descripcion').value = '';
  document.getElementById('fecha_programada').value = '';

  cargarPreventivas();
}

async function realizarPreventiva(id) {
  const observacion = prompt('Ingrese observación de la mantención realizada');

  await fetch(`${API_PREVENTIVAS}/${id}/realizar`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ observacion })
  });

  mostrarAlerta('Mantención preventiva marcada como realizada', 'success');
  cargarPreventivas();
}

cargarMaquinas();
cargarPreventivas();