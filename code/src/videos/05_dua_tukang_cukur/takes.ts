// Kamera 05_dua_tukang_cukur — keluarga MIXED: 13 take, high-angle WS hook, tracking Sinta,
// ECU cermin + ECU papan ILUSTRASI, sekuens klimaks 4 take cepat (sendiri/saling/rapi/acak, semua <=4 dtk).
// Kunci kamera memakai T() (waktu kata) supaya framing mendarat di kata benda yang diucapkan.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  cermin: [[-17.3, 1.0, 4.5], [0.75, 1.05, 0.15]],
  ilustrasi: [[-15.18, 1.0, 4.55], [0.8, 0.73, 0.15]],   // v1.5: papan 1,6x1,02 di x -15,18 (dulu 2,2x1,4 di -14,6)
  papan: [[-13.0, 0.9, 6.3], [0.8, 0.75, 0.15]],
  kursiJono: [[-16.3, 0.5, 5.3], 0.6],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'WS high-angle toko cukur: fasad BARBER SHOP + cermin + Beni & Jono (hook paradoks). v1.5: az 0->8 + sx -0,15 — kamera bergeser ke timur (az: tiang lampu kit -15,75 bergeser ke barat relatif terhadap papan, lepas dari teks "SALING…"; sx: subjek duduk 0,15 NDC ke kiri, kamera bergeser timur TANPA memutar arah pandang — paralaks murni: tiang (dekat) lepas dari "S" judul di penutup, papan (jauh) ikut masuk frame). az+12 GAGAL gates (tiang menutupi wajah Jono/Sinta)', keys: [
    K(R.hook, ['ck_beni', 'ck_jono'], 'WS', 8, 20, 44, {push: 1.03, sx: -0.15, arc: 0})]},   // v1.5 arc:0 — drift az +5° + sx timur menyeret sinar ke Jono menabrak tiang lampu (gates OCCL x17 f56-88); WS hook statis, tanpa drift
  {name: 'beni', why: 'MS Beni rapi, gunting di tangan; Jono kecil di latar', keys: [
    K(R.beni, 'ck_beni', 'MS', -10, 4, 42, {push: 1.05}),
    K(T('beni', 'tapi'), 'ck_beni', 'MS', -10, 4, 42, {move: 'dolly', lead: 0.25, dur: 1.0, push: 1.05})]},
  {name: 'jono', why: 'MS Jono berantakan, sisir di tangan; Beni kecil di latar', keys: [
    K(R.jono, 'ck_jono', 'MS', -10, 4, 42, {push: 1.05}),
    K(T('jono', 'tapi'), 'ck_jono', 'MS', -10, 4, 42, {move: 'dolly', lead: 0.25, dur: 1.0, push: 1.05})]},
  {name: 'sinta', why: 'MS tracking FRONTAL: kamera di barat Sinta (az -90) — ia berjalan MENGHADAP kamera, wajah terlihat; v1.2 az 90 (timur) justru menampilkan punggungnya. Kunci 2 az -70: kamera bergeser ke barat-daya, koper di sisi timur Sinta terlihat. Mailbox kit hanya mengintip di tepi kanan.', keys: [
    K(R.sinta, 'ck_sinta', 'MS', -90, 4, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.04}),
    K(T('sinta', 'koper'), 'ck_sinta', 'MS', -70, 4, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.05})]},
  {name: 'ejek', why: 'MCU warga tertawa (ejek) -> MCU Sinta worried mendengar', keys: [
    K(R.ejek, ['pekerja', 'pekerja2'], 'MCU', 12, 3, 40, {push: 1.06}),
    K(T('ejek', 'Jangan'), 'ck_sinta', 'MCU', 12, 3, 40, {push: 1.06})]},
  {name: 'cermin', why: 'MS Sinta menatap cermin -> ECU cermin + pantulan Beni (bukti semu); Sinta menyingkir saat ECU', keys: [
    K(R.cermin, 'ck_sinta', 'MS', 0, 4, 42, {push: 1.05}),
    K(T('cermin', 'Di', 2), 'prop:cermin', 'ECU', 0, 12, 34, {push: 1.05, ecu: true})]},
  {name: 'sendiri', why: 'MCU berdua: Beni + Jono cross (klimaks 1/4)', keys: [
    K(R.sendiri, ['ck_beni', 'ck_jono'], 'MCU', 0, 4, 44, {push: 1.04})]},
  {name: 'saling', why: 'MCU berdua saling tunjuk (klimaks 2/4)', keys: [
    K(R.saling, ['ck_beni', 'ck_jono'], 'MCU', 0, 3, 44, {push: 1.06})]},
  {name: 'rapi', why: 'CU Beni rapi -> MS Jono menunjuk Beni (klimaks 3/4)', keys: [
    K(R.rapi, 'ck_beni', 'CU', -8, 4, 38, {push: 1.06}),
    K(T('rapi', 'Jono'), ['ck_jono', 'ck_beni'], 'MS', -10, 4, 42, {push: 1.04})]},
  {name: 'acak', why: 'CU Jono acak -> MS Beni menunjuk Jono (klimaks 4/4)', keys: [
    K(R.acak, 'ck_jono', 'CU', 8, 4, 38, {push: 1.06}),
    K(T('acak', 'Beni'), ['ck_beni', 'ck_jono'], 'MS', 10, 4, 42, {push: 1.04})]},
  {name: 'ternyata', why: 'ECU papan ILUSTRASI logika -> MS Beni + Jono happy (penjelasan)', keys: [
    K(R.ternyata, 'prop:ilustrasi', 'ECU', 0, 12, 34, {push: 1.05, ecu: true, arc: 0}),   // v1.5 arc:0 — drift az -5° menyeret pipi Jono ke tepi frame ECU (gates EDGE x2 f1398-1400); ECU papan statis, tanpa drift
    K(T('ternyata', 'jago'), ['ck_beni', 'ck_jono'], 'MS', 0, 4, 46, {push: 1.04})]},
  {name: 'batasan', why: 'MCU Beni menunjuk papan (tiang lampu kit di luar frame — kamera dekat z 8,6) -> ECU papan ILUSTRASI di kata "ketiga"', keys: [
    K(R.batasan, 'ck_beni', 'MCU', -10, 4, 42, {push: 1.05}),
    K(T('batasan', 'cuma', 1), 'ck_beni', 'MCU', -4, 4, 42, {move: 'arc', lead: 0.3, dur: 1.2, push: 1.02}),
    K(T('batasan', 'ketiga', 1), 'prop:ilustrasi', 'ECU', 0, 12, 34, {push: 1.05, ecu: true})]},
  {name: 'penutup', why: 'WS callback (bingkai = hook): Sinta duduk di kursi Jono + warga antre. v1.5: az 0->8 + sx -0,15 (sama seperti hook, bingkai tetap cocok) — tiang lampu lepas dari "S" judul; papan masuk penuh lewat geser+perkecil di set.tsx + paralaks sx', keys: [
    K(R.penutup, ['ck_sinta', 'ck_jono', 'ck_beni'], 'WS', 8, 6, 44, {push: 1.03, sx: -0.15}),
    K(T('penutup', 'Warga'), ['pekerja', 'pekerja2'], 'MS', 0, 4, 42, {push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
