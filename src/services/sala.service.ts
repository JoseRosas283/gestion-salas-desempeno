import { Injectable } from '@angular/core';
import { Sala } from '../app/models/sala.model';
import { Reserva } from '../app/models/reserva.model';

@Injectable({
  providedIn: 'root',
})
export class SalaService {
  private salas: Sala[] = [
    new Sala(1, 'Sala de Cómputo', 10, 'Piso 1', true),
    new Sala(2, 'Sala de Juntas', 20, 'Piso 2', false),
    new Sala(3, 'Sala de Capacitación', 5, 'Piso 3', false),
    new Sala(4, 'Sala de Conferencias', 15, 'Piso 1', false),
  ];

  private reservas: Reserva[] = [];
  private contadorReserva = 1;

  getSalas(): Sala[] {
    return this.salas;
  }

  getReservas(): Reserva[] {
    return this.reservas;
  }

  reservarSala(sala: Sala, nombreUsuario: string, fecha: string, horaInicio: string, horaFin: string): void {
    const nueva = new Reserva(this.contadorReserva++, nombreUsuario, sala, fecha, horaInicio, horaFin);
    nueva.validar();
    sala.estado = 'ocupada';
    this.reservas.push(nueva);
  }

  liberarSala(sala: Sala): void {
    sala.liberar();
  }
}