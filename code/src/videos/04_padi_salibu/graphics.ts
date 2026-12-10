// Grafik 2D overlay — 04_padi_salibu (skin SAWAH; baru di lane ini, kit v4 tidak punya overlay).
// Semua grafik dirender di luar zona caption 66–75 % tinggi (tag di atas, bars di bawah, stamp di kanan atas).
// Waktu dalam detik nyata (dari timeline.ts, estimate 2,00 kata/dtk; final dari Whisper bila suara nyata ada).
export const SKIN = {
  bg: '#1f7a4a',      // hijau sawah tua (tag ILUSTRASI)
  fg: '#f4ead6',      // krem papan
  accent: '#7ed321',  // hijau padi muda (warna pahlawan)
  water: '#2a7fb8',   // biru air
  ink: '#241726',
  yellow: '#ffd21f',  // kuning kata kunci
};
export const HL_COLOR = '#ffd21f';
/** kata caption yang diwarnai kuning (dinormalisasi: huruf kecil, tanpa tanda baca) */
export const HIGHLIGHT = new Set([
  'panen', 'panennya', 'dipotong', 'tunas', 'tunasnya', 'enam', 'sepuluh', 'dua',
  'sekali', 'sabit', 'sabitnya', 'ruas', 'benih', 'memotong', 'menguning',
]);

export type Graphic =
  | {kind: 'tag'; text: string; t0: number; t1: number; pos: 'top-left' | 'top-center'; bg: string; fg: string}
  | {kind: 'label'; text: string; t0: number; t1: number; pos: 'top-center'}
  | {kind: 'stamp'; text: string; t0: number; t1: number}
  | {kind: 'bars'; t0: number; t1: number; rows: {label: string; frac: number; color: string}[]};

export const GRAPHICS: Graphic[] = [
  // hook: penanda fiksi (tokoh + angka karung fiktif; mekanisme salibu nyata — lihat BRIEF)
  {kind: 'tag', text: 'CERITA FIKTIF', t0: 0.15, t1: 4.49, pos: 'top-left', bg: '#241726', fg: '#f4ead6'},
  // tunas muncul: tag ILUSTRASI di atas frame
  {kind: 'tag', text: 'ILUSTRASI', t0: 22.03, t1: 27.31, pos: 'top-center', bg: '#1f7a4a', fg: '#ffffff'},
  // papan PANEN dibaca: bars 2D — PANEN 1 = 10 karung, PANEN 2 = 6 karung (60 %, rentang sumber 55–70,5 %)
  {kind: 'bars', t0: 31.89, t1: 37.17, rows: [
    {label: 'PANEN 1 · 10 KARUNG', frac: 1.0, color: '#3a9a4a'},
    {label: 'PANEN 2 · 6 KARUNG', frac: 0.6, color: '#7ed321'},
  ]},
  // penjelasan 3 langkah: tag + label 20 CM (rentang optimum ratoon 15–20 cm, sumber IRRI/SVU)
  {kind: 'tag', text: 'ILUSTRASI', t0: 37.47, t1: 43.69, pos: 'top-center', bg: '#1f7a4a', fg: '#ffffff'},
  {kind: 'label', text: '20 CM', t0: 37.47, t1: 39.47, pos: 'top-center'},
  // panen kedua: stamp 6 KARUNG
  {kind: 'stamp', text: '6 KARUNG', t0: 47.43, t1: 50.91},
];
