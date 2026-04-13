import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Proveedor } from '../../servicios/proveedor';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedores.html',
  styleUrl: './proveedores.css'
})
export class Proveedores implements OnInit {
  proveedores: any[] = [];
  objProveedor: any = {
    nombre: '',
    telefono: '',
    correo: ''
  };
  validarFormulario: boolean = false;
  editingId: number | null = null;
  mensaje: string = '';

  constructor(private proveedorService: Proveedor, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.proveedorService.consulta().subscribe((res: any) => {
      this.proveedores = res;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (!this.objProveedor.nombre) {
      this.validarFormulario = true;
      return;
    }

    if (this.editingId) {
      this.proveedorService.editar(this.editingId, this.objProveedor).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Proveedor actualizado con éxito.');
          this.cdr.detectChanges();
        }
      });
    } else {
      this.proveedorService.insertar(this.objProveedor).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Proveedor registrado con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  editar(prov: any) {
    this.editingId = prov.id_proveedor;
    this.objProveedor = {
      nombre: prov.nombre,
      telefono: prov.telefono,
      correo: prov.correo
    };
  }

  eliminar(id: number) {
    if (confirm('¿Está seguro de eliminar este proveedor?')) {
      this.proveedorService.eliminar(id).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.consultar();
          this.mostrarMensaje('Proveedor eliminado con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  nuevo() {
    this.editingId = null;
    this.objProveedor = { nombre: '', telefono: '', correo: '' };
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
