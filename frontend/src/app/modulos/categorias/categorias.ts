import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Categoria } from '../../servicios/categoria';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css'
})
export class Categorias implements OnInit {
  categorias: any[] = [];
  objCategoria: any = {
    nombre: '',
    descripcion: ''
  };
  validarFormulario: boolean = false;
  editingId: number | null = null;
  mensaje: string = '';

  constructor(private categoriaService: Categoria, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.categoriaService.consulta().subscribe((res: any) => {
      this.categorias = res;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (!this.objCategoria.nombre) {
      this.validarFormulario = true;
      return;
    }

    if (this.editingId) {
      this.categoriaService.editar(this.editingId, this.objCategoria).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Categoría actualizada con éxito.');
          this.cdr.detectChanges();
        }
      });
    } else {
      this.categoriaService.insertar(this.objCategoria).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Categoría registrada con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  editar(cat: any) {
    this.editingId = cat.id_categoria;
    this.objCategoria = {
      nombre: cat.nombre,
      descripcion: cat.descripcion
    };
  }

  eliminar(id: number) {
    if (confirm('¿Está súper seguro de eliminar esta categoría? Esta acción no se puede deshacer.')) {
      this.categoriaService.eliminar(id).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.consultar();
          this.mostrarMensaje('Categoría eliminada con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  nuevo() {
    this.editingId = null;
    this.objCategoria = { nombre: '', descripcion: '' };
    this.validarFormulario = false;
  }

  cerrarModal() {
    const closeBtn = document.getElementById('btnCerrarModal');
    if (closeBtn) closeBtn.click();
  }

  mostrarMensaje(msg: string) {
    this.mensaje = msg;
    setTimeout(() => this.mensaje = '', 3500);
  }
}
