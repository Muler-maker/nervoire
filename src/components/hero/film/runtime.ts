// A small, dependency-free player for the "From scattered to structured" film.
// Every frame is a pure function of time, so play, pause, seek and loop are exact.
import shared from './scenes/shared.js';
import scatter from './scenes/scene-scatter.js';
import structure from './scenes/scene-structure.js';
import flow from './scenes/scene-flow.js';
import operate from './scenes/scene-operate.js';
import close from './scenes/scene-close.js';
import { SCENES } from './scenes';

type SceneDef = { init?: (kit: Kit) => void; render: (t: number, kit: Kit) => void };
type Kit = Record<string, any>;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const ei = (x: number) => x * x * x;
const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const rng = (seed: number) => {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
};

// Word-by-word entrance, the same as the film's.
const TextFx = {
  fadeFromRight(el: HTMLElement & { _w?: HTMLElement[] }, t: number, t0: number, o: { stagger?: number; dur?: number; dx?: number } = {}) {
    const { stagger = 0.11, dur = 0.5, dx = 28 } = o;
    if (!el._w) {
      const words = (el.textContent || '').split(' ');
      el.textContent = '';
      el._w = words.map((w, i) => {
        const s = document.createElement('span');
        s.textContent = w;
        s.style.display = 'inline-block';
        s.style.willChange = 'transform, opacity';
        el.appendChild(s);
        if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
        return s;
      });
    }
    el._w.forEach((s, i) => {
      const p = eo(seg(t, t0 + i * stagger, t0 + i * stagger + dur));
      s.style.opacity = String(p);
      s.style.transform = `translateX(${((1 - p) * dx).toFixed(1)}px)`;
    });
  },
};

// A figure that counts from half (or `from`) to the words written in the markup.
function count(el: HTMLElement & { _f?: string }, t: number, t0: number, t1: number, o: { from?: number } = {}) {
  if (el._f == null) el._f = el.textContent || '';
  const final = el._f, m = final.match(/-?\d+(?:[.,]\d+)?/);
  if (!m || t >= t1) { el.textContent = final; return; }
  const v = parseFloat(m[0].replace(',', '.')), dec = (m[0].split(/[.,]/)[1] || '').length;
  const from = o.from ?? v / 2, x = lerp(from, v, eo(seg(t, t0, t1)));
  el.textContent = final.replace(m[0], x.toFixed(dec));
}

const MODULES = { scatter, structure, flow, operate, close } as Record<string, (kit: Kit) => void>;

export const DURATION = SCENES.reduce((s, x) => s + x.dur, 0);
export const STARTS = SCENES.reduce<number[]>((a, x, i) => (a.push(i ? a[i - 1] + SCENES[i - 1].dur : 0), a), []);

export class FilmPlayer {
  readonly root: HTMLDivElement;
  private scenes: { id: string; el: HTMLDivElement; def: SceneDef; kit: Kit; start: number; dur: number }[] = [];
  private current = -1;

  constructor(host: HTMLElement) {
    this.root = document.createElement('div');
    this.root.className = 'fs-stage';
    host.appendChild(this.root);
    (window as any).W = (window as any).W || {};
    shared({});
    SCENES.forEach((s, i) => {
      const el = document.createElement('div');
      el.className = 'fs-scene';
      el.style.display = 'none';
      this.root.appendChild(el);
      let def: SceneDef | null = null;
      const kit: Kit = {
        stage: el, W: 1920, H: 1080, dur: s.dur, start: STARTS[i],
        seg, lerp, clamp01, eo, ei, eio, rng, TextFx, count,
        scene: (_id: string, d: SceneDef) => { def = d; },
        h: (html: string) => {
          const tpl = document.createElement('template');
          tpl.innerHTML = html;
          return tpl.content.childElementCount === 1 ? tpl.content.firstElementChild! : tpl.content;
        },
        css: (text: string) => { const st = document.createElement('style'); st.textContent = text; el.appendChild(st); },
      };
      MODULES[s.id](kit);
      if (!def) throw new Error('Scene ' + s.id + ' did not register');
      (def as SceneDef).init?.call(def, kit);
      this.scenes.push({ id: s.id, el, def: def as SceneDef, kit, start: STARTS[i], dur: s.dur });
    });
  }

  /** Draw the film at time t (seconds of film time). */
  render(t: number) {
    const T = ((t % DURATION) + DURATION) % DURATION;
    let i = this.scenes.length - 1;
    while (i > 0 && T < this.scenes[i].start) i--;
    if (i !== this.current) {
      if (this.current >= 0) this.scenes[this.current].el.style.display = 'none';
      this.scenes[i].el.style.display = 'block';
      this.current = i;
    }
    const s = this.scenes[i];
    s.def.render.call(s.def, T - s.start, s.kit);
    return i;
  }

  destroy() { this.root.remove(); }
}
