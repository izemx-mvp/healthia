/**
 * Line-art delivery maps, one per country site. Decorative outlines (lon, lat) and
 * delivery points, not cartographic sources. Read by <CountryMap> through the brand id.
 */
import type { BrandId } from "@/config/brands";

import { wilayas } from "./wilayas";

export interface MapPoint {
  id: string;
  /** Tooltip label. */
  label: string;
  lat: number;
  lon: number;
}

export interface CountryMapData {
  width: number;
  height: number;
  /** Equirectangular projection: x = (lon + lonOffset) * scale, y = (latTop - lat) * scale. */
  projection: { lonOffset: number; latTop: number; scale: number };
  outline: [number, number][];
  points: MapPoint[];
  /** Warehouse: points light up from here outward. */
  hub: { lon: number; lat: number };
  /** Accessible title, e.g. "Carte des 69 wilayas livrées". */
  title: string;
  /** Caption next to the count, e.g. "wilayas livrées depuis Alger". */
  caption: string;
}

const algeria: CountryMapData = {
  width: 420,
  height: 380,
  projection: { lonOffset: 9, latTop: 37.6, scale: 20 },
  outline: [
    [-2.2, 35.1],
    [-0.6, 35.8],
    [1.3, 36.5],
    [3.05, 36.8],
    [3.9, 36.92],
    [5.1, 36.75],
    [5.8, 36.85],
    [6.9, 36.95],
    [7.8, 37.0],
    [8.62, 36.95],
    [8.3, 35.9],
    [8.25, 34.6],
    [7.5, 33.8],
    [7.7, 33.2],
    [8.3, 32.5],
    [9.05, 32.05],
    [9.5, 30.25],
    [9.85, 29.4],
    [9.9, 27.0],
    [9.45, 26.2],
    [10.0, 25.3],
    [10.9, 24.5],
    [11.6, 24.2],
    [12.0, 23.5],
    [11.4, 23.3],
    [7.4, 20.85],
    [5.8, 19.45],
    [4.2, 19.15],
    [3.2, 19.1],
    [3.2, 19.8],
    [1.8, 20.6],
    [1.15, 20.95],
    [-4.8, 25.0],
    [-8.67, 27.3],
    [-8.67, 28.7],
    [-7.1, 29.5],
    [-5.5, 29.6],
    [-3.6, 30.6],
    [-3.6, 31.6],
    [-1.2, 32.1],
    [-1.25, 32.9],
    [-1.7, 33.3],
    [-1.7, 34.7],
  ],
  points: wilayas.map((w) => ({
    id: String(w.code),
    label: `${w.code} - ${w.name}`,
    lat: w.lat,
    lon: w.lon,
  })),
  hub: { lon: 3.06, lat: 36.75 },
  title: "Carte des 69 wilayas livrées",
  caption: "wilayas livrées depuis Alger",
};

/** Morocco including its southern provinces (Laâyoune and Dakhla are delivered). */
const morocco: CountryMapData = {
  width: 380,
  height: 360,
  projection: { lonOffset: 17.75, latTop: 36.45, scale: 22 },
  outline: [
    [-2.2, 35.09],
    [-2.95, 35.43],
    [-3.6, 35.2],
    [-3.93, 35.25],
    [-4.6, 35.2],
    [-5.3, 35.68],
    [-5.35, 35.9],
    [-5.8, 35.79],
    [-5.93, 35.78],
    [-6.04, 35.47],
    [-6.16, 35.2],
    [-6.62, 34.32],
    [-6.85, 34.03],
    [-7.38, 33.71],
    [-7.65, 33.6],
    [-8.52, 33.26],
    [-9.04, 32.74],
    [-9.28, 32.32],
    [-9.79, 31.5],
    [-9.89, 30.63],
    [-9.62, 30.4],
    [-10.18, 29.38],
    [-11.25, 28.48],
    [-12.93, 27.94],
    [-13.4, 27.15],
    [-14.49, 26.13],
    [-14.9, 25.3],
    [-15.6, 24.3],
    [-15.95, 23.7],
    [-16.4, 22.9],
    [-16.9, 21.9],
    [-17.05, 20.77],
    [-13.0, 21.33],
    [-13.0, 23.45],
    [-12.0, 23.45],
    [-12.0, 26.0],
    [-8.67, 26.0],
    [-8.67, 28.7],
    [-7.1, 29.5],
    [-5.5, 29.6],
    [-3.6, 30.6],
    [-3.6, 31.6],
    [-1.2, 32.1],
    [-1.25, 32.9],
    [-1.7, 33.3],
    [-1.7, 34.7],
  ],
  points: [
    { id: "casablanca", label: "Casablanca", lat: 33.57, lon: -7.59 },
    { id: "rabat", label: "Rabat", lat: 34.02, lon: -6.84 },
    { id: "sale", label: "Salé", lat: 34.05, lon: -6.8 },
    { id: "temara", label: "Témara", lat: 33.93, lon: -6.91 },
    { id: "kenitra", label: "Kénitra", lat: 34.26, lon: -6.58 },
    { id: "mohammedia", label: "Mohammedia", lat: 33.69, lon: -7.38 },
    { id: "el-jadida", label: "El Jadida", lat: 33.25, lon: -8.51 },
    { id: "settat", label: "Settat", lat: 33.0, lon: -7.62 },
    { id: "marrakech", label: "Marrakech", lat: 31.63, lon: -8.0 },
    { id: "agadir", label: "Agadir", lat: 30.42, lon: -9.6 },
    { id: "essaouira", label: "Essaouira", lat: 31.51, lon: -9.77 },
    { id: "safi", label: "Safi", lat: 32.3, lon: -9.24 },
    { id: "fes", label: "Fès", lat: 34.03, lon: -5.0 },
    { id: "meknes", label: "Meknès", lat: 33.9, lon: -5.55 },
    { id: "ifrane", label: "Ifrane", lat: 33.53, lon: -5.11 },
    { id: "tanger", label: "Tanger", lat: 35.76, lon: -5.83 },
    { id: "tetouan", label: "Tétouan", lat: 35.57, lon: -5.37 },
    { id: "al-hoceima", label: "Al Hoceïma", lat: 35.25, lon: -3.93 },
    { id: "oujda", label: "Oujda", lat: 34.68, lon: -1.91 },
    { id: "nador", label: "Nador", lat: 35.17, lon: -2.93 },
    { id: "beni-mellal", label: "Béni Mellal", lat: 32.34, lon: -6.35 },
    { id: "khouribga", label: "Khouribga", lat: 32.88, lon: -6.91 },
    { id: "ouarzazate", label: "Ouarzazate", lat: 30.92, lon: -6.89 },
    { id: "errachidia", label: "Errachidia", lat: 31.93, lon: -4.42 },
    { id: "laayoune", label: "Laâyoune", lat: 27.15, lon: -13.2 },
    { id: "dakhla", label: "Dakhla", lat: 23.68, lon: -15.96 },
  ],
  hub: { lon: -7.59, lat: 33.57 },
  title: "Carte des villes livrées au Maroc",
  caption: "villes desservies depuis Casablanca",
};

export const countryMaps: Record<BrandId, CountryMapData> = { dz: algeria, ma: morocco };
