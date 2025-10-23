import { Jugador, Equipo } from './mundial.modul';

export const equipos: Equipo[] = [
  {
    id: 1,
    pais: 'argentina',
    confederacion: 'conmebol',
    champions: 2022,
    escudo: 'https://www.futbox.com/img/v1/927/24d/637/9a3/4cbbb99478bbc679d7cf_zoom.png',
    jugadores: [],
  },
  {
    id: 2,
    pais: 'brasil',
    confederacion: 'Conmebol',
    champions: 2002,
    escudo: 'https://toppng.com/uploads/preview/brasil-escudo-brasil-federacion-de-futbol-de-brasil-11562945853pvtcwlngqi.png',
    jugadores: [],
  },

  {
    id: 3,
    pais: 'francia',
    confederacion: 'uefa', 
    champions: 2018,
    escudo: 'https://w7.pngwing.com/pngs/89/927/png-transparent-2018-world-cup-france-national-football-team-1998-fifa-world-cup-france-emblem-label-team-thumbnail.png',
    jugadores: [], 
  },
  {
    id: 4,
    pais: 'portugal', 
    confederacion: 'uefa',
    champions: 2016,
    escudo: 'https://i.pinimg.com/474x/22/8d/42/228d42cc27b3c61a432d5d0ffc0f90ed.jpg',
    jugadores: [], 
  },
];

export const jugadores: Jugador[] = [
  {
    id: 1,
    nombre: 'Lionel Messi',
    edad: 36,
    seleccion: 1,
    url_imagen: 'https://assets1.afa.com.ar/media/DANI/NOVIEMBRE/WebN-messicgol2.jpg',
    dribling: 95,
    velocidad: 86,
    regate: 88,
  },

  {
    id: 2,
    nombre: 'Neymar Jr',
    edad: 29,
    seleccion: 2,
    url_imagen: 'https://images.ctfassets.net/3mv54pzvptwz/55YLwKPDnRXkqMBITRpWbC/0c2aefc04afa455c20e9ca0d209698e0/53174188191_42d4c831ae_o.jpg',
    dribling: 92,
    velocidad: 91,
    regate: 89,
  },
  {
    id: 3,
    nombre: 'Kylian Mbappe',
    edad: 24,
    seleccion: 3,    
    url_imagen: 'https://images.daznservices.com/di/library/DAZN_News/dc/62/mbappe-france_7tv7g0uztjmo1pmsuru9prd3z.jpg?t=-1977851012',
    dribling: 94,
    velocidad: 97,
    regate: 90,
  },
  {
    id: 4,
    nombre: 'Cristiano Ronaldo',
    edad: 39,
    seleccion: 4,
    url_imagen: 'https://editorial.uefa.com/resources/027b-16a6f83fcf8f-179708787343-1000/cristiano_ronaldo_of_portugal_celebrates_after_scoring_a.jpeg',   
    dribling: 89,
    velocidad: 87,
    regate: 85,
  },
];