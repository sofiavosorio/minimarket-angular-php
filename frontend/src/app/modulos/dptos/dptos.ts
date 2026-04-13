import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Dpto } from '../../servicios/dpto';

@Component({
  selector: 'app-dptos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dptos.html',
  styleUrl: './dptos.css'
})
export class Dptos implements OnInit {
  dptos: any[] = [];
  objDpto: any = {
    nombre: ''
  };
  validarFormulario: boolean = false;
  editingId: number | null = null;
  mensaje: string = '';

  constructor(private dptoService: Dpto, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.dptoService.consulta().subscribe((res: any) => {
      this.dptos = res;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (!this.objDpto.nombre) {
      this.validarFormulario = true;
      return;
    }

    if (this.editingId) {
      this.dptoService.editar(this.editingId, this.objDpto).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Departamento actualizado con éxito.');
          this.cdr.detectChanges();
        }
      });
    } else {
      this.dptoService.insertar(this.objDpto).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Departamento registrado con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  editar(dpto: any) {
    this.editingId = dpto.id_dpto;
    this.objDpto = {
      nombre: dpto.nombre
    };
  }

  eliminar(id: number) {
    if (confirm('¿Está seguro de eliminar este Dpto?')) {
      this.dptoService.eliminar(id).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.consultar();
          this.mostrarMensaje('Dpto eliminado con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  nuevo() {
    this.editingId = null;
    this.objDpto = { nombre: '' };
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
