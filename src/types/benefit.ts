export interface Benefit {
  id: string;
  nombre: string;
  descripcion: string;
  tipo: 'descuento' | 'pack' | 'referido' | 'frecuente';
  porcentajeDescuento?: number;
  activo: boolean;
}
