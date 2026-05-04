const API_REPORTE = 'http://localhost:3000/api/mantenciones/reporte/diario';

async function cargarReporte() {
  const res = await fetch(API_REPORTE);
  const data = await res.json();

  const tabla = document.getElementById('tablaReporte');
  const reporteTexto = document.getElementById('reporteTexto');

  tabla.innerHTML = '';

  if (data.length === 0) {
    reporteTexto.value = 'No se registran mantenciones para el día de hoy.';
    tabla.innerHTML = `
      <tr>
        <td colspan="8">No hay mantenciones registradas hoy</td>
      </tr>
    `;
    return;
  }

  let texto = `Reporte diario de mantenciones\n`;
  texto += `Fecha: ${new Date().toLocaleDateString()}\n\n`;
  texto += `Estimados,\n\n`;
  texto += `Se informa el detalle de mantenciones realizadas durante la jornada:\n\n`;

  data.forEach(m => {
    texto += `- Máquina: ${m.maquina}\n`;
    texto += `  Área: ${m.area}\n`;
    texto += `  Tipo: ${m.tipo}\n`;
    texto += `  Problema: ${m.problema || '-'}\n`;
    texto += `  Solución: ${m.solucion || '-'}\n`;
    texto += `  Estado: ${m.estado}\n\n`;

    tabla.innerHTML += `
      <tr>
        <td>${m.id}</td>
        <td>${m.maquina}</td>
        <td>${m.area}</td>
        <td>${m.tipo}</td>
        <td>${m.problema || '-'}</td>
        <td>${m.solucion || '-'}</td>
        <td>${m.estado}</td>
        <td>${m.fecha}</td>
      </tr>
    `;
  });

  texto += `Saludos,\nÁrea de Mantención`;

  reporteTexto.value = texto;
}

function copiarReporte() {
  const reporteTexto = document.getElementById('reporteTexto');

  reporteTexto.select();
  document.execCommand('copy');
  mostrarAlerta('Reporte copiado al portapapeles', 'success');
}

cargarReporte();