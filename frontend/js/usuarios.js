const API_USUARIOS = 'http://localhost:3000/api/usuarios';

async function cargarUsuarios() {
  const res = await fetch(API_USUARIOS);
  const data = await res.json();

  const tabla = document.getElementById('tablaUsuarios');
  tabla.innerHTML = '';

  if (data.length === 0) {
    tabla.innerHTML = `
      <tr>
        <td colspan="6">No hay usuarios registrados</td>
      </tr>
    `;
    return;
  }

  data.forEach(u => {
    const nuevoEstado = u.estado === 'Activo' ? 'Inactivo' : 'Activo';

    tabla.innerHTML += `
      <tr>
        <td>${u.id}</td>
        <td>${u.nombre}</td>
        <td>${u.usuario}</td>
        <td>${u.rol}</td>
        <td><span class="badge ${u.estado === 'Activo' ? 'aprobada' : 'rechazada'}">${u.estado}</span></td>
        <td>
          <button onclick="cambiarEstado(${u.id}, '${nuevoEstado}')">
            ${u.estado === 'Activo' ? 'Desactivar' : 'Activar'}
          </button>
          <button class="btn-danger" onclick="eliminarUsuario(${u.id})">
            Eliminar
          </button>
        </td>
      </tr>
    `;
  });
}

async function crearUsuario() {
  const nombre = document.getElementById('nombre').value;
  const usuario = document.getElementById('usuario').value;
  const password = document.getElementById('password').value;
  const rol = document.getElementById('rol').value;

  if (!nombre || !usuario || !password || !rol) {
    mostrarAlerta('Debe completar todos los campos', 'error');
    return;
  }

  const res = await fetch(API_USUARIOS, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ nombre, usuario, password, rol })
  });

  const data = await res.json();

  if (!res.ok) {
    mostrarAlerta(data.error, 'error');
    return;
  }

  mostrarAlerta(data.mensaje, 'success');

  document.getElementById('nombre').value = '';
  document.getElementById('usuario').value = '';
  document.getElementById('password').value = '';
  document.getElementById('rol').value = '';

  cargarUsuarios();
}

async function cambiarEstado(id, estado) {
  const res = await fetch(`${API_USUARIOS}/${id}/estado`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ estado })
  });

  const data = await res.json();

  if (!res.ok) {
    mostrarAlerta(data.error, 'error');
    return;
  }

  mostrarAlerta(data.mensaje, 'success');
  cargarUsuarios();
}

async function eliminarUsuario(id) {
  const confirmar = confirm('¿Seguro que desea eliminar este usuario?');

  if (!confirmar) return;

  const res = await fetch(`${API_USUARIOS}/${id}`, {
    method: 'DELETE'
  });

  const data = await res.json();

  if (!res.ok) {
    mostrarAlerta(data.error, 'error');
    return;
  }

  mostrarAlerta(data.mensaje, 'success');
  cargarUsuarios();
}

cargarUsuarios();