// Kamera 04_padi_salibu — keluarga A CONTINUOUS: 3 take panjang, travel/dolly di dalam take, tanpa whip/flash.
// Kunci kamera memakai T() (waktu kata) supaya framing mendarat di kata benda yang diucapkan.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  sabit: [[-2.0, 1.05, 4.35], 0.35],   // v1.1: pusat ECU = bilah sabit (bukan tiang)
  tunas: [[1, 0.3, 0], 0.3],   // v1.7: pusat ECU = rumpun tunas (tengah 0.3 m)
  papan: [[3, 1.1, 2.5], [1.1, 0.7, 0.1]],
  ilustrasi: [[8, 1.2, 1.5], [1.3, 0.75, 0.1]],
  petakc: [[11, 0.8, -4], [5, 1.2, 5]],
  karung: [[11, 0.4, 3.2], 0.5],
  gubuk: [[-9, 1.2, -6], [1.5, 1.2, 1.2]],
};
export const TAKES: Take[] = [
  {name: 'sawah', why: 'WS sawah pagi -> travel ke Darto -> Lurah datang -> ECU sabit (benda penyebab)', keys: [
    K(R.sawah, 'slb_darto', 'WS', -10, 6, 44, {push: 1.03}),
    K(T('sawah', 'Namanya'), 'slb_darto', 'MS', -12, 4, 42, {move: 'dolly', lead: 0.25, dur: 1.0, push: 1.05}),
    K(T('sawah', 'Lurah'), ['slb_lurah', 'slb_darto'], 'MS', 8, 4, 42, {move: 'dolly', lead: 0.25, dur: 1.0, push: 1.04}),
    K(T('sawah', 'Tetangga', 2), 'pekerja2', 'MCU', -10, 3, 40, {push: 1.06}),
    K(T('sawah', 'sabitnya'), 'prop:sabit', 'ECU', 0, 20, 34, {push: 1.06, ecu: true}),
    K(T('sawah', 'Saya', 2), 'slb_darto', 'MS', -10, 4, 40, {move: 'pullpush', lead: 0.3, dur: 1.0, push: 1.05})]},
  {name: 'tunas', why: 'ECU tunas + riak -> MCU Sari menghitung -> MS papan PANEN -> ECU bar "enam"', keys: [
    K(R.tunas, 'prop:tunas', 'ECU', 0, 25, 34, {push: 1.05, ecu: true}),
    K(T('tunas', 'Sari'), 'slb_sari', 'MCU', -10, 3, 40, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.06}),
    K(T('tunas', 'Darto'), ['slb_darto', 'prop:papan'], 'MS', -8, 4, 42, {move: 'dolly', lead: 0.25, dur: 1.0, push: 1.04}),
    K(T('tunas', 'enam'), 'prop:papan', 'ECU', 0, 15, 34, {push: 1.06, ecu: true})]},
  {name: 'panen', why: 'ECU papan ILUSTRASI 3 langkah -> pull-back WS petak C menguning -> callback MS Lurah/Darto', keys: [
    K(R.panen, 'prop:ilustrasi', 'ECU', 0, 12, 34, {push: 1.05, ecu: true}),
    K(T('panen', 'Dua'), ['slb_darto', 'slb_sari', 'slb_lurah'], 'WS', -10, 6, 44, {move: 'pullpush', lead: 0.3, dur: 1.2, push: 1.04}),
    K(T('panen', 'Lurah'), ['slb_lurah', 'slb_darto'], 'MS', -12, 4, 42, {move: 'dolly', lead: 0.25, dur: 1.0, push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
