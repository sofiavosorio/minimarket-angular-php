import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Pedido as PedidoService } from '../../servicios/pedido';

@Component({
  selector: 'app-pedido',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css'
})
export class Pedido implements OnInit {
  pedidos: any[] = [];

  constructor(private cdr: ChangeDetectorRef, private router: Router, private pedidoService: PedidoService) { }

  ngOnInit(): void {
    this.pedidoService.consulta().subscribe({
      next: (res: any) => {
        this.pedidos = res;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  irAInsertar() {
    this.router.navigate(['/pedidoinsertar']);
  }

  modalAbierto: boolean = false;
  pedidoSeleccionado: any = null;

  verProductos(pedido: any) {
    this.pedidoSeleccionado = pedido;
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
    this.pedidoSeleccionado = null;
  }
}

