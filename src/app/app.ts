import { Component } from '@angular/core';
import { SalaService } from '../services/sala.service';
import { Sala } from './models/sala.model';
import { Reserva } from './models/reserva.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  salas: Sala[] = [];
  reservas: Reserva[] = [];

  nombreUsuario: string = '';
  salaSeleccionadaId: number = 0;
  fecha: string = '';
  horaInicio: string = '';
  horaFin: string = '';

  mensajeExito: string = '';
  mensajeError: string = '';

  constructor(private salaService: SalaService) {
    this.salas = this.salaService.getSalas();
    this.reservas = this.salaService.getReservas();
  }

  registrarReserva(): void {
    this.mensajeExito = '';
    this.mensajeError = '';

    try {
      const salaElegida = this.salas.find(s => s.idSala == this.salaSeleccionadaId);
      if (!salaElegida) throw new Error('Debes seleccionar una sala válida.');

      this.salaService.reservarSala(salaElegida, this.nombreUsuario, this.fecha, this.horaInicio, this.horaFin);
      this.reservas = this.salaService.getReservas();
      this.mensajeExito = 'Reserva registrada correctamente';
      this.limpiarFormulario();

    } catch (error: any) {
      this.mensajeError = error.message;
    }
  }

  liberarSala(sala: Sala): void {
    try {
      this.salaService.liberarSala(sala);
      this.mensajeExito = `Sala "${sala.nombreSala}" liberada.`;
      this.mensajeError = '';
    } catch (error: any) {
      this.mensajeError = error.message;
      this.mensajeExito = '';
    }
  }

  limpiarFormulario(): void {
    this.nombreUsuario = '';
    this.salaSeleccionadaId = 0;
    this.fecha = '';
    this.horaInicio = '';
    this.horaFin = '';
  }
}