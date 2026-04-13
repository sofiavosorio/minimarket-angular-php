import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Compras as Compra } from '../../servicios/compras';

@Component({
  selector: 'app-compras',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './compras.html',
  styleUrl: './compras.css'
})
export class Compras implements OnInit {
  compras: any[] = [];
  objCompra: any = {
    fecha: '',
    total: '',
    id_proveedor: ''
  };
  validarFormulario: boolean = false;
  editingId: number | null = null;
  mensaje: string = '';

  constructor(private compraService: Compra, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.compraService.consulta().subscribe((res: any) => {
      this.compras = res;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (!this.objCompra.fecha || !this.objCompra.total || !this.objCompra.id_proveedor) {
      this.validarFormulario = true;
      return;
    }

    if (this.editingId) {
      this.compraService.editar(this.editingId, this.objCompra).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Compra actualizada con éxito.');
          this.cdr.detectChanges();
        }
      });
    } else {
      this.compraService.insertar(this.objCompra).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Compra registrada con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  editar(comp: any) {
    this.editingId = comp.id_compra || comp.id; // Podría variar en la DB, comúnmente id_compra
    this.objCompra = {
      fecha: comp.fecha,
      total: comp.total,
      id_proveedor: comp.id_proveedor
    };
  }

  eliminar(id: number) {
    if (confirm('¿Está seguro de eliminar este registro de compra?')) {
      this.compraService.eliminar(id).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.consultar();
          this.mostrarMensaje('Compra eliminada con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  nuevo() {
    this.editingId = null;
    this.objCompra = { fecha: new Date().toISOString().split('T')[0], total: '', id_proveedor: '' };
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
