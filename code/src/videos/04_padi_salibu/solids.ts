// Solids 04_padi_salibu — [x0, x1, y0, y1, z0, z1, nama].
// Aturan gates: tidak ada orang yang (x,z)-nya masuk kotak (+ margin 0,16 m) dan tidak ada kotak di antara
// kamera (z 9-12) dan wajah subjek. Orang berjalan di pematang z=4; papan/karung di z <= 3,5; tunggul sabit di z 4,4, rendah 0,25 m (di luar jalur Darto).
type Box = [number, number, number, number, number, number, string];
const B = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, n: string): Box => [x0, x1, y0, y1, z0, z1, n];
export const SOLIDS: Box[] = [
  B(-10.2, -7.8, 0, 2.6, -7, -5, 'gubuk'),
  B(1.9, 4.1, 0, 1.9, 2.4, 2.6, 'papan panen'),
  B(6.7, 9.3, 0, 2.0, 1.4, 1.6, 'papan ilustrasi'),
  B(-7.2, -4.8, 0, 0.9, 2.9, 3.5, 'karung A'),
  B(9.8, 12.2, 0, 0.9, 2.9, 3.5, 'karung C'),
  B(-2.15, -1.95, 0, 0.15, 4.3, 4.5, 'tonggak sabit'),   // v1.6: tunggul z 4.4 (jarak 0,3 m dari jalur Darto z=4), tinggi 0,15 m di bawah tepi bawah frame ECU
  B(-16.2, -15.8, 0, 4, -4.2, -3.8, 'palem barat'),
  B(15.8, 16.2, 0, 4, -4.2, -3.8, 'palem timur'),
  B(12.8, 13.2, 0, 4, -6.2, -5.8, 'palem gubuk'),
];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
/** gate waivers: none in v1 — setiap HARD harus 0 sebelum render */
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
