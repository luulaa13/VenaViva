import {
  heroTeide,
  heroGarrotxa,
  heroChachani,
  bottleTeide,
  bottleGarrotxa,
  bottleChachani,
} from "../assets";
import type { BotellaData, ManantialInfo } from "../types";

export const MANANTIALES: ManantialInfo[] = [
  {
    id: "teide",
    index: 0,
    name: "El Teide",
    coords: "28.2726°N 16.6423°O · Tenerife, España",
    bgImage: heroTeide,
    bottleImage: bottleTeide,
  },
  {
    id: "garrotxa",
    index: 1,
    name: "Garrotxa",
    coords: "42.1712°N 2.4801°E · Girona, España",
    bgImage: heroGarrotxa,
    bottleImage: bottleGarrotxa,
  },
  {
    id: "chachani",
    index: 2,
    name: "Chachani",
    coords: "16.1940°S 71.5316°O · Arequipa, Perú",
    bgImage: heroChachani,
    bottleImage: bottleChachani,
  },
];

export const BOTELLAS_DB: Record<string, BotellaData> = {
  "VV-TEI-0417": {
    code: "VV-TEI-0417",
    manantial: "El Teide",
    coords: "28.2726°N 16.6423°O · Tenerife, España",
    extraccion: "03 mar 2025",
    envasado: "Planta Tenerife Norte",
    envasadoFecha: "08 mar 2025",
    reuse: 4,
    photo: heroTeide,
    minerales: { Silicio: 45, Bicarbonato: 210, Magnesio: 18, Calcio: 12, Potasio: 6, Sodio: 8 },
  },
  "VV-GAR-0892": {
    code: "VV-GAR-0892",
    manantial: "Garrotxa",
    coords: "42.1712°N 2.4801°E · Girona, España",
    extraccion: "19 jun 2025",
    envasado: "Planta Garrotxa",
    envasadoFecha: "22 jun 2025",
    reuse: 1,
    photo: heroGarrotxa,
    minerales: { Silicio: 38, Bicarbonato: 196, Magnesio: 24, Calcio: 15, Potasio: 5, Sodio: 6 },
  },
  "VV-CHA-1204": {
    code: "VV-CHA-1204",
    manantial: "Chachani",
    coords: "16.1940°S 71.5316°O · Arequipa, Perú",
    extraccion: "02 sep 2025",
    envasado: "Planta Arequipa",
    envasadoFecha: "05 sep 2025",
    reuse: 9,
    photo: heroChachani,
    minerales: { Silicio: 52, Bicarbonato: 224, Magnesio: 16, Calcio: 11, Potasio: 7, Sodio: 9 },
  },
};
