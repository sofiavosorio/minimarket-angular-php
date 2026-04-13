import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Ventas as Venta } from '../../servicios/ventas';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas.html',
  styleUrl: './ventas.css'
})
export class Ventas implements OnInit {
  ventas: any[] = [];
  objVenta: any = {
    fecha: '',
    total: '',
    id_cliente: '',
    id_usuario: ''
  };
  validarFormulario: boolean = false;
  editingId: number | null = null;
  mensaje: string = '';

  constructor(private ventaService: Venta, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.ventaService.consulta().subscribe((res: any) => {
      this.ventas = res;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (!this.objVenta.fecha || !this.objVenta.total || !this.objVenta.id_cliente || !this.objVenta.id_usuario) {
      this.validarFormulario = true;
      return;
    }

    if (this.editingId) {
      this.ventaService.editar(this.editingId, this.objVenta).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Venta actualizada con éxito.');
          this.cdr.detectChanges();
        }
      });
    } else {
      this.ventaService.insertar(this.objVenta).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Venta registrada con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  editar(vta: any) {
    this.editingId = vta.id_venta || vta.id; 
    this.objVenta = {
      fecha: vta.fecha,
      total: vta.total,
      id_cliente: vta.id_cliente,
      id_usuario: vta.id_usuario
    };
  }

  eliminar(id: number) {
    if (confirm('¿Está seguro de eliminar esta venta?')) {
      this.ventaService.eliminar(id).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.consultar();
          this.mostrarMensaje('Venta eliminada con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  nuevo() {
    this.editingId = null;
    this.objVenta = { fecha: new Date().toISOString().split('T')[0], total: '', id_cliente: '', id_usuario: '' };
    this.validarFormulario = false;
  }

  cerrarModal() {
    const closeBtn = document.getElementById('btnCerrarModal');
    if (closeBtn) closeBtn.click();
  }

  mostrarMensaje(msg: string) {
    this.mensaje = msg;
    setTimeout(() => {
      this.mensaje = '';
      this.cdr.detectChanges();
    }, 3500);
  }
}
