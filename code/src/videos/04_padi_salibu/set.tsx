// Set 04_padi_salibu — SawahWorld dari kit swamp (Ground/Swamp/Palm/Tag) + geometri kustom:
// 3 petak sawah (A padi tinggi hijau, B tunggul + tunas, C padi menguning), pematang, gubuk, papan PANEN,
// papan ILUSTRASI 3 langkah, karung, tonggak sabit, riak air, kilau embun. BUKAN KampungWorld/PosParkir 03.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useSwamp, Ground, Swamp, Palm, Tag, type SwampMats} from '../../engine/kits/swamp/swamp';
import {lookToon} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};   // suara belum ada (VOICE_PLACEHOLDER)
export const useSetData = () => ({swamp: useSwamp()});
type P = {d: ReturnType<typeof useSetData>; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const t = cl(x); return t * t * (3 - 2 * t); };
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';

// tekstur papan 2048 px (tajam di ECU) — pola sama dengan textTex kit swamp, resolusi lebih tinggi
const boardTex = (draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w = 2048, h = 1300) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!, w, h);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
};
const panenTex = () => boardTex((g, w, h) => {
  g.fillStyle = '#f4ead6'; g.fillRect(0, 0, w, h); g.lineWidth = 22; g.strokeStyle = INK; g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 170px ${FONT}`;
  g.fillText('PANEN', w / 2, 150);
  g.textAlign = 'left'; g.font = `900 92px ${FONT}`;
  g.fillStyle = '#3a9a4a'; g.fillRect(120, 300, w - 240, 150); g.fillStyle = '#f4ead6'; g.fillText('PANEN 1 · 10 KARUNG', 160, 375);
  g.fillStyle = '#7ed321'; g.fillRect(120, 620, (w - 240) * 0.6, 150); g.fillStyle = INK; g.fillText('PANEN 2 · 6 KARUNG', 160, 695);
  g.font = `900 76px ${FONT}`; g.fillStyle = '#7a5a32'; g.textAlign = 'center';
  g.fillText('PANEN KE-2 = 60% PANEN KE-1', w / 2, 1020);   // v1.9: dipendekkan — teks lama terpotong di kedua tepi papan
  g.font = `900 64px ${FONT}`; g.fillText('(TANPA TANAM ULANG)', w / 2, 1140);
});
const ilustrasiTex = () => boardTex((g, w, h) => {
  g.fillStyle = '#f4ead6'; g.fillRect(0, 0, w, h); g.lineWidth = 22; g.strokeStyle = INK; g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 150px ${FONT}`;
  g.fillText('SALIBU: 3 LANGKAH', w / 2, 140);
  const col = [w * 0.18, w * 0.5, w * 0.82];
  // 1: batang tegak + garis potong merah
  g.fillStyle = '#3a9a4a'; g.fillRect(col[0] - 30, 320, 60, 420); g.fillStyle = '#c8372a'; g.fillRect(col[0] - 110, 520, 220, 26);
  g.fillStyle = INK; g.font = `900 84px ${FONT}`; g.fillText('1 · POTONG', col[0], 850); g.fillText('20 CM', col[0], 950);
  // 2: tunggul + 3 tunas
  g.fillStyle = '#7a5a32'; g.fillRect(col[1] - 90, 560, 180, 180);
  g.fillStyle = '#7ed321'; for (const dx of [-70, 0, 70]) { g.beginPath(); g.moveTo(col[1] + dx, 560); g.lineTo(col[1] + dx - 26, 380); g.lineTo(col[1] + dx + 26, 380); g.closePath(); g.fill(); }
  g.fillStyle = INK; g.fillText('2 · TUNAS', col[1], 850); g.fillText('DARI RUAS', col[1], 950);
  // 3: padi menguning + karung
  g.fillStyle = '#d8b83a'; for (const dx of [-80, 0, 80]) g.fillRect(col[2] + dx - 26, 340, 52, 400);
  g.fillStyle = '#e8dcc0'; g.beginPath(); g.arc(col[2], 760, 70, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.fillText('3 · PANEN', col[2], 900); g.fillText('LAGI', col[2], 1000);
  g.font = `900 110px ${FONT}`; g.fillStyle = '#c8372a';
  g.fillText('→', (col[0] + col[1]) / 2, 560); g.fillText('→', (col[1] + col[2]) / 2, 560);
}, 2048, 1180);

// instanced mesh: rumpun padi / tunggul / tunas (satu draw call per petak)
const instanced = (geo: THREE.BufferGeometry, mat: THREE.Material, items: {p: [number, number, number]; s: [number, number, number]; ry: number}[]) => {
  const im = new THREE.InstancedMesh(geo, mat, items.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  items.forEach((it, i) => { e.set(0, it.ry, 0); q.setFromEuler(e); v.set(...it.p); sc.set(...it.s); m4.compose(v, q, sc); im.setMatrixAt(i, m4); });
  im.instanceMatrix.needsUpdate = true; return im;
};
const gridItems = (x0: number, x1: number, z0: number, z1: number, nx: number, nz: number, y: number, s: (i: number) => [number, number, number]) => {
  const out: {p: [number, number, number]; s: [number, number, number]; ry: number}[] = [];
  for (let ix = 0; ix < nx; ix++) for (let iz = 0; iz < nz; iz++) {
    const i = ix * nz + iz, jx = (rnd(i * 3 + 1) - 0.5) * 0.2, jz = (rnd(i * 7 + 2) - 0.5) * 0.2;
    out.push({p: [x0 + (ix + 0.5) * ((x1 - x0) / nx) + jx, y, z0 + (iz + 0.5) * ((z1 - z0) / nz) + jz], s: s(i), ry: rnd(i * 5 + 3) * Math.PI});
  }
  return out;
};

export const SetBefore: React.FC<P> = ({d, f}) => {
  const s = shotAt(f), m: SwampMats = d.swamp, u = s.t, n = s.name;
  const mats = useMemo(() => ({
    paddy: lookToon({color: '#3a9a4a'}),
    paddyY: lookToon({color: '#d8b83a'}),
    sprout: lookToon({color: '#7ed321'}),
    stubble: lookToon({color: '#8a7a4a'}),
    water: new THREE.MeshBasicMaterial({color: '#6fb3d8', transparent: true, opacity: 0.75}),
    ripple: new THREE.MeshBasicMaterial({color: '#e8f0e0', transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false}),
    sack: lookToon({color: '#dcc9a0'}),
    wood: lookToon({color: '#8a5a32'}),
    woodDark: lookToon({color: '#5a3d24'}),   // v1.2: kayu sabit lebih gelap/dingin — #8a5a32 meledak oranye di bawah matahari + toon
    straw: lookToon({color: '#c8a23a'}),
    steel: lookToon({color: '#7e858d'}, 1),
    dew: new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.9}),
  }), []);
  const panen = useMemo(panenTex, []), ilustrasi = useMemo(ilustrasiTex, []);
  const tuftsA = useMemo(() => instanced(new THREE.ConeGeometry(0.12, 0.7, 6), mats.paddy,
    gridItems(-14, -4, -9, 1, 20, 20, 0.35, (i) => [1, 0.9 + rnd(i) * 0.25, 1])), [mats]);
  const tuftsC = useMemo(() => instanced(new THREE.ConeGeometry(0.12, 0.7, 6), mats.paddyY,
    gridItems(6, 16, -9, 1, 20, 20, 0.35, (i) => [1, 0.9 + rnd(i + 50) * 0.25, 1])), [mats]);
  const stubble = useMemo(() => instanced(new THREE.CylinderGeometry(0.07, 0.09, 0.15, 8), mats.stubble,
    gridItems(-3, 5, -9, 1, 12, 12, 0.075, (i) => [1, 0.9 + rnd(i + 90) * 0.2, 1])), [mats]);
  const sprouts = useMemo(() => instanced(new THREE.ConeGeometry(0.12, 0.55, 6), mats.sprout,   // v1.8: tunas 0.55 m, y 0.15 — ECU harus membaca tunas, bukan air
    gridItems(-3, 5, -9, 1, 10, 10, 0.15, (i) => [1, 0.8 + rnd(i + 130) * 0.4, 1])), [mats]);
  const sacksA = useMemo(() => Array.from({length: 10}, (_, i) => [-6.9 + (i % 5) * 0.48, 0.2, i < 5 ? 3.05 : 3.35] as [number, number, number]), []);
  const sacksC = useMemo(() => Array.from({length: 6}, (_, i) => [10.4 + (i % 3) * 0.5, 0.2, i < 3 ? 3.05 : 3.35] as [number, number, number]), []);
  const dew = useMemo(() => Array.from({length: 24}, (_, i) => [-13.5 + rnd(i * 11) * 9, 0.88, -8.5 + rnd(i * 13 + 4) * 9] as [number, number, number]), []);
  // tunas "pop": tumbuh di shot tunas, setengah di shot sawah, penuh di shot panen
  const pop = n === 'tunas' ? sm((u - 0.05) / 0.25) : n === 'panen' ? 1 : 0.5;   // v1.8: pop lebih cepat — penuh di u 0.3 (bukan 0.5), ECU di f750 sudah ~0.6
  const ripples = n === 'tunas' || n === 'panen';
  return (<>
    <Ground m={m} p={[0, 0, 1]} w={44} d={30} col="grass" />
    {/* pematang (jalan tanah, top y 0.02) */}
    <mesh material={m.mud} position={[1, -0.01, 4]} scale={[32, 0.06, 1.6]}><boxGeometry args={[1, 1, 1]} /></mesh>
    {/* petak A: padi tinggi hijau + air + embun */}
    <mesh material={m.mud} position={[-9, 0.01, -4]} scale={[10, 0.04, 10]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.water} rotation={[-Math.PI / 2, 0, 0]} position={[-9, 0.035, -4]}><planeGeometry args={[10, 10]} /></mesh>
    <primitive object={tuftsA} />
    {n === 'sawah' && dew.map((p, i) => <mesh key={i} material={mats.dew} position={p}><sphereGeometry args={[0.025, 8, 6]} /></mesh>)}
    {/* petak B: tunggul + tunas + air + riak */}
    <mesh material={m.mud} position={[1, 0.01, -4]} scale={[8, 0.04, 10]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.water} rotation={[-Math.PI / 2, 0, 0]} position={[1, 0.035, -4]}><planeGeometry args={[8, 10]} /></mesh>
    <primitive object={stubble} />
    <group scale={[1, Math.max(pop, 0.05), 1]}><primitive object={sprouts} /></group>
    {ripples && [0, 1, 2].map((i) => { const t = (f * 0.015 + i / 3) % 1; return (
      <mesh key={i} material={mats.ripple} rotation={[-Math.PI / 2, 0, 0]} position={[1, 0.045, 0]} scale={[0.5 + t * 2.2, 0.5 + t * 2.2, 1]}>
        <ringGeometry args={[0.92, 1, 40]} /></mesh>); })}
    {/* petak C: padi menguning + air */}
    <mesh material={m.mud} position={[11, 0.01, -4]} scale={[10, 0.04, 10]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.water} rotation={[-Math.PI / 2, 0, 0]} position={[11, 0.035, -4]}><planeGeometry args={[10, 10]} /></mesh>
    <primitive object={tuftsC} />
    {/* rumpun bambu/ilalang di tepi jauh */}
    <Swamp m={m} p={[0, 0, -9.5]} w={34} d={2} f={f} seed={7} />
    <Palm m={m} p={[-16, 0, -4]} h={5} /><Palm m={m} p={[16, 0, -4]} h={5} /><Palm m={m} p={[13, 0, -6]} h={5} />
    {/* gubuk kecil */}
    <mesh material={mats.wood} position={[-9, 0.75, -6]} scale={[2.4, 1.5, 2]} castShadow><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.straw} position={[-9, 2.05, -6]} rotation={[0, Math.PI / 4, 0]} scale={[1.6, 1.1, 1.4]} castShadow><coneGeometry args={[1.4, 1, 4]} /></mesh>
    <mesh material={m.concreteD} position={[-9, 0.55, -4.99]} scale={[0.7, 1.1, 0.02]}><boxGeometry args={[1, 1, 1]} /></mesh>
    {/* papan PANEN 1/2 (kanvas 2048) + tiang */}
    <mesh material={mats.wood} position={[2.2, 0.6, 2.38]} scale={[0.1, 1.2, 0.1]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.wood} position={[3.8, 0.6, 2.38]} scale={[0.1, 1.2, 0.1]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.wood} position={[3, 1.1, 2.48]} scale={[2.3, 1.5, 0.06]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh position={[3, 1.1, 2.52]}><planeGeometry args={[2.2, 1.4]} /><meshBasicMaterial map={panen} /></mesh>
    {/* papan ILUSTRASI 3 langkah + tiang + tag */}
    <mesh material={mats.wood} position={[7, 0.7, 1.38]} scale={[0.1, 1.4, 0.1]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.wood} position={[9, 0.7, 1.38]} scale={[0.1, 1.4, 0.1]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh material={mats.wood} position={[8, 1.2, 1.48]} scale={[2.7, 1.6, 0.06]}><boxGeometry args={[1, 1, 1]} /></mesh>
    <mesh position={[8, 1.2, 1.52]}><planeGeometry args={[2.6, 1.5]} /><meshBasicMaterial map={ilustrasi} /></mesh>
    <Tag p={[8, 2.35, 1.6]} text="ILUSTRASI" w={1.0} h={0.26} />
    {/* karung padi: 10 di petak A, 6 di petak C */}
    {sacksA.map((p, i) => <mesh key={'a' + i} material={mats.sack} position={p} scale={[0.26, 0.19, 0.22]} castShadow><sphereGeometry args={[1, 12, 8]} /></mesh>)}
    {sacksC.map((p, i) => <mesh key={'c' + i} material={mats.sack} position={p} scale={[0.26, 0.19, 0.22]} castShadow><sphereGeometry args={[1, 12, 8]} /></mesh>)}
    {/* sabit (benda penyebab) — v1.5: tiang+gagang DIHAPUS (tiang bikin solid menabrak anchor/jalur Darto + kayu oranye di ECU); bilah bertumpu pada tunggul pendek di bawah frame ECU */}
    <mesh material={mats.woodDark} position={[-2.05, 0.075, 4.4]} scale={[0.09, 0.15, 0.09]}><cylinderGeometry args={[1, 1, 1, 8]} /></mesh>
    <mesh material={mats.steel} position={[-2.0, 1.05, 4.35]} rotation={[0.3, 0, -0.6]}><torusGeometry args={[0.32, 0.045, 8, 20, Math.PI * 1.1]} /></mesh>
  </>);
};
export const SetAfter: React.FC<P> = () => null;
