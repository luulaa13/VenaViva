export interface Minerales {
  Silicio: number;
  Bicarbonato: number;
  Magnesio: number;
  Calcio: number;
  Potasio: number;
  Sodio: number;
}

export interface BotellaData {
  code: string;
  manantial: string;
  coords: string;
  extraccion: string;
  envasado: string;
  envasadoFecha: string;
  reuse: number;
  photo: string;
  minerales: Minerales;
}

export interface ManantialInfo {
  id: "teide" | "garrotxa" | "chachani";
  index: number;
  name: string;
  coords: string;
  bgImage: string;
  bottleImage: string;
}
