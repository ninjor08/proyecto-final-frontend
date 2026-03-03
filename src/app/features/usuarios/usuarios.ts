import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios implements OnInit {
  // Form
  nombre: string = '';
  email: string = '';
  password: string = '';

  // Lista
  usuarios: Usuario[] = [];

  // UI
  mensaje: string = '';
  editando: boolean = false;
  idEditando: number | null = null;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usuarioService.listar().subscribe({
      next: (data: Usuario[]) => {
        this.usuarios = data;
      },
      error: () => {
        this.mensaje = 'No se pudo cargar la lista de usuarios.';
      },
    });
  }

  limpiarFormulario(): void {
    this.nombre = '';
    this.email = '';
    this.password = '';
    this.editando = false;
    this.idEditando = null;
    this.mensaje = '';
  }

  guardar(): void {
    if (!this.nombre.trim() || !this.email.trim() || !this.password.trim()) {
      this.mensaje = 'Completa nombre, correo y contraseña.';
      return;
    }

    const nuevo: Usuario = {
      id: 0,
      nombre: this.nombre.trim(),
      email: this.email.trim(),
      password: this.password.trim(),
      rol: 'ROLE_USER',
    };

    if (this.editando && this.idEditando !== null) {
      const payload: Usuario = { ...nuevo, id: this.idEditando };

      this.usuarioService.actualizar(this.idEditando, payload).subscribe({
        next: () => {
          this.mensaje = 'Usuario actualizado correctamente.';
          this.limpiarFormulario();
          this.cargarUsuarios();
        },
        error: () => {
          this.mensaje = 'No se pudo actualizar el usuario.';
        },
      });

      return;
    }

    this.usuarioService.registrar(nuevo).subscribe({
      next: () => {
        this.mensaje = 'Usuario registrado correctamente.';
        this.limpiarFormulario();
        this.cargarUsuarios();
      },
      error: () => {
        this.mensaje = 'No se pudo registrar el usuario (revisa si el email ya existe).';
      },
    });
  }

  editar(u: Usuario): void {
    this.editando = true;
    this.idEditando = u.id ?? null;

    this.nombre = u.nombre ?? '';
    this.email = u.email ?? '';

    this.password = '';
    this.mensaje = 'Editando usuario: escribe una nueva contraseña y guarda.';
  }

  eliminar(u: Usuario): void {
    const ok: boolean = confirm(`¿Eliminar el usuario "${u.nombre}"?`);
    if (!ok) return;

    if (u.id == null) {
  this.mensaje = 'No se puede eliminar: el usuario no tiene ID.';
  return;
}

this.usuarioService.eliminar(u.id).subscribe({
  next: () => {
    this.mensaje = 'Usuario eliminado.';
    this.cargarUsuarios();
  },
  error: () => {
    this.mensaje = 'No se pudo eliminar el usuario.';
  },
});
}
}

