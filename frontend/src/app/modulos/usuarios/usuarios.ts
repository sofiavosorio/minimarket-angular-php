import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../servicios/usuario';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class Usuarios implements OnInit {
  usuarios: any[] = [];
  objUsuario: any = {
    nombre: '',
    usuario: '',
    contrasena: ''
  };
  validarFormulario: boolean = false;
  editingId: number | null = null;
  mensaje: string = '';

  constructor(private usuarioService: Usuario, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.usuarioService.consulta().subscribe((res: any) => {
      this.usuarios = res;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (!this.objUsuario.nombre || !this.objUsuario.usuario || !this.objUsuario.contrasena) {
      this.validarFormulario = true;
      return;
    }

    if (this.editingId) {
      this.usuarioService.editar(this.editingId, this.objUsuario).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Usuario actualizado con éxito.');
          this.cdr.detectChanges();
        }
      });
    } else {
      this.usuarioService.insertar(this.objUsuario).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Usuario registrado con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  editar(usu: any) {
    this.editingId = usu.id_usuario;
    this.objUsuario = {
      nombre: usu.nombre,
      usuario: usu.usuario,
      contrasena: usu.contraseña // From DB it comes as contraseña, mapped to contrasena in the UI
    };
  }

  eliminar(id: number) {
    if (confirm('¿Está seguro de eliminar este usuario?')) {
      this.usuarioService.eliminar(id).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.consultar();
          this.mostrarMensaje('Usuario eliminado con éxito.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  nuevo() {
    this.editingId = null;
    this.objUsuario = { nombre: '', usuario: '', contrasena: '' };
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
