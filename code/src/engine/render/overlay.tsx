// Overlay grafik 2D — baru di lane ini (kit v4 tidak punya overlay; dibangun untuk 04_padi_salibu).
// Dirender sebagai DOM di atas kanvas 3D, di luar zona caption 66–75 % tinggi.
// Catatan: mengimpor '@story/graphics' — hanya video yang punya graphics.ts (04) yang bisa memakai Video ini;
// engine ini salinan isolasi lane 04, jadi itu disengaja.
import React from 'react';
import {GRAPHICS, SKIN} from '@story/graphics';

export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  const t = f / 30, k = width / 1080;
  const act = GRAPHICS.filter((g) => t >= g.t0 && t <= g.t1);
  if (!act.length) return null;
  const font = '"Archivo Black", Impact, sans-serif';
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', fontFamily: font}}>
      {act.map((g, i) => {
        if (g.kind === 'tag') return (
          <div key={i} style={{position: 'absolute', top: height * 0.055, left: g.pos === 'top-left' ? width * 0.05 : '50%', transform: g.pos === 'top-left' ? undefined : 'translateX(-50%)',
            backgroundColor: g.bg, color: g.fg, fontSize: 34 * k, letterSpacing: 2 * k, padding: `${10 * k}px ${22 * k}px`, border: `${4 * k}px solid #241726`, borderRadius: 10 * k}}>
            {g.text}</div>);
        if (g.kind === 'label') return (
          <div key={i} style={{position: 'absolute', top: height * 0.115, left: '50%', transform: 'translateX(-50%)',
            backgroundColor: SKIN.yellow, color: '#241726', fontSize: 64 * k, letterSpacing: 2 * k, padding: `${8 * k}px ${28 * k}px`, border: `${5 * k}px solid #241726`, borderRadius: 12 * k}}>
            {g.text}</div>);
        if (g.kind === 'stamp') return (
          <div key={i} style={{position: 'absolute', top: height * 0.16, right: width * 0.06, transform: 'rotate(6deg)',
            backgroundColor: '#fff', color: '#1f7a4a', fontSize: 44 * k, letterSpacing: 1 * k, padding: `${10 * k}px ${20 * k}px`, border: `${6 * k}px solid #1f7a4a`, borderRadius: 10 * k}}>
            {g.text}</div>);
        if (g.kind === 'bars') return (
          <div key={i} style={{position: 'absolute', left: width * 0.06, right: width * 0.06, bottom: height * 0.045}}>
            {g.rows.map((r, j) => (
              <div key={j} style={{marginTop: 10 * k}}>
                <div style={{fontSize: 30 * k, color: '#fff', textShadow: '0 3px 0 #000, 2px 0 0 #000, -2px 0 0 #000', letterSpacing: 1 * k}}>{r.label}</div>
                <div style={{height: 26 * k, backgroundColor: 'rgba(0,0,0,.45)', border: `${3 * k}px solid #241726`, borderRadius: 6 * k, marginTop: 4 * k}}>
                  <div style={{width: `${r.frac * 100}%`, height: '100%', backgroundColor: r.color, borderRadius: 3 * k}} />
                </div>
              </div>))}
          </div>);
        return null;
      })}
    </div>
  );
};
