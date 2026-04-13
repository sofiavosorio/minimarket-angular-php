import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Producto as ProductoService } from '../../servicios/producto';
import { Cliente as ClienteService } from '../../servicios/cliente';
import { Pedido as PedidoService } from '../../servicios/pedido';

@Component({
  selector: 'app-pedidoinsertar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pedidoinsertar.html',
  styleUrl: './pedidoinsertar.css',
})
export class Pedidoinsertar implements OnInit {
  
  // Variables exactas de tu captura:
  productos: any;
  cliente: any;
  ident_cliente = "";
  nombre_cliente = "";

  // Variables para la vista del carrito:
  carrito: any[] = [];
  total: number = 0;

  constructor(
    private router: Router, 
    private sproductos: ProductoService,
    private scliente: ClienteService,
    private spedido: PedidoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.consulta_productos();
  }

  consulta_productos() {
    this.sproductos.consulta().subscribe((result: any) => {
      this.productos = result;
      this.cdr.detectChanges();
    });
  }

  consulta_cliente() {
    this.scliente.ccliente(this.ident_cliente).subscribe((result: any) => {
      this.cliente = result;
      if (this.cliente && this.cliente.length > 0) {
        this.nombre_cliente = this.cliente[0].nombre;
      } else {
        this.nombre_cliente = "Cliente no encontrado";
      }
      console.log(this.cliente);
      this.cdr.detectChanges();
    });
  }

  agregarAlCarrito(prod: any) {
    const cantidadStr = prompt('Ingrese la cantidad a llevar');
    if (cantidadStr === null || cantidadStr.trim() === '') {
      return; // User cancelled or left empty
    }

    const cantidadInput = parseInt(cantidadStr, 10);
    if (isNaN(cantidadInput) || cantidadInput <= 0) {
      alert('Cantidad no válida.');
      return;
    }

    const pId = prod.id_producto || prod.id;
    const index = this.carrito.findIndex(item => (item.prod.id_producto || item.prod.id) === pId);
    
    if (index !== -1) {
      this.carrito[index].cantidad += cantidadInput;
    } else {
      this.carrito.push({
        prod: prod,
        cantidad: cantidadInput,
        subtotal: 0
      });
    }
    this.actualizarTotales();
  }

  eliminarDelCarrito(index: number) {
    this.carrito.splice(index, 1);
    this.actualizarTotales();
  }

  actualizarTotales() {
    this.total = 0;
    for (let item of this.carrito) {
      item.subtotal = parseFloat(item.prod.precio) * item.cantidad;
      this.total += item.subtotal;
    }
    this.cdr.detectChanges();
  }

  pedido: any = {};

  guardar_pedido() {
    let fecha = new Date();
    this.pedido.fecha = `${fecha.getFullYear()}-${fecha.getMonth()+1}-${fecha.getDate()}`;
    this.pedido.fo_cliente = Number(this.cliente[0].id_cliente);
    // Mapeo adaptado de tu variable matriz_producto -> carrito
    this.pedido.productos = this.carrito;
    this.pedido.subtotal = this.total;
    this.pedido.total = this.total;
    this.pedido.fo_vendedor = Number(sessionStorage.getItem('id'));
    console.log(this.pedido);

    this.spedido.insertar(this.pedido).subscribe((datos:any) => {
      if(datos['resultado'] == 'OK' || datos['resultado'] == 'ok'){
        console.log(datos['resultado']);
        this.router.navigate(['pedido']);
      }
    });
  }
}
