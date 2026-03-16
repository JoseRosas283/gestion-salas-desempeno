import { Sala } from './sala.model';

export class Reserva {
  constructor(
    public idReserva: number,
    public nombreUsuario: string,
    public sala: Sala,
    public fecha: string,
    public horaInicio: string,
    public horaFin: string
  ) {}

  validar(): void {
    if (this.horaInicio >= this.horaFin) {
      throw new Error('La hora de inicio debe ser anterior a la hora de fin.');
    }
    if (this.horaInicio < '08:00' || this.horaFin > '18:00') {
      throw new Error('Solo se permiten reservas en horario laboral (08:00 - 18:00).');
    }
    if (!this.sala.estaDisponible()) {
      throw new Error(`La sala "${this.sala.nombreSala}" no está disponible.`);
    }
  }
}