import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Login as LoginService } from '../../servicios/login';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  usuario: string = '';
  contrasena: string = '';
  error: boolean = false;

  constructor(
    private slogin: LoginService, 
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    sessionStorage.setItem("id", "");
    sessionStorage.setItem("usuario", "");
    sessionStorage.setItem("nombre", "");
  }

  consulta(tecla: any) {
    if (tecla == 13 || tecla == "") {
      this.error = false;
      
      this.slogin.consultar(this.usuario, this.contrasena).subscribe((resultado: any) => {
        // En lugar de sobreescribir "this.usuario", usamos una variable local "datos" para no romper el input (ngmodel)
        let datos = resultado;
        console.log(datos);

        if (datos[0].validar == "valida") {
          sessionStorage.setItem("id", datos[0]['id_usuario']);
          sessionStorage.setItem("usuario", datos[0]['usuario']); 
          sessionStorage.setItem("nombre", datos[0]['nombre']);
          
          this.router.navigate(['/dashboard']);
        } else {
          console.log("No entro");
          this.error = true;
          this.cdr.detectChanges(); // Vital para zonas sin estado
        }
      });
    }
  }
}
