import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../servicios/cliente';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css'
})
export class Clientes implements OnInit {
  clientes: any[] = [];
  objCliente: any = {
    nombre: '',
    apellido: '',
    telefono: '',
    correo: '',
    id_ciudad: ''
  };
  validarFormulario: boolean = false;
  editingId: number | null = null;
  mensaje: string = '';

  constructor(private clienteService: Cliente, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.clienteService.consulta().subscribe((res: any) => {
      this.clientes = res;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (!this.objCliente.nombre || !this.objCliente.apellido || !this.objCliente.id_ciudad) {
      this.validarFormulario = true;
      return;
    }

    if (this.editingId) {
      this.clienteService.editar(this.editingId, this.objCliente).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Cliente actualizado con éxito.');
        }
      });
    } else {
      this.clienteService.insertar(this.objCliente).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.cerrarModal();
          this.consultar();
          this.mostrarMensaje('Cliente registrado con éxito.');
        }
      });
    }
  }

  editar(cli: any) {
    this.editingId = cli.id_cliente;
    this.objCliente = {
      nombre: cli.nombre,
      apellido: cli.apellido,
      telefono: cli.telefono,
      correo: cli.correo,
      id_ciudad: cli.id_ciudad
    };
  }

  eliminar(id: number) {
    if (confirm('¿Está súper seguro de eliminar este cliente? Esta acción no se puede deshacer.')) {
      this.clienteService.eliminar(id).subscribe((res: any) => {
        if (res.resultado === 'ok') {
          this.consultar();
          this.mostrarMensaje('Cliente eliminado con éxito.');
        }
      });
    }
  }

  nuevo() {
    this.editingId = null;
    this.objCliente = { nombre: '', apellido: '', telefono: '', correo: '', id_ciudad: '' };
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
