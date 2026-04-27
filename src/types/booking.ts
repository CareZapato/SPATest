export interface Booking {
  id: string;
  servicioId: string;
  nombreCliente: string;
  telefono: string;
  email: string;
  fecha: string;
  hora: string;
  cantidadPersonas: number;
  notas?: string;
  estado: 'pendiente' | 'confirmada' | 'cancelada';
  fechaCreacion: string;
}
