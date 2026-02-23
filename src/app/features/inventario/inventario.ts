import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Producto } from '../../models/producto';
import { INVENTARIO } from './inventario.data';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inventario.html',
  styleUrl: './inventario.css',
})
export class Inventario {
  productos: Producto[] = INVENTARIO;

  constructor(private carritoService: CarritoService) {}

  agregar(producto: Producto): void {
    if (producto.stock <= 0) return;
    this.carritoService.agregarProducto(producto, 1);
  }
}

