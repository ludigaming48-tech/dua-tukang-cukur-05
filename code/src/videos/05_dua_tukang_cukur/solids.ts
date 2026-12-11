// Solids 05_dua_tukang_cukur — [x0, x1, y0, y1, z0, z1, nama].
// Aturan gates: tidak ada orang yang (x,z)-nya masuk kotak (+ margin 0,16 m) dan tidak ada kotak di antara
// kamera (z 9-12) dan wajah subjek. Orang berdiri di trotoar z 5,3-6,9; cermin/papan di z <= 4,65;
// papan harga di z 6,15-6,45 (jalur jalan Sinta di z 6,9 supaya lolos).
// Kursi DIKECUALIKAN dari LOGIC_SOLIDS (Sinta DUDUK di kursi Jono di shot penutup = PS palsu bila masuk),
// tapi tetap di SOLIDS untuk OCCL/CAMIN. Koper juga DIKECUALIKAN dari LOGIC_SOLIDS (prop bergerak —
// kotak statis tidak bermakna saat koper mengikuti Sinta di shot sinta); tetap di SOLIDS (y rendah, sinar kamera lewat di atasnya).
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const B = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, n: string): Box => [x0, x1, y0, y1, z0, z1, n];
const CUSTOM: Box[] = [
  B(-18.05, -16.55, 0, 2.1, 4.35, 4.6, 'cermin'),
  B(-15.7, -13.5, 0, 2.0, 4.45, 4.65, 'papan ilustrasi'),
  B(-13.8, -12.2, 0, 1.5, 6.15, 6.45, 'papan harga'),
  B(-19.35, -18.65, 0, 0.95, 5.05, 5.55, 'kursi beni'),
  B(-16.65, -15.95, 0, 0.95, 5.05, 5.55, 'kursi jono'),
  B(-20.45, -20.15, 0, 1.8, 4.5, 4.7, 'tiang cukur'),
  B(-13.98, -13.52, 0, 0.65, 6.75, 7.05, 'koper'),
];
export const SOLIDS: Box[] = [...townSolids(), ...CUSTOM];
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...CUSTOM.filter((b) => !b[6].startsWith('kursi') && b[6] !== 'koper'),
];
/** gate waivers: none in v1 — setiap HARD harus 0 sebelum render */
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
