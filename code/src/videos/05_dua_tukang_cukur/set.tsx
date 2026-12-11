// Set 05_dua_tukang_cukur — BarberWorld dari kit downtown (Town + fasad BARBER SHOP sudah ada)
// + geometri kustom: CERMIN BESAR (properti pusat, pantulan dilukis), papan ILUSTRASI logika saling cukur,
// papan harga "2 TUKANG CUKUR / Rp15.000", 2 kursi cukur, tiang cukur, gunting/sisir/koper (properti tangan,
// aspek 38: geometri set di posisi tangan tokoh per shot — rig tidak punya hand-attach generik).
// Koordinat denah: lihat VISUALISASI.md §3. BUKAN sawah 04 / pos parkir 03.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town} from '../../engine/kits/downtown/town';
import {lookToon} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};   // suara belum ada (VOICE_PLACEHOLDER)
export const useSetData = () => ({});
type P = {d: ReturnType<typeof useSetData>; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => { const t = cl(x); return t * t * (3 - 2 * t); };
const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';

// tekstur 2048 px (tajam di ECU) — pola sama dengan textTex kit swamp, resolusi lebih tinggi
const boardTex = (draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w = 2048, h = 1300) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!, w, h);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
};
// CERMIN: kaca biru-abu + pantulan Beni DILUKIS (aspek 39 — engine tidak punya refleksi nyata)
const mirrorTex = () => boardTex((g, w, h) => {
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#e8f0f4'); gr.addColorStop(0.55, '#c3d4de'); gr.addColorStop(1, '#9fb8c6');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  // kilau diagonal
  g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.moveTo(w * 0.08, h); g.lineTo(w * 0.42, 0); g.lineTo(w * 0.58, 0); g.lineTo(w * 0.24, h); g.closePath(); g.fill();
  // pantulan Beni: kepala bulat putih + rambut belah rapi + bahu biru tua
  const cx = w * 0.62, cy = h * 0.34, r = w * 0.17;
  g.fillStyle = '#fdf9f6'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#2a1f1a'; g.beginPath(); g.arc(cx, cy - r * 0.28, r * 0.98, Math.PI * 1.02, Math.PI * 1.98); g.closePath(); g.fill();
  g.fillStyle = '#2a1f1a'; g.beginPath(); g.ellipse(cx - r * 0.45, cy - r * 0.12, r * 0.1, r * 0.16, 0.2, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(cx - r * 0.32, cy + r * 0.05, 11, 0, 7); g.fill(); g.beginPath(); g.arc(cx + r * 0.32, cy + r * 0.05, 11, 0, 7); g.fill();
  g.lineWidth = 8; g.beginPath(); g.arc(cx, cy + r * 0.32, r * 0.3, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.fillStyle = '#1e3a5f'; g.beginPath(); g.moveTo(cx - r * 1.35, h); g.lineTo(cx - r * 0.7, cy + r * 0.85); g.quadraticCurveTo(cx, cy + r * 0.6, cx + r * 0.7, cy + r * 0.85); g.lineTo(cx + r * 1.35, h); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#b2391f'; g.beginPath(); g.moveTo(cx - 26, cy + r * 0.95); g.lineTo(cx + 26, cy + r * 0.95); g.lineTo(cx, cy + r * 1.25); g.closePath(); g.fill();
  // bingkai dalam
  g.lineWidth = 26; g.strokeStyle = '#6b4a2f'; g.strokeRect(13, 13, w - 26, h - 26);
}, 1024, 1536);
const ilustrasiTex = () => boardTex((g, w, h) => {
  g.fillStyle = '#f4ead6'; g.fillRect(0, 0, w, h); g.lineWidth = 22; g.strokeStyle = INK; g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#b2391f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 150px ${FONT}`;
  g.fillText('SALING CUKUR', w / 2, 140);
  const head = (cx: number, hair: 'part' | 'messy', shirt: string) => {
    g.fillStyle = '#fdf9f6'; g.beginPath(); g.arc(cx, 520, 190, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#1e1a22'; if (hair === 'part') { g.beginPath(); g.arc(cx, 460, 185, Math.PI, 2 * Math.PI); g.closePath(); g.fill(); }
    else { for (const [dx, dy, r] of [[-110, -140, 70], [0, -190, 80], [110, -140, 70]] as const) { g.beginPath(); g.arc(cx + dx, 440 + dy, r, 0, 7); g.fill(); } }
    g.fillStyle = INK; g.beginPath(); g.arc(cx - 60, 530, 12, 0, 7); g.fill(); g.beginPath(); g.arc(cx + 60, 530, 12, 0, 7); g.fill();
    g.fillStyle = shirt; g.beginPath(); g.moveTo(cx - 240, 1080); g.lineTo(cx - 130, 720); g.quadraticCurveTo(cx, 700, cx + 130, 720); g.lineTo(cx + 240, 1080); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  };
  head(w * 0.24, 'part', '#1e3a5f');    // Beni (kiri): rambut belah + biru tua
  head(w * 0.76, 'messy', '#b2391f');   // Jono (kanan): rambut acak + merah bata
  // panah silang: Beni -> Jono (atas), Jono -> Beni (bawah)
  g.fillStyle = '#1e3a5f'; g.fillRect(w * 0.4, 380, w * 0.2, 34);
  g.beginPath(); g.moveTo(w * 0.62, 340); g.lineTo(w * 0.62, 454); g.lineTo(w * 0.68, 397); g.closePath(); g.fill();
  g.fillStyle = '#b2391f'; g.fillRect(w * 0.4, 660, w * 0.2, 34);
  g.beginPath(); g.moveTo(w * 0.38, 620); g.lineTo(w * 0.38, 734); g.lineTo(w * 0.32, 677); g.closePath(); g.fill();
  // v1.2: teks dipindah ke bawah gambar (dulu y 1080/1190 menimpa baju tokoh, kontras rendah) — gambar
  // dikecilkan 40 px ke atas supaya dua baris muat di latar krem
  g.fillStyle = INK; g.font = `900 80px ${FONT}`; g.textAlign = 'center';
  g.fillText('RAPI = HASIL JONO', w / 2, 1150);
  g.fillText('ACAK = HASIL BENI', w / 2, 1240);
}, 2048, 1300);
const hargaTex = () => boardTex((g, w, h) => {
  g.fillStyle = '#f4ead6'; g.fillRect(0, 0, w, h); g.lineWidth = 22; g.strokeStyle = INK; g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 168px ${FONT}`;
  g.fillText('2 TUKANG CUKUR', w / 2, 220);
  g.fillStyle = '#b2391f'; g.font = `900 250px ${FONT}`;
  g.fillText('Rp15.000', w / 2, 560);
  g.fillStyle = INK; g.font = `900 110px ${FONT}`;
  g.fillText('SEKALI CUKUR', w / 2, 880);
  g.fillStyle = '#1e3a5f'; g.font = `900 84px ${FONT}`;
  g.fillText('— ANTRI DI JONO —', w / 2, 1050);
}, 2048, 1200);

// posisi rumah tokoh per shot (cermin dari stage.ts — dipakai untuk menaruh gunting/sisir di tangan)
const BENI_HOME: Record<string, [number, number]> = {hook: [-19, 6.1], beni: [-19, 6.1], jono: [-19, 6.1], sinta: [-19, 6.1], ejek: [-19, 6.1], cermin: [-20.2, 6.3], sendiri: [-19, 6.1], saling: [-19, 6.1], rapi: [-19, 6.1], acak: [-19, 6.1], ternyata: [-17.2, 6.1], batasan: [-16.6, 6.1], penutup: [-19, 6.1]};
const JONO_HOME: Record<string, [number, number]> = {hook: [-16.3, 6.1], beni: [-16.3, 6.1], jono: [-16.3, 6.1], sinta: [-16.3, 6.1], ejek: [-16.3, 6.1], sendiri: [-18.0, 6.1], saling: [-18.0, 6.1], rapi: [-16.3, 6.1], acak: [-16.3, 6.1], ternyata: [-16.0, 6.9], batasan: [-12.9, 6.9], penutup: [-17.4, 5.6]};
const GUNTING_HAND = new Set(['beni', 'cermin', 'saling', 'rapi', 'ternyata', 'batasan', 'penutup']);
const SISIR_HAND = new Set(['jono', 'saling', 'acak', 'ternyata', 'penutup']);

export const SetBefore: React.FC<P> = ({f, tod}) => {
  const s = shotAt(f), n = s.name, lf = s.lf;
  const mats = useMemo(() => ({
    wood: lookToon({color: '#6b4a2f'}),
    woodDark: lookToon({color: '#4a3220'}),
    navy: lookToon({color: '#1e3a5f'}),
    brick: lookToon({color: '#b2391f'}),
    steel: lookToon({color: '#7e858d'}, 1),
    black: lookToon({color: '#1e1a22'}),
    cream: lookToon({color: '#f4ead6'}),
    leather: lookToon({color: '#5a3a22'}),
    red: lookToon({color: '#c8432a'}),
    white: lookToon({color: '#fbf3e0'}),
  }), []);
  const mirror = useMemo(mirrorTex, []), ilustrasi = useMemo(ilustrasiTex, []), harga = useMemo(hargaTex, []);
  // gunting di tangan Beni (present/point) atau istirahat di kursi Beni
  const [bx, bz] = BENI_HOME[n] ?? [-19, 6.1];
  const guntingHand = GUNTING_HAND.has(n);
  const guntingP: [number, number, number] = guntingHand ? [bx - 0.28, 0.95, bz + 0.35] : [-19.0, 0.58, 5.3];
  // sisir di tangan Jono (present/point) atau istirahat di kursi Jono
  const jh = JONO_HOME[n];
  const sisirHand = SISIR_HAND.has(n) && !!jh;
  const sisirP: [number, number, number] = sisirHand && jh ? [jh[0] + 0.28, 0.95, jh[1] + 0.35] : [-16.3, 0.58, 5.3];
  // koper Sinta: mengikuti jalannya di shot sinta (x -8 -> -14.3, lf 140), istirahat di (-13.75, 6.9) sesudahnya, belum ada sebelumnya
  const sx = -8 - 6.3 * ease(lf / 140);
  const koperShow = n !== 'hook' && n !== 'beni' && n !== 'jono';
  const koperP: [number, number, number] = n === 'sinta' ? [sx + 0.55, 0, 6.9] : [-13.75, 0, 6.9];
  const chair = (cx: number, cz: number, col: THREE.Material) => (<group key={cx + ':' + cz}>
    <mesh material={col} position={[cx, 0.5, cz]} scale={[0.55, 0.1, 0.55]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={col} position={[cx, 0.9, cz - 0.24]} scale={[0.55, 0.7, 0.08]}><boxGeometry args={[1, 1, 1]} /></mesh>
    {[[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].map(([dx, dz], i) => (
      <mesh key={i} material={mats.woodDark} position={[cx + dx, 0.22, cz + dz]} scale={[0.06, 0.44, 0.06]}><boxGeometry args={[1, 1, 1]} /></mesh>))}
    <mesh material={mats.woodDark} position={[cx, 0.15, cz + 0.3]} scale={[0.4, 0.04, 0.15]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.woodDark} position={[cx - 0.28, 0.68, cz]} scale={[0.06, 0.04, 0.5]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.woodDark} position={[cx + 0.28, 0.68, cz]} scale={[0.06, 0.04, 0.5]}><boxGeometry args={[1, 1, 1]} /></mesh>
  </group>);
  return (<>
    <Town tod={tod} />
    {/* CERMIN BESAR ★ (x -18,05..-16,55, z 4,35..4,6, tinggi 2,1 m) + kaki */}
    <mesh material={mats.wood} position={[-18.0, 0.5, 4.42]} scale={[0.12, 1.0, 0.12]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.wood} position={[-16.6, 0.5, 4.42]} scale={[0.12, 1.0, 0.12]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.wood} position={[-17.3, 1.05, 4.48]} scale={[1.6, 2.1, 0.08]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh position={[-17.3, 1.05, 4.53]}><planeGeometry args={[1.44, 1.94]} /><meshBasicMaterial map={mirror} /></mesh>
    {/* PAPAN ILUSTRASI logika (x -16,0..-14,4, z 4,45..4,65, tinggi 1,0 m) + tiang di belakang papan.
        v1.5: papan diperkecil 2,2->1,6 (skala seragam, tinggi 1,4->1,02) + digeser ke barat -14,6->-15,18 —
        di WS v1.4 tepi kanan papan terpotong frame (teks "SALING CUKUR" terbaca "SALING CU…") dan
        az+8 saja justru menggeser papan ke timur (objek jauh bergerak searah kamera).
        Geser barat -15,30 GAGAL gates (ECU: pipi Jono masuk tepi frame, x11) — batas barat papan -15,18.
        "S" judul yang masih di belakang tiang lampu di penutup diatasi LEWAT KAMERA (sx -0,15 di kunci WS,
        bukan geser papan): kamera bergeser ke timur tanpa memutar arah pandang, tiang (dekat) bergeser
        ke barat relatif terhadap papan (jauh) sehingga "S" lepas, dan papan ikut bergeser ke barat di layar. */}
    <mesh material={mats.wood} position={[-15.88, 0.5, 4.38]} scale={[0.1, 1.0, 0.1]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.wood} position={[-14.48, 0.5, 4.38]} scale={[0.1, 1.0, 0.1]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.wood} position={[-15.18, 1.0, 4.48]} scale={[1.67, 1.16, 0.06]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh position={[-15.18, 1.0, 4.52]}><planeGeometry args={[1.6, 1.02]} /><meshBasicMaterial map={ilustrasi} /></mesh>
    {/* PAPAN HARGA (x -13,8..-12,2, z 6,15..6,45, tinggi 1,5 m) + kaki */}
    <mesh material={mats.wood} position={[-13.6, 0.5, 6.3]} scale={[0.1, 1.0, 0.1]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.wood} position={[-12.4, 0.5, 6.3]} scale={[0.1, 1.0, 0.1]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.wood} position={[-13.0, 0.85, 6.3]} scale={[1.7, 1.2, 0.06]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh position={[-13.0, 0.85, 6.34]}><planeGeometry args={[1.6, 1.1]} /><meshBasicMaterial map={harga} /></mesh>
    {/* 2 kursi cukur */}
    {chair(-19.0, 5.3, mats.navy)}
    {chair(-16.3, 5.3, mats.brick)}
    {/* tiang cukur di ujung barat fasad (x -20,3, z 4,6) */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <mesh key={i} material={i % 2 ? mats.white : mats.red} position={[-20.3, 0.35 + i * 0.22, 4.6]}><cylinderGeometry args={[0.09, 0.09, 0.22, 12]} /></mesh>))}
    <mesh material={mats.woodDark} position={[-20.3, 1.75, 4.6]}><sphereGeometry args={[0.11, 12, 8]} /></mesh>
    <mesh material={mats.woodDark} position={[-20.3, 0.2, 4.6]} scale={[0.24, 0.4, 0.24]}><boxGeometry args={[1, 1, 1]} /></mesh>
    {/* GUNTING Beni (baja): dua bilah bersilang + 2 cincin jari */}
    <group position={guntingP} rotation={[0.5, 0, 0.6]}>
      <mesh material={mats.steel} rotation={[0, 0, 0.22]} scale={[0.025, 0.3, 0.008]}><boxGeometry args={[1, 1, 1]} /></mesh>
      <mesh material={mats.steel} rotation={[0, 0, -0.22]} scale={[0.025, 0.3, 0.008]}><boxGeometry args={[1, 1, 1]} /></mesh>
      <mesh material={mats.steel} position={[-0.06, -0.17, 0]}><torusGeometry args={[0.035, 0.008, 8, 16]} /></mesh>
      <mesh material={mats.steel} position={[0.06, -0.17, 0]}><torusGeometry args={[0.035, 0.008, 8, 16]} /></mesh>
    </group>
    {/* SISIR Jono (hitam): badan + 6 gigi */}
    <group position={sisirP} rotation={[0.4, 0, -0.5]}>
      <mesh material={mats.black} scale={[0.24, 0.05, 0.015]}><boxGeometry args={[1, 1, 1]} /></mesh>
      {[-0.09, -0.054, -0.018, 0.018, 0.054, 0.09].map((dx, i) => (
        <mesh key={i} material={mats.black} position={[dx, -0.04, 0]} scale={[0.014, 0.035, 0.014]}><boxGeometry args={[1, 1, 1]} /></mesh>))}
    </group>
    {/* KOPER Sinta (coklat + pegangan) */}
    {koperShow && (<group position={koperP}>
      <mesh material={mats.leather} position={[0, 0.3, 0]} scale={[0.45, 0.6, 0.18]}><boxGeometry args={[1, 1, 1]} /></mesh>
      <mesh material={mats.woodDark} position={[0, 0.64, 0]} scale={[0.2, 0.05, 0.04]}><boxGeometry args={[1, 1, 1]} /></mesh>
      <mesh material={mats.steel} position={[0, 0.3, 0.1]} scale={[0.45, 0.04, 0.01]}><boxGeometry args={[1, 1, 1]} /></mesh>
    </group>)}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
