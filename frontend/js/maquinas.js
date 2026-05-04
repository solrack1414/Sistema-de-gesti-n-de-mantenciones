const API = 'http://localhost:3000/api/maquinas';

// LISTAR
async function cargarMaquinas() {
  const res = await fetch(API);
  const data = await res.json();

  const lista = document.getElementById('lista');
  lista.innerHTML = '';

  data.forEach(m => {
    lista.innerHTML += `
        <li>
        ${m.nombre} - ${m.area} - ${m.estado}
        <button onclick="cambiarEstado(${m.id}, '${m.estado}')">
            ${m.estado === 'Habilitada' ? 'Deshabilitar' : 'Habilitar'}
        </button>
        </li>
    `;
    });
}

// CREAR
async function crearMaquina() {
  const nombre = document.getElementById('nombre').value;
  const area = document.getElementById('area').value;

  if (!nombre || !area) {
    mostrarAlerta('Debe completar todos los campos', 'error');
    return;
  }

  await fetch(API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ nombre, area })
  });

  document.getElementById('nombre').value = '';
  document.getElementById('area').value = '';

  cargarMaquinas();
}

async function cambiarEstado(id, estadoActual) {
  const nuevoEstado = estadoActual === 'Habilitada'
    ? 'Deshabilitada'
    : 'Habilitada';

  await fetch(`${API}/${id}/estado`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ estado: nuevoEstado })
  });

  cargarMaquinas();
}

// Cargar al iniciar
cargarMaquinas();