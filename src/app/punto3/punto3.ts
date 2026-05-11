import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-punto3',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './punto3.html',
  styleUrl: './punto3.css'
})
export class Punto3Component {
  // Las parejas (6 pares = 12 cartas)
  iconos = ['🚀', '🍕', '🌈', '🎸', '🐱', '⚽'];
  cartas: any[] = [];
  seleccionadas: any[] = [];
  intentos: number = 10;
  bloqueado: boolean = false;
  juegoIniciado: boolean = false;

  iniciarJuego() {
    this.intentos = 10;
    this.seleccionadas = [];
    this.juegoIniciado = true;
    
    // Duplicamos iconos y barajamos
    const listaDuplicada = [...this.iconos, ...this.iconos];
    this.cartas = listaDuplicada
      .sort(() => Math.random() - 0.5)
      .map(icono => ({ icono, visible: false, descubierta: false }));
  }

  voltearCarta(carta: any) {
    if (this.bloqueado || carta.visible || carta.descubierta || !this.juegoIniciado) return;

    carta.visible = true;
    this.seleccionadas.push(carta);

    if (this.seleccionadas.length === 2) {
      this.verificarPareja();
    }
  }

  verificarPareja() {
    this.bloqueado = true;
    const [c1, c2] = this.seleccionadas;

    if (c1.icono === c2.icono) {
      c1.descubierta = true;
      c2.descubierta = true;
      this.seleccionadas = [];
      this.bloqueado = false;
      this.verificarVictoria();
    } else {
      this.intentos--;
      setTimeout(() => {
        c1.visible = false;
        c2.visible = false;
        this.seleccionadas = [];
        this.bloqueado = false;
        if (this.intentos === 0) alert('¡Juego terminado! Te quedaste sin intentos.');
      }, 1000);
    }
  }

  verificarVictoria() {
    if (this.cartas.every(c => c.descubierta)) {
      alert('¡Ganaste! Descubriste todas las parejas.');
    }
  }
}