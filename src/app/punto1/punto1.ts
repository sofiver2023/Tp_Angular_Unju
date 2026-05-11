import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Esto es importante para que funcione el slide

@Component({
  selector: 'app-punto1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './punto1.html',
  styleUrl: './punto1.css'
})
export class Punto1Component {
  // Array de eventos
  eventos = [
    { nombre: 'Taller de Programación', descripcion: 'Aprendé Angular desde cero.', img: 'programacion.jpg' },
    { nombre: 'Clase de CrossFit', descripcion: 'Entrenamiento de alta intensidad.', img: 'crossfit.jpg' },
    { nombre: 'Charla sobre IA', descripcion: 'El futuro de la tecnología.', img: 'ia.jpg' }
  ];

  indice: number = 0; // Controla qué evento se ve

  siguiente() {
    if (this.indice < this.eventos.length - 1) {
      this.indice++;
    }
  }

  anterior() {
    if (this.indice > 0) {
      this.indice--;
    }
  }
}