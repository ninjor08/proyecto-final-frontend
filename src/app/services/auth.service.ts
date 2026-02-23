import { Injectable } from '@angular/core';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private usuarios: Usuario[] = [
    { id: 1, nombre: 'Admin', email: 'admin@ishedar.com', password: '1234', rol: 'admin' },
    { id: 2, nombre: 'Cliente', email: 'cliente@ishedar.com', password: '1234', rol: 'cliente' },
  ];

  login(email: string, password: string): boolean {
    const usuarioEncontrado: Usuario | undefined = this.usuarios.find(
      (u: Usuario) => u.email === email && u.password === password
    );

    if (usuarioEncontrado) {
      localStorage.setItem('sesion', 'true');
      localStorage.setItem('rol', usuarioEncontrado.rol);
      localStorage.setItem('usuario', JSON.stringify(usuarioEncontrado));
      return true;
    }

    return false;
  }

  logout(): void {
    localStorage.removeItem('sesion');
    localStorage.removeItem('rol');
    localStorage.removeItem('usuario');
  }

  estaLogueado(): boolean {
    return localStorage.getItem('sesion') === 'true';
  }

  obtenerRol(): 'admin' | 'cliente' | null {
    const rolGuardado: string | null = localStorage.getItem('rol');
    if (rolGuardado === 'admin' || rolGuardado === 'cliente') return rolGuardado;
    return null;
  }

  obtenerUsuario(): Usuario | null {
    const data: string | null = localStorage.getItem('usuario');
    if (!data) return null;
    return JSON.parse(data) as Usuario;
  }
}

