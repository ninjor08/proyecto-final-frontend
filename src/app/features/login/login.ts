import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email: string = '';
  password: string = '';
  mensaje: string = '';

  constructor(private authService: AuthService, private router: Router) {}

ingresar(): void {
  this.mensaje = '';

  this.authService.login(this.email, this.password).subscribe({
    next: () => {
      this.router.navigateByUrl('/inventario');
    },
    error: () => {
      this.mensaje = 'Credenciales incorrectas.';
    },
  });
}
}

