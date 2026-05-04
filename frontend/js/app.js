async function cargarMaquinas() {
  const res = await fetch('http://localhost:3000/api/maquinas');
  const data = await res.json();

  const lista = document.getElementById('lista');
  lista.innerHTML = `<li>${data.mensaje}</li>`;
}
