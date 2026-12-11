// Staging 05_dua_tukang_cukur — 13 shot MIXED, trotoar depan BARBER SHOP (kit downtown).
// Waktu kata (detik, dari timeline.ts): hook 0.15-2.99 | beni 2.99-8.37 | jono 8.37-14.11 | sinta 14.11-19.49
// | ejek 19.49-24.59 | cermin 24.59-30.73 | sendiri 30.73-33.83 | saling 33.83-35.73 | rapi 35.73-39.23
// | acak 39.23-43.13 | ternyata 43.13-47.57 | batasan 47.57-55.71 | penutup 55.71-61.75.
// Frame lokal = (detik - awal shot) * 30. Jarak antar orang dijaga >= 0,6 m (gates LOGIC PP: 0,4 m).
// Posisi rumah: Beni (-19.0, 6.1) di kursi Beni, Jono (-16.3, 6.1) di kursi Jono; jalur jalan Sinta z=6.9
// (papan harga memaksa z > 6,61; lampu kit x -15,75 z 7,78-8,02 dihindari).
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
    case 'hook': {
      P.push({who: 'ck_beni', p: [-19.0, 0, 6.1], ...seq(lf, [[0, 'present', 'smug']]), gaze: 'cam'});
      P.push({who: 'ck_jono', p: [-16.3, 0, 6.1], ...seq(lf, [[0, 'present', 'smug']]), gaze: 'cam'});
      break; }
    case 'beni': {
      P.push({who: 'ck_beni', p: [-19.0, 0, 6.1], ...seq(lf, [[0, 'present', 'smug'], [W('beni', 'tapi'), 'point', 'smug']]), gaze: 'cam'});
      P.push({who: 'ck_jono', p: [-16.3, 0, 6.1], ...seq(lf, [[0, 'idle', 'neutral']])});
      break; }
    case 'jono': {
      P.push({who: 'ck_jono', p: [-16.3, 0, 6.1], ...seq(lf, [[0, 'present', 'smug'], [W('jono', 'tapi'), 'point', 'smug']]), gaze: 'cam'});
      P.push({who: 'ck_beni', p: [-19.0, 0, 6.1], ...seq(lf, [[0, 'idle', 'neutral']])});
      break; }
    case 'sinta': {
      // Sinta berjalan dari timur (x -8) ke depan toko (x -14.3), tiba lf 140 (kata "rambut." ~18,8 dtk)
      const sx = -8 - 6.3 * ease(lf / 140);
      P.push({who: 'ck_sinta', p: [sx, 0, 6.9], ...seq(lf, [[0, 'walk', 'worried'], [140, 'idle', 'worried']]), gaze: 'cam'});
      P.push({who: 'ck_beni', p: [-19.0, 0, 6.1], ...seq(lf, [[0, 'idle', 'neutral']])});
      P.push({who: 'ck_jono', p: [-16.3, 0, 6.1], ...seq(lf, [[0, 'idle', 'neutral']])});
      break; }
    case 'ejek': {
      // warga antre di timur (x -11,3/-10,5: mailbox -12,5 lolos dari ray kamera; ejek0 az +12)
      P.push({who: 'pekerja', p: [-11.3, 0, 6.9], ...seq(lf, [[0, 'bounce', 'grin'], [W('ejek', 'Jangan'), 'idle', 'smirk']])});
      P.push({who: 'pekerja2', p: [-10.5, 0, 6.7], ...seq(lf, [[0, 'bounce', 'grin'], [W('ejek', 'Jangan'), 'idle', 'smirk']])});
      P.push({who: 'ck_sinta', p: [-14.3, 0, 6.9], ...seq(lf, [[0, 'idle', 'worried'], [W('ejek', 'Jangan'), 'think', 'worried']]), gaze: [-10.9, 1, 6.8]});
      P.push({who: 'ck_beni', p: [-19.0, 0, 6.1], ...seq(lf, [[0, 'idle', 'neutral']])});
      P.push({who: 'ck_jono', p: [-16.3, 0, 6.1], ...seq(lf, [[0, 'idle', 'neutral']])});
      break; }
    case 'cermin': {
      // MS Sinta menatap cermin dulu; lf 85-115 ia menyingkir ke barat (-19,4, 6,3) supaya ECU cermin
      // bersih dari FGBLOCK (v1.0: Sinta di tengah frame ECU menutupi cermin 19%). Beni menunggu di
      // ujung barat (-20,2, 6,3), di luar frame ECU (frame x -18,1..-16,5) — gunting ikut di BENI_HOME.
      const u = ease((lf - 85) / 30), sx = -17.3 - 2.1 * u, sz = 5.8 + 0.5 * u;
      P.push({who: 'ck_sinta', p: [sx, 0, sz], ...seq(lf, [[0, 'think', 'surprised'], [85, 'walk', 'surprised'], [115, 'idle', 'surprised']]), gaze: [-17.3, 1.2, 4.5]});
      P.push({who: 'ck_beni', p: [-20.2, 0, 6.3], ...seq(lf, [[0, 'present', 'smug']]), gaze: [-17.3, 1, 5.8]});
      break; }
    case 'sendiri': {
      // Jono merapat ke Beni (-18,0: jarak 1,0 m) — v1.0 jarak 2,7 m membuat kamera MS mundur ke z 17,1
      // (di dalam far car). MCU fov 44 kini menaruh kamera ~z 10,5.
      P.push({who: 'ck_beni', p: [-19.0, 0, 6.1], ...seq(lf, [[0, 'cross', 'neutral']]), gaze: [-18.0, 1, 6.1]});
      P.push({who: 'ck_jono', p: [-18.0, 0, 6.1], ...seq(lf, [[0, 'cross', 'neutral']]), gaze: [-19.0, 1, 6.1]});
      break; }
    case 'saling': {
      P.push({who: 'ck_beni', p: [-19.0, 0, 6.1], ...seq(lf, [[0, 'point', 'surprised']]), gaze: [-18.0, 1, 6.1]});
      P.push({who: 'ck_jono', p: [-18.0, 0, 6.1], ...seq(lf, [[0, 'point', 'surprised']]), gaze: [-19.0, 1, 6.1]});
      break; }
    case 'rapi': {
      P.push({who: 'ck_beni', p: [-19.0, 0, 6.1], ...seq(lf, [[0, 'present', 'proud']]), gaze: 'cam'});
      P.push({who: 'ck_jono', p: [-16.3, 0, 6.1], ...seq(lf, [[0, 'point', 'proud']]), gaze: [-19.0, 1, 6.1]});
      break; }
    case 'acak': {
      P.push({who: 'ck_jono', p: [-16.3, 0, 6.1], ...seq(lf, [[0, 'present', 'proud']]), gaze: 'cam'});
      P.push({who: 'ck_beni', p: [-19.0, 0, 6.1], ...seq(lf, [[0, 'point', 'proud']]), gaze: [-16.3, 1, 6.1]});
      break; }
    case 'ternyata': {
      // Berdua merapat di barat papan ILUSTRASI (Beni -17,2 / Jono -16,0, jarak 1,5 m) — v1.0 jarak 3,7 m
      // membuat kamera MS mundur ke z ~20 (di belakang far car, wajah tertutup mobil). MS fov 46 kini ~z 12,9.
      P.push({who: 'ck_beni', p: [-17.2, 0, 6.1], ...seq(lf, [[0, 'present', 'happy']]), gaze: 'cam'});
      P.push({who: 'ck_jono', p: [-16.0, 0, 6.9], ...seq(lf, [[0, 'present', 'happy']]), gaze: 'cam'});
      break; }
    case 'batasan': {
      // v1.3: kembali ke posisi v1.1 (Beni -16,6 / Jono -12,9) — v1.2 Beni di timur (-13,1) membuat kamera MS
      // masuk far car (z 16,1) + sinar ke Beni tertutup near car (-13). Perbaikan tiang lampu kini lewat
      // KAMERA, bukan posisi: MCU Beni (dekat, z 8,6 — di luar jangkauan near car) lalu ECU papan.
      P.push({who: 'ck_beni', p: [-16.6, 0, 6.1], ...seq(lf, [[0, 'point', 'neutral']]), gaze: [-15.18, 1.2, 4.55]});
      P.push({who: 'ck_jono', p: [-12.9, 0, 6.9], ...seq(lf, [[0, 'idle', 'happy']])});
      break; }
    case 'penutup': {
      // Sinta DUDUK di kursi Jono; Jono di belakang kirinya; Beni di kursinya; warga antre di timur
      P.push({who: 'ck_sinta', p: [-16.3, 0, 5.3], sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: 'cam'});
      P.push({who: 'ck_jono', p: [-17.4, 0, 5.6], ...seq(lf, [[0, 'present', 'happy']]), gaze: 'cam'});
      P.push({who: 'ck_beni', p: [-19.0, 0, 6.1], ...seq(lf, [[0, 'present', 'proud']]), gaze: 'cam'});
      P.push({who: 'pekerja', p: [-11.3, 0, 6.9], ...seq(lf, [[0, 'idle', 'happy']])});
      P.push({who: 'pekerja2', p: [-10.5, 0, 6.7], ...seq(lf, [[0, 'idle', 'happy']])});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 10 + f / 30 / 120, nStoryCars: 0};
}
