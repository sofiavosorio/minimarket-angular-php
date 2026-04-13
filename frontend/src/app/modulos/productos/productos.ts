import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../servicios/producto';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {
  productos: any[] = [];
  objProducto: any = {
    nombre: '',
    precio: '',
    stock: '',
    id_categoria: '',
    id_proveedor: ''
  };
  validarFormulario: boolean = false;
  editingId: number | null = null;
  mensaje: string = '';

  constructor(private productoService: Producto, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.productoService.consulta().subscribe((res: any) => {
      this.productos = res;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (!this.objProducto.nombre || !this.objProducto.precio || !this.objProducto.stock) {
      this.validarFormulario = true;
      return;
    }

    if (this.editingId) {
      this.productoService.editar(this.editingId, this.objProducto).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Producto actualizado con éxito.');
          this.cdr.detectChanges();
        }
      });
    } else {
      this.productoService.insertar(this.objProducto).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Producto registrado con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  editar(prod: any) {
    this.editingId = prod.id_producto || prod.id;
    this.objProducto = {
      nombre: prod.nombre,
      precio: prod.precio,
      stock: prod.stock,
      id_categoria: prod.id_categoria,
      id_proveedor: prod.id_proveedor
    };
  }

  eliminar(id: number) {
    if (confirm('¿Está seguro de eliminar este producto?')) {
      this.productoService.eliminar(id).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.consultar();
          this.mostrarMensaje('Producto eliminado con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  nuevo() {
    this.editingId = null;
    this.objProducto = { nombre: '', precio: '', stock: '', id_categoria: '', id_proveedor: '' };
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
