export interface Equipo {
  id: number;
  pais: string;
  confederacion: string;
  champions: number;
  escudo: string;
  jugadores: number[];
}

export interface Jugador {
  id: number;
  nombre: string;
  edad: number;
  seleccion: number;
  url_imagen: string;
  dribling: number;
  velocidad: number;
  regate: number;
}