function mostrarAlerta(mensaje, tipo = 'success') {
  const alertaAnterior = document.querySelector('.toast');

  if (alertaAnterior) {
    alertaAnterior.remove();
  }

  const alerta = document.createElement('div');
  alerta.className = `toast ${tipo}`;
  alerta.textContent = mensaje;

  document.body.appendChild(alerta);

  setTimeout(() => {
    alerta.remove();
  }, 3000);
}