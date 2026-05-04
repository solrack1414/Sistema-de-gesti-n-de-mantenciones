const API_HISTORIAL = 'http://localhost:3000/api/mantenciones';

async function cargarHistorial() {
  const res = await fetch(API_HISTORIAL);
  const data = await res.json();

  const tabla = document.getElementById('tablaHistorial');
  tabla.innerHTML = '';

  data.forEach(m => {
    tabla.innerHTML += `
      <tr>
        <td>${m.id}</td>
        <td>${m.maquina}</td>
        <td>${m.area}</td>
        <td>${m.tipo}</td>
        <td>${m.problema || '-'}</td>
        <td>${m.solucion || '-'}</td>
        <td>${m.fecha}</td>
        <td>${m.estado}</td>
      </tr>
    `;
  });
}

cargarHistorial();