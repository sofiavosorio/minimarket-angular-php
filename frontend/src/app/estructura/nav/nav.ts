import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule, Footer],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav implements OnInit {
  @Input() isSidebarActive!: boolean;
  @Output() toggleSidebar = new EventEmitter<void>();

  nombre: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.nombre = sessionStorage.getItem("nombre");
  }

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  cerrar() {
    sessionStorage.setItem("id_usuario", "");
    sessionStorage.setItem("usuario", "");
    sessionStorage.setItem("nombre", "");
    
    this.router.navigate(['/login']);
  }
}
