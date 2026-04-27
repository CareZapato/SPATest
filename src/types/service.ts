export interface Service {
  id: string;
  nombre: string;
  descripcion: string;
  duracion: string;
  precioEstimado: string;
  beneficios: string[];
  intensidad: 'suave' | 'medio' | 'profundo';
  recomendadoPara: string[];
  imagen: string;
  cta: string;
}
