export enum Tipo {
    fenix = "fenix",
    Dragon = "dragon",
    pegasus = "pegasus",
    andromeda = "andromeda",
    virgo = "virgo",

}

export interface unoUno {
    nombre: string
    id: number;
    tipo: Tipo;
    nivel_poder: number;
    ciudad_origen: string
    imagen: string;
}