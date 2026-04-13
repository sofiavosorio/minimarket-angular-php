import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Ciudad } from '../../servicios/ciudad';

@Component({
  selector: 'app-ciudades',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ciudades.html',
  styleUrl: './ciudades.css'
})
export class Ciudades implements OnInit {
  ciudades: any[] = [];
  objCiudad: any = {
    nombre: ''
  };
  validarFormulario: boolean = false;
  editingId: number | null = null;
  mensaje: string = '';

  constructor(private ciudadService: Ciudad, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.ciudadService.consulta().subscribe((res: any) => {
      this.ciudades = res;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (!this.objCiudad.nombre) {
      this.validarFormulario = true;
      return;
    }

    if (this.editingId) {
      this.ciudadService.editar(this.editingId, this.objCiudad).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Ciudad actualizada con éxito.');
          this.cdr.detectChanges();
        }
      });
    } else {
      this.ciudadService.insertar(this.objCiudad).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Ciudad registrada con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  editar(ciu: any) {
    this.editingId = ciu.id_ciudad;
    this.objCiudad = {
      nombre: ciu.nombre
    };
  }

  eliminar(id: number) {
    if (confirm('¿Está seguro de eliminar esta ciudad?')) {
      this.ciudadService.eliminar(id).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.consultar();
          this.mostrarMensaje('Ciudad eliminada con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  nuevo() {
    this.editingId = null;
    this.objCiudad = { nombre: '' };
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
