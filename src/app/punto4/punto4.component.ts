import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InscripcionService } from '../inscripcion.service'; // <--- CORREGIDO: lo busca afuera de la carpeta punto4

@Component({
  selector: 'app-punto4',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './punto4.component.html'
})
export class Punto4Component {
  inscripcion = { dni: '', precio: 0, categoriaAlumno: '3', curso: '', fechaInscripcion: '' };
  precioFinal: number = 0;
  lista: any[] = [];

  constructor(private service: InscripcionService) {
    this.lista = this.service.getInscripciones();
  }

  calcularPrecio() {
    let descuento = 0;
    if (this.inscripcion.categoriaAlumno === '1') descuento = 0.35;
    if (this.inscripcion.categoriaAlumno === '2') descuento = 0.50;
    this.precioFinal = this.inscripcion.precio * (1 - descuento);
  }

  registrar() {
    this.service.agregarInscripcion({ ...this.inscripcion, total: this.precioFinal });
    this.inscripcion = { dni: '', precio: 0, categoriaAlumno: '3', curso: '', fechaInscripcion: '' };
    this.precioFinal = 0;
  }
}