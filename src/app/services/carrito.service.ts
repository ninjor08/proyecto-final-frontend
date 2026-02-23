import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';
import { ItemCarrito } from '../models/item-carrito';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private items: ItemCarrito[] = [];

  constructor() {
    this.cargarDesdeStorage();
  }

  getItems(): ItemCarrito[] {
    return this.items;
  }

  agregarProducto(producto: Producto, cantidad: number): void {
    const cant: number = cantidad <= 0 ? 1 : cantidad;

    const existente: ItemCarrito | undefined =
      this.items.find(i => i.producto.id === producto.id);

    if (existente) {
      existente.cantidad = existente.cantidad + cant;
      existente.subtotal = Number(
        (existente.cantidad * existente.producto.precio).toFixed(2)
      );
    } else {
      const nuevo: ItemCarrito = {
        producto: producto,
        cantidad: cant,
        subtotal: Number((cant * producto.precio).toFixed(2))
      };
      this.items.push(nuevo);
    }

    this.guardarEnStorage();
  }

  quitarProducto(productoId: number): void {
    this.items = this.items.filter(i => i.producto.id !== productoId);
    this.guardarEnStorage();
  }

  limpiar(): void {
    this.items = [];
    this.guardarEnStorage();
  }

  subtotal(): number {
    const suma: number = this.items.reduce(
      (acc: number, item: ItemCarrito) => acc + item.subtotal,
      0
    );

    return Number(suma.toFixed(2));
  }

  iva(): number {
    return Number((this.subtotal() * 0.15).toFixed(2));
  }

  total(): number {
    return Number((this.subtotal() + this.iva()).toFixed(2));
  }

  private guardarEnStorage(): void {
    localStorage.setItem('carrito', JSON.stringify(this.items));
  }

  private cargarDesdeStorage(): void {
    const raw: string | null = localStorage.getItem('carrito');

    if (!raw) {
      this.items = [];
      return;
    }

    const parsed: unknown = JSON.parse(raw);

    if (Array.isArray(parsed)) {
      this.items = parsed as ItemCarrito[];
    } else {
      this.items = [];
    }
  }
}

