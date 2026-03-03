import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Producto } from '../../models/producto';
import { CarritoService } from '../../services/carrito.service';
import { InventarioService } from '../../services/inventario.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inventario.html',
  styleUrl: './inventario.css',
})
export class Inventario implements OnInit {
  productos: Producto[] = [];
  cargando: boolean = false;
  mensaje: string = '';

  constructor(
    private carritoService: CarritoService,
    private inventarioService: InventarioService
  ) {}

  ngOnInit(): void {
    this.cargarInventario();
  }

  cargarInventario(): void {
    this.cargando = true;
    this.mensaje = '';

    this.inventarioService.listar().subscribe({
      next: (data: Producto[]) => {
        this.productos = data;
        this.cargando = false;
      },
      error: () => {
        this.mensaje = 'No se pudo cargar el inventario (revisa token / backend).';
        this.cargando = false;
      },
    });
  }

  agregar(producto: Producto): void {
    if (producto.stock <= 0) return;
    this.carritoService.agregarProducto(producto, 1);
  }
}

