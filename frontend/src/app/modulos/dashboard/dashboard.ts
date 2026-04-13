import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  
  // Line Chart (Ventas)
  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
    datasets: [
      {
        data: [650, 590, 800, 810, 560, 1250, 1400],
        label: 'Ventas Semanales ($)',
        fill: true,
        tension: 0.4,
        borderColor: '#FF6B00',
        backgroundColor: 'rgba(255,107,0,0.1)',
        pointBackgroundColor: '#FF6B00'
      }
    ]
  };
  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { 
        y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
        x: { grid: { display: false } }
    }
  };

  // Doughnut Chart (Categorías)
  public doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Bebidas', 'Snacks', 'Lácteos', 'Abarrotes'],
    datasets: [
      {
        data: [350, 450, 120, 280],
        backgroundColor: ['#FF6B00', '#00C851', '#FFD700', '#1A1A2E'],
        hoverBackgroundColor: ['#FF6B00', '#00C851', '#FFD700', '#1A1A2E'],
        borderWidth: 0
      }
    ]
  };
  public doughnutChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } },
    cutout: '70%'
  };

  constructor() {}

  ngOnInit(): void {}
}

