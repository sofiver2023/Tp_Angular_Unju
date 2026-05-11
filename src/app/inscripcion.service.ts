import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class InscripcionService {
  private inscripciones: any[] = [];

  getInscripciones() {
    return this.inscripciones;
  }

  agregarInscripcion(nueva: any) {
    this.inscripciones.push(nueva);
  }
}