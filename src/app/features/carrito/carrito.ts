import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ItemCarrito } from '../../models/item-carrito';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  items: ItemCarrito[] = [];

  constructor(private carritoService: CarritoService) {
    this.items = this.carritoService.getItems();
  }

  quitar(productoId: number): void {
    this.carritoService.quitarProducto(productoId);
    this.items = this.carritoService.getItems();
  }

  limpiar(): void {
    this.carritoService.limpiar();
    this.items = this.carritoService.getItems();
  }

  subtotal(): number { return this.carritoService.subtotal(); }
  iva(): number { return this.carritoService.iva(); }
  total(): number { return this.carritoService.total(); }
}

