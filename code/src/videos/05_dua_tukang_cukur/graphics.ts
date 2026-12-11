// Grafik 2D overlay — 05_dua_tukang_cukur (skin MERAH BATA; baru untuk video ini).
// Semua grafik dirender di luar zona caption 66–75 % tinggi (tag di atas, bars di bawah, stamp di kanan atas).
// Waktu dalam detik nyata (dari timeline.ts, estimate 2,00 kata/dtk; final dari Whisper bila suara nyata ada).
// Catatan: warna stamp (hijau) dan label (kuning) bawaan overlay.tsx engine — tidak diubah (dipakai bersama 04).
export const SKIN = {
  bg: '#b2391f',      // merah bata (warna pahlawan, tag ILUSTRASI)
  fg: '#f4ead6',      // krem papan
  accent: '#1e3a5f',  // biru tua (bars Beni)
  water: '#7ec8e3',   // biru langit siang
  ink: '#241726',
  yellow: '#ffd21f',  // kuning kata kunci
};
export const HL_COLOR = '#ffd21f';
/** kata caption yang diwarnai kuning (dinormalisasi: huruf kecil, tanpa tanda baca) */
export const HIGHLIGHT = new Set([
  'dua', 'jelek', 'ramai', 'rapi', 'berantakan', 'cermin', 'saling', 'mencukur',
  'ternyata', 'jago', 'lima', 'belas', 'ribu', 'antre', 'potongannya',
]);

export type Graphic =
  | {kind: 'tag'; text: string; t0: number; t1: number; pos: 'top-left' | 'top-center'; bg: string; fg: string}
  | {kind: 'label'; text: string; t0: number; t1: number; pos: 'top-center'}
  | {kind: 'stamp'; text: string; t0: number; t1: number}
  | {kind: 'bars'; t0: number; t1: number; rows: {label: string; frac: number; color: string}[]};

export const GRAPHICS: Graphic[] = [
  // hook: penanda fiksi (tokoh + harga + kota fiktif; paradoksnya logika klasik — lihat BRIEF)
  {kind: 'tag', text: 'CERITA FIKTIF', t0: 0.15, t1: 2.99, pos: 'top-left', bg: '#241726', fg: '#f4ead6'},
  // cermin dibaca: stamp 1 CERMIN (angka jangkar #3)
  {kind: 'stamp', text: '1 CERMIN', t0: 24.59, t1: 30.43},
  // penjelasan logika saling cukur: tag + bars dua arah (angka jangkar #1: 2 tukang cukur)
  {kind: 'tag', text: 'ILUSTRASI', t0: 43.13, t1: 55.71, pos: 'top-center', bg: '#b2391f', fg: '#ffffff'},
  {kind: 'bars', t0: 43.13, t1: 47.57, rows: [
    {label: 'BENI: RAPI ← JONO', frac: 1.0, color: '#1e3a5f'},
    {label: 'JONO: ACAK ← BENI', frac: 1.0, color: '#b2391f'},
  ]},
  // penutup: label harga (angka jangkar #2: Rp15.000 — narasi "Lima belas ribu" 57.81-60.15)
  {kind: 'label', text: 'Rp15.000', t0: 57.81, t1: 60.15, pos: 'top-center'},
];
