const usuarios = [
  { usuario: 'admin', password: '1234', rol: 'Administrador' },
  { usuario: 'tecnico', password: '1234', rol: 'Técnico' },
  { usuario: 'supervisor', password: '1234', rol: 'Supervisor' },
  { usuario: 'calidad', password: '1234', rol: 'Calidad' }
];

function login() {
  const usuario = document.getElementById('usuario').value;
  const password = document.getElementById('password').value;
  const mensaje = document.getElementById('mensaje');

  const encontrado = usuarios.find(
    u => u.usuario === usuario && u.password === password
  );

  if (!encontrado) {
    mensaje.textContent = 'Usuario o contraseña incorrectos';
    return;
  }

  localStorage.setItem('usuarioActivo', JSON.stringify(encontrado));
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