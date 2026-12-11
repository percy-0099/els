import { Component, computed, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { CARTA, Producto } from './menu.data';

interface Linea { key: string; nombre: string; precio: number; opcion: string; nota: string; cant: number }
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
function leer(): Linea[] { try { return JSON.parse(localStorage.getItem('els-carrito') ?? '[]'); } catch { return []; } }

@Component({ selector: 'app-root', imports: [FormsModule, DecimalPipe], templateUrl: './app.html' })
export class App {
  busqueda = signal('');
  categorias = computed(() => {
    const q = norm(this.busqueda().trim());
    return CARTA.map(c => ({ ...c, productos: c.productos.filter(p => norm(p.nombre + p.desc).includes(q)) })).filter(c => c.productos.length);
  });
  lineas = signal<Linea[]>(leer());
  cantidad = computed(() => this.lineas().reduce((s, l) => s + l.cant, 0));
  subtotal = computed(() => this.lineas().reduce((s, l) => s + l.cant * l.precio, 0));
  detalle = signal<Producto | null>(null);
  verCarrito = signal(false);
  opcion = ''; nota = ''; cant = 1;
  modo: 'local' | 'delivery' = 'local';
  mesa = ''; nombre = ''; telefono = ''; direccion = ''; referencia = ''; pago = 'Efectivo';
  pagos = ['Efectivo', 'Yape', 'Plin', 'BCP', 'BBVA', 'Tarjeta'];

  constructor() { effect(() => { try { localStorage.setItem('els-carrito', JSON.stringify(this.lineas())); } catch {} }); }

  ir(id: string) { document.getElementById(id)?.scrollIntoView(); }
  abrir(p: Producto) { this.detalle.set(p); this.opcion = ''; this.nota = ''; this.cant = 1; }
  agregar(p: Producto) {
    const key = [p.id, this.opcion, this.nota.trim()].join('|');
    this.lineas.update(ls => ls.some(l => l.key === key)
      ? ls.map(l => l.key === key ? { ...l, cant: l.cant + this.cant } : l)
      : [...ls, { key, nombre: p.nombre, precio: p.precio, opcion: this.opcion, nota: this.nota.trim(), cant: this.cant }]);
    this.detalle.set(null);
  }
  cambiar(key: string, d: number) { this.lineas.update(ls => ls.map(l => l.key === key ? { ...l, cant: l.cant + d } : l).filter(l => l.cant > 0)); }
  valido() {
    if (!this.lineas().length) return false;
    return this.modo === 'local' ? !!String(this.mesa ?? '').trim() : [this.nombre, this.telefono, this.direccion, this.referencia].every(v => v.trim());
  }
  enviar() {
    const datos = this.modo === 'local' ? [`Comer en local, mesa ${this.mesa}`]
      : ['Delivery', `Cliente: ${this.nombre}`, `Teléfono: ${this.telefono}`, `Dirección: ${this.direccion}`, `Referencia: ${this.referencia}`];
    const items = this.lineas().map(l => `${l.cant} x ${l.nombre} - S/ ${(l.cant * l.precio).toFixed(2)}${l.opcion ? `\n   Opción: ${l.opcion}` : ''}${l.nota ? `\n   Nota: ${l.nota}` : ''}`);
    const envio = this.modo === 'delivery' ? ['Delivery: por confirmar', `Total sin delivery: S/ ${this.subtotal().toFixed(2)}`] : [`Total: S/ ${this.subtotal().toFixed(2)}`];
    const texto = ['PEDIDO - ENTRE LEÑA Y SABOR', ...datos, '', ...items, '', ...envio, `Pago: ${this.pago}`, 'Pendiente de confirmación del restaurante.'].join('\n');
    window.open(`https://wa.me/51922963873?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  }
}
