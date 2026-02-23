import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Productos } from './features/productos/productos';
import { Acerca } from './features/acerca/acerca';
import { Pagina404 } from './shared/pagina-404/pagina-404';
import { EmpresasComponent } from './features/empresas/empresas.component';
import { Login } from './features/login/login';

import { Inventario } from './features/inventario/inventario';
import { Carrito } from './features/carrito/carrito';
import { Factura } from './features/factura/factura';

import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'productos', component: Productos }, // SERVICIOS
  { path: 'nosotros', component: Acerca },

  { path: 'login', component: Login },

  { path: 'inventario', component: Inventario, canActivate: [authGuard] },
  { path: 'carrito', component: Carrito, canActivate: [authGuard] },
  { path: 'factura', component: Factura, canActivate: [authGuard] },

  { path: 'empresas', component: EmpresasComponent },

  { path: '**', component: Pagina404 }
];

