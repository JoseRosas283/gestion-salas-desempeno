export type EstadoSala = 'disponible' | 'ocupada' | 'mantenimiento';

export class Sala {
  mensaje: string = '';

  constructor(
    public idSala: number,
    public nombreSala: string,
    public capacidad: number,
    public ubicacion: string,
    public enMantenimiento: boolean = false,
    public estado: EstadoSala = 'disponible'
  ) {
    if (this.capacidad <= 0) {
      throw new Error('La capacidad debe ser mayor a 0.');
    }
    if (this.enMantenimiento) {
      this.estado = 'mantenimiento';
    }
  }

  estaDisponible(): boolean {
    return this.estado === 'disponible' && !this.enMantenimiento;
  }

  liberar(): void {
    if (this.estado !== 'ocupada') {
      throw new Error('La sala no está ocupada actualmente.');
    }
    this.estado = 'disponible';
  }
}