import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Header } from './header/header';
import { Nav } from './nav/nav';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule, RouterModule, Header, Nav],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  isSidebarActive = false;

  toggleSidebar(): void {
    this.isSidebarActive = !this.isSidebarActive;
  }
}
