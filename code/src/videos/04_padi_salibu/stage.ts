// Staging 04_padi_salibu — 3 shot continuous, pematang z=4, petak di belakang (z -9..1), kamera z 9-12.
// Waktu kata (detik, dari timeline.ts): sawah 0.15-22.03 | tunas 22.03-37.47 | panen 37.47-55.75.
// Frame lokal = (detik - awal shot) * 30. Jarak antar orang dijaga >= 0,5 m (gates LOGIC PP: 0,4 m).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => { const t = cl(x); return t * t * (3 - 2 * t); };

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'sawah': {
      // Darto berjalan dari petak A (x -6) ke tonggak sabit (x -1), tiba lf 509 (kata "Darto" 17.13 dtk)
      const dx = -6 + 5 * ease(lf / 509);
      P.push({who: 'slb_darto', p: [dx, 0, 4], ...seq(lf, [[0, 'walk', 'neutral'], [W('sawah', 'Namanya'), 'present', 'smug'], [509, 'point', 'smug']]), gaze: 'cam'});
      // Lurah masuk dari timur (x 8) membawa warga, berhenti x 3.5 pada lf 265 (kata "Lurah" 8.99 dtk)
      const lx = 8 - 4.5 * ease(lf / 265);
      P.push({who: 'slb_lurah', p: [lx, 0, 4], ...seq(lf, [[0, 'walk', 'worried'], [265, 'cross', 'worried'], [566, 'idle', 'surprised']])});
      // warga latar (tanpa nama): satu di timur bersama Lurah — warga barat DIHAPUS v1.1
      // (posisinya selalu jatuh di bidang samping kamera MS/ECU -> FGBLOCK palsu checker)
      P.push({who: 'pekerja2', p: [7.5, 0, 7], ...seq(lf, [[0, 'idle', 'smirk'], [395, 'bounce', 'grin'], [509, 'idle', 'surprised']])});
      break; }
    case 'tunas': {
      // Darto menunjuk tunas di petak B; Sari berjalan dari x 3.2 ke 1.8 (tiba lf 167, kata "Sari" 27.61 dtk)
      P.push({who: 'slb_darto', p: [0.5, 0, 4], ...seq(lf, [[0, 'point', 'surprised'], [W('tunas', 'Sari'), 'idle', 'happy']]), gaze: [1, 0.3, 0]});
      const sx = 3.2 - 1.8 * ease(lf / 167);   // v1.9b: Sari berhenti x 1.4 — bersih dari papan (tepi 1.85) tapi cukup jauh dari Darto agar MCU Sari tidak memotong wajah Darto
      P.push({who: 'slb_sari', p: [sx, 0, 4.2], ...seq(lf, [[0, 'walk', 'worried'], [167, 'think', 'worried'], [296, 'idle', 'happy']]), gaze: [1, 0.3, 0]});
      P.push({who: 'slb_lurah', p: [5.4, 0, 5.0], ...seq(lf, [[0, 'idle', 'worried'], [296, 'idle', 'surprised']])});
      break; }
    case 'panen': {
      // Darto di papan ILUSTRASI (x 8); Sari di sampingnya; Lurah di dekat 6 karung (x 11)
      P.push({who: 'slb_darto', p: [6.2, 0, 4], ...seq(lf, [[0, 'point', 'neutral'], [W('panen', 'Dua'), 'present', 'proud']]), gaze: [8, 1.2, 1.5]});
      P.push({who: 'slb_sari', p: [9.5, 0, 4.3], ...seq(lf, [[0, 'idle', 'happy'], [W('panen', 'Dua'), 'cheer', 'happy']])});
      P.push({who: 'slb_lurah', p: [11, 0, 4.2], ...seq(lf, [[0, 'idle', 'surprised'], [W('panen', 'Lurah'), 'present', 'happy']])});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 7 + f / 30 / 120, nStoryCars: 0};
}
