const API_LOGIN = 'http://localhost:3000/api/usuarios/login';

async function login() {
  const usuario = document.getElementById('usuario').value;
  const password = document.getElementById('password').value;
  const mensaje = document.getElementById('mensaje');

  const res = await fetch(API_LOGIN, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ usuario, password })
  });

  const data = await res.json();

  if (!res.ok) {
    mensaje.textContent = data.error;
    return;
  }

  localStorage.setItem('usuarioActivo', JSON.stringify(data));
  window.location.href = 'pages/dashboard.html';
}

function cerrarSesion() {
  localStorage.removeItem('usuarioActivo');
  window.location.href = '../index.html';
}

function validarSesion() {
  const usuario = localStorage.getItem('usuarioActivo');

  if (!usuario) {
    window.location.href = '../index.html';
  }
}

function validarRol(rolesPermitidos) {
  const usuario = JSON.parse(localStorage.getItem('usuarioActivo'));

  if (!usuario) {
    window.location.href = '../index.html';
    return;
  }

  if (!rolesPermitidos.includes(usuario.rol)) {
    alert('No tienes permisos para acceder a esta página');
    window.location.href = 'dashboard.html';
  }
}