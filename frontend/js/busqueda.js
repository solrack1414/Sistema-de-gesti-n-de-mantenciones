const API_BUSQUEDA = 'http://localhost:3000/api/mantenciones/buscar/filtros';

async function buscar() {
  const maquina = document.getElementById('maquina').value;
  const fecha = document.getElementById('fecha').value;
  const palabra = document.getElementById('palabra').value;

  const params = new URLSearchParams();

  if (maquina) params.append('maquina', maquina);
  if (fecha) params.append('fecha', fecha);
  if (palabra) params.append('palabra', palabra);

  const res = await fetch(`${API_BUSQUEDA}?${params.toString()}`);
  const data = await res.json();

  mostrarResultados(data);
}

function mostrarResultados(data) {
  const tabla = document.getElementById('tablaResultados');
  tabla.innerHTML = '';

  if (data.length === 0) {
    tabla.innerHTML = `
      <tr>
        <td colspan="8">No se encontraron resultados</td>
      </tr>
    `;
    return;
  }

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

function limpiar() {
  document.getElementById('maquina').value = '';
  document.getElementById('fecha').value = '';
  document.getElementById('palabra').value = '';
  document.getElementById('tablaResultados').innerHTML = '';
}