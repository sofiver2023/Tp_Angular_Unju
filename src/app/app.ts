import { Component } from '@angular/core';
import { Punto1Component } from './punto1/punto1';
import { Punto2Component } from './punto2/punto2';
import { Punto3Component } from './punto3/punto3';
import { Punto4Component } from './punto4/punto4.component';
import { InscripcionService } from './inscripcion.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Punto1Component, Punto2Component, Punto3Component, Punto4Component],
  providers: [InscripcionService],
  templateUrl: './app.html', // <--- CORREGIDO: ahora coincide con tu archivo app.html
  styleUrl: './app.css'      // <--- CORREGIDO: para que coincida con tu app.css
})
export class App { 
  title = 'tp-angular-unju';
}