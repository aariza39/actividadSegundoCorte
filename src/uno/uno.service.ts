import { Injectable } from '@nestjs/common';
import { unoUno } from './uno.model';
import { Tipo } from './uno.model';

@Injectable()
export class UnoService {
    uno: unoUno[] = [{
        id: 1,
        nombre: "caballero antromeda",
        tipo: Tipo.andromeda,
        nivel_poder: 50000,
        ciudad_origen: "Saint Seiya",
        imagen: "https://i.pinimg.com/736x/e4/b1/f5/e4b1f5c05d8248a7bcc08586e983cef5.jpg"
    },
    {
        id: 2,
        nombre: "Seiya de Pegasus",
        tipo: Tipo.pegasus,
        nivel_poder: 50000,
        ciudad_origen: "atenea",
        imagen: "https://static.wikia.nocookie.net/saintseiya/images/7/75/Seiya_Inicio_de_la_saga_del_cielo.jpg/revision/latest/scale-to-width-down/985?cb=20180527003421&path-prefix=es"
    },
    {
       id: 3,
        nombre: "Shiryū de Dragón",
        tipo: Tipo.Dragon,
        nivel_poder: 50000,
        ciudad_origen: "Picos de Rozan",   
        imagen: "https://wallpapers.com/images/hd/choumobile-legend-personaje-dragon-shiryu-iwxz0gtxushgt41u.jpg"
    },
    {
       id: 4,
        nombre: "Ikki de Fénix",
        tipo: Tipo.fenix,
        nivel_poder: 50000,
        ciudad_origen: "Kiribati",
        imagen:"https://i.pinimg.com/736x/32/79/3e/32793efcf7de7c6695c6315027d1b579.jpg"
    },
    {
        id: 5,
        nombre: "Shaka de Virgo",
        tipo: Tipo.virgo,
        nivel_poder: 50000,
        ciudad_origen: "Buda", 
        imagen:"https://static.wikia.nocookie.net/caballeros-del-zodiaco/images/1/1e/Shaka.jpg/revision/latest?cb=20151116124111&path-prefix=es"
    },

];

    getUno(): unoUno[] {
        return this.uno;
    }
    getUnoById(tipo: Tipo): unoUno[] {
        const unoFiltered = this.uno.filter((uno) => uno.tipo === tipo);
        return unoFiltered;
        
    }
}