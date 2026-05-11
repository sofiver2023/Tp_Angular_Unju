import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-punto2',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './punto2.html',
  styleUrl: './punto2.css'
})
export class Punto2Component {
  zapatillas = [
    { marca: 'Nike', modelo: 'Air Max', stock: 10, precio: 120000 },
    { marca: 'Adidas', modelo: 'Runfalcon', stock: 5, precio: 85000 },
    { marca: 'Puma', modelo: 'Smash', stock: 0, precio: 65000 }
  ];

  resumenCompra: any[] = [];

  agregarAlResumen(zapatilla: any) {
    if (zapatilla.stock > 0) {
      this.resumenCompra.push({ ...zapatilla });
      zapatilla.stock--; 
      alert('Agregado: ' + zapatilla.modelo);
    } else {
      alert('Lo siento, no hay stock de este modelo.');
    }
  }
}