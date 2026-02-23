import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ItemCarrito } from '../../models/item-carrito';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-factura',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './factura.html',
  styleUrl: './factura.css',
})
export class Factura {
  items: ItemCarrito[] = [];

  constructor(private carritoService: CarritoService) {
    this.items = this.carritoService.getItems();
  }

  subtotal(): number { return this.carritoService.subtotal(); }
  iva(): number { return this.carritoService.iva(); }
  total(): number { return this.carritoService.total(); }
}

