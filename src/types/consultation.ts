export interface Consultation {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
  mensaje: string;
  motivo: string;
  fechaCreacion: string;
  estado: 'pendiente' | 'respondida' | 'cerrada';
}
