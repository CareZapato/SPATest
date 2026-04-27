export interface BusinessInfo {
  nombre: string;
  direccion: string;
  telefono: string;
  email: string;
  horarios: {
    [key: string]: string;
  };
  coordenadas: {
    lat: number;
    lng: number;
  };
  redesSociales: {
    instagram?: string;
    facebook?: string;
  };
}
