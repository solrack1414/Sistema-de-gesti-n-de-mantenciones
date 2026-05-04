const API_MAQ = 'http://localhost:3000/api/maquinas';
const API_MAN = 'http://localhost:3000/api/mantenciones';

// cargar máquinas
async function cargarMaquinas() {
  const res = await fetch(API_MAQ);
  const data = await res.json();

  const select = document.getElementById('maquina');

  data.forEach(m => {
    if (m.estado === 'Habilitada') {
      select.innerHTML += `
        <option value="${m.id}">
          ${m.nombre}
        </option>
      `;
    }
  });
}

// guardar mantención
async function guardar() {
  const maquina_id = document.getElementById('maquina').value;
  const problema = document.getElementById('problema').value;
  const solucion = document.getElementById('solucion').value;

  await fetch(API_MAN, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      maquina_id,
      problema,
      solucion,
      tipo: 'correctiva'
    })
  });

  mostrarAlerta('Mantención guardada correctamente', 'success');;
}

cargarMaquinas();