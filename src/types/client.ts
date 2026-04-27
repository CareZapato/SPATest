export interface Client {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
  fechaNacimiento?: string;
  preferencias?: string[];
  serviciosFavoritos?: string[];
  historialReservas?: string[];
  beneficiosActivos?: string[];
}
