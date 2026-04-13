import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements OnInit {
  nombre: any = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Leemos el nombre directo de la memoria como querías
    this.nombre = sessionStorage.getItem("nombre");
  }

  logout(): void {
    // Metemos el vaciado de llaves de la imagen aquí donde pertenece
    sessionStorage.setItem("id_usuario", "");
    sessionStorage.setItem("usuario", "");
    sessionStorage.setItem("nombre", "");
    
    this.router.navigate(['/login']);
  }
}
