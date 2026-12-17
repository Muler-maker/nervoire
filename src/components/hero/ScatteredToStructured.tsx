import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { DURATION, FilmPlayer, STARTS } from './film/runtime';
import { SCENES } from './film/scenes';
import './film/film.css';

export type Crop = { x: number; y: number; w: number; h: number };
export type FilmGeometry = { view: HTMLElement; scale: number; crop: Crop; mobile: boolean };

export type ScatteredToStructuredProps = {
  /** 1.3 gives the ~24 s hero cut; 1 gives the ~31 s extended version. */
  speed?: number;
  autoPlay?: boolean;
  /** The part of the 1920×1080 film to show. The default trims the film's caption band. */
  crop?: Crop;
  /** Show the film's own stage captions (off when a page headline sits beside it). */
  captions?: boolean;
  /** Show the film's drafting grid. Off when the page draws a grid that continues it. */
  grid?: boolean;
  /** Film time shown when motion is reduced: the finished dashboard. */
  posterTime?: number;
  label?: string;
  onGeometry?: (g: FilmGeometry) => void;
  className?: string;
  /** Progress indicator. 'segments' is the approved baseline; 'signal' is the travelling-signal prototype under review.
   *  When omitted, the page URL can select the prototype with #signal (review only). */
  indicator?: 'segments' | 'signal';
};

const DEFAULT_CROP: Crop = { x: 0, y: 190, w: 1920, h: 830 }; // trims empty film space above the content now the captions sit above it

// Mobile is recomposed, not shrunk: a 4:3 view whose camera follows the focus of each stage
// (film time, centre x, centre y, width in film pixels; height follows the 4:3 view).
// Clarity has its own one-column phone composition (see scene-close.js).
const CM_CY = 603;
const MOBILE_QUERY = '(max-width: 640px)';
const MOBILE_ASPECT = 4 / 3;
const MOBILE_CAMERA: [number, number, number, number][] = [
  [0, 960, 600, 1700], [4.6, 960, 600, 1700],          // complexity: the whole pile, no card cut at the edge
  [5.9, 600, 600, 1080], [7.0, 600, 600, 1080],        // understanding: the email, close
  [7.9, 960, 600, 1700], [10.6, 960, 600, 1700],       // pull back while the values travel
  [11.5, 1440, 600, 780], [12.0, 1440, 600, 780],      // the finished record, close (the email stays fully out of frame)
  [12.9, 960, 580, 1760], [17.6, 960, 580, 1760],      // integration: the whole network
  [18.3, 1250, 600, 1320], [20.3, 1250, 560, 1320],    // intelligence: stock, then route
  [20.9, 960, 690, 1860], [21.5, 960, 690, 1860],      // workflow, task and notice
  [22.1, 680, 660, 1300], [23.6, 680, 660, 1300],      // the exception on the contract
  [24.5, 960, 620, 1900],                              // clarity: the pieces gather (whole stage in view)…
  [26.1, 960, CM_CY, 920], [31.5, 960, CM_CY, 920],    // …into the phone dashboard, held
];
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
function mobileCameraAt(t: number) {
  const K = MOBILE_CAMERA;
  if (t <= K[0][0]) return K[0];
  for (let i = 1; i < K.length; i++) {
    if (t <= K[i][0]) {
      const a = K[i - 1], b = K[i], u = ease((t - a[0]) / Math.max(0.0001, b[0] - a[0]));
      return [t, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u];
    }
  }
  return K[K.length - 1];
}
const POSTER = STARTS[4] + 4;
// Playback stops on the settled Clarity state, before the film's own loop fade.
const END = STARTS[4] + 6.2;

// One plain sentence per stage, so the story reads even when the film plays small.
const NOTES = [
  'One customer email. Multiple tasks, systems and teams to coordinate.',
  'The system identifies the order and understands what needs to change.',
  'Customer records, inventory, delivery schedules and contract terms come together.',
  'Stock is reserved, delivery is rescheduled and logistics is notified. An exception requires approval.',
  'Routine work is handled. Your people focus on the decision that matters.',
];

const Icon = ({ name }: { name: 'pause' | 'play' | 'replay' }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    {name === 'pause' && <path d="M5 3v10M11 3v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
    {name === 'play' && <path d="M5 3.2v9.6L12.6 8z" fill="currentColor" />}
    {name === 'replay' && (
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5" />
        <path d="M3 2.6v2.6h2.6" />
      </g>
    )}
  </svg>
);

export function ScatteredToStructured({
  speed = 1.3,
  autoPlay = true,
  crop = DEFAULT_CROP,
  captions = false,
  grid = false,
  posterTime = POSTER,
  label = 'Animation: scattered emails, notes, spreadsheets and documents are read, turned into structured records, connected, acted on automatically and finally brought together in a clear operations dashboard.',
  onGeometry,
  className = '',
  indicator,
}: ScatteredToStructuredProps) {
  const [variant] = useState<'segments' | 'signal'>(() => indicator ?? (typeof window !== 'undefined' && window.location.hash === '#signal' ? 'signal' : 'segments'));
  const signalRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const player = useRef<FilmPlayer | null>(null);
  const time = useRef(0);
  // Playback is modelled explicitly so the one control always says what it will do:
  // idle → "Play" (not started, or the reduced-motion poster), playing → "Pause",
  // paused → "Resume" (keeps its place), ended → "Replay" (only after a natural finish).
  const [mode, setMode] = useState<'idle' | 'playing' | 'paused' | 'ended'>('idle');
  const playing = mode === 'playing';
  const [stage, setStage] = useState(0);
  const sought = useRef(false); // the visitor picked a chapter before starting: Play keeps that place
  const visible = useRef(true);
  const reduced = useRef(false);
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches);
  const mobileRef = useRef(mobile);
  mobileRef.current = mobile;

  // Place the stage in the view: a fixed crop on larger screens, a moving camera on phones.
  const frame = useCallback((t: number) => {
    const view = viewRef.current, host = hostRef.current;
    if (!view || !host) return;
    const vw = view.clientWidth;
    if (mobileRef.current) {
      const c = mobileCameraAt((((t % DURATION) + DURATION) % DURATION));
      const w = c[3], h = w / MOBILE_ASPECT, s = vw / w;
      host.style.transform = `translate(${(-(c[1] - w / 2) * s).toFixed(2)}px, ${(-(c[2] - h / 2) * s).toFixed(2)}px) scale(${s.toFixed(5)})`;
    } else {
      const s = vw / crop.w;
      host.style.transform = `translate(${(-crop.x * s).toFixed(2)}px, ${(-crop.y * s).toFixed(2)}px) scale(${s.toFixed(5)})`;
    }
  }, [crop]);

  const draw = useCallback((t: number) => {
    const p = player.current;
    if (!p) return;
    const i = p.render(t);
    if (mobileRef.current) frame(t);
    // Travelling signal: progress comes straight from the film's own clock (0 at the start, 100% on the settled Clarity frame)
    signalRef.current?.style.setProperty('--sp', Math.min(1, Math.max(0, t / POSTER)).toFixed(4));
    setStage((s) => (s === i ? s : i)); // the indicator moves per chapter only, never with elapsed time
  }, [frame]);

  // Build the film once.
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const on = () => setMobile(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  useEffect(() => {
    if (!hostRef.current) return;
    player.current = new FilmPlayer(hostRef.current);
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    time.current = reduced.current || !autoPlay ? posterTime : 0;
    draw(time.current);
    setMode(autoPlay && !reduced.current ? 'playing' : 'idle');
    if (import.meta.env.DEV) (window as any).__stsSeek = (t: number) => { setMode('paused'); time.current = t; draw(t); };
    return () => { player.current?.destroy(); player.current = null; };
  }, [autoPlay, posterTime, draw]);

  // Fit the 1920×1080 stage into the view, cropped.
  useLayoutEffect(() => {
    const view = viewRef.current, host = hostRef.current;
    if (!view || !host) return;
    host.classList.toggle('is-mobile', mobile);
    const fit = () => {
      if (player.current) draw(time.current); else frame(time.current);
      onGeometry?.({ view, scale: view.clientWidth / crop.w, crop, mobile });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(view);
    return () => ro.disconnect();
  }, [crop, onGeometry, frame, draw, mobile]);

  // Play loop: time only advances while playing and on screen.
  useEffect(() => {
    if (!playing) return;
    let raf = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (visible.current && !document.hidden) {
        time.current = Math.min(END, time.current + dt * speed);
        draw(time.current);
        if (time.current >= END) { setMode('ended'); return; }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, draw]);

  // Rest when scrolled out of view.
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.intersectionRatio > 0.2; }, { threshold: [0, 0.2, 0.5] });
    io.observe(view);
    return () => io.disconnect();
  }, []);

  // The single contextual control.
  const act = () => {
    if (mode === 'playing') { setMode('paused'); return; }
    if (mode === 'paused') { setMode('playing'); return; }                         // Resume: same place
    if (mode === 'ended' || (mode === 'idle' && !sought.current)) { time.current = 0; draw(0); } // Replay, or Play from the poster: from the start
    sought.current = false;
    setMode('playing');
  };
  // Chapter navigation: the film, caption and indicator move together, immediately.
  // While playing it keeps playing from there; otherwise it waits. Seeking clears the finished state.
  const goTo = (i: number) => {
    time.current = STARTS[i] + 0.01;
    draw(time.current);
    if (mode === 'ended' || mode === 'idle') { sought.current = true; setMode('idle'); }
  };
  const control = { idle: ['play', 'Play'], playing: ['pause', 'Pause'], paused: ['play', 'Resume'], ended: ['replay', 'Replay'] }[mode] as ['play' | 'pause' | 'replay', string];
  const controlName = { idle: 'Play the story', playing: 'Pause the story', paused: 'Resume the story', ended: 'Replay the story from the start' }[mode];

  return (
    <figure className={`sts sts--${variant} ${captions ? '' : 'sts--no-captions'} ${grid ? '' : 'sts--no-grid'} ${className}`}>
      {/* The story and its controls come first: chapter, sentence, progress; then the film they describe. */}
      <figcaption className="sts-index" style={mobile ? undefined : { paddingInline: `${(Math.max(0, 100 - crop.x) / crop.w) * 100}%` }}>
        {/* Header: the chapter and where it sits in the story, then one quiet playback action. */}
        <div className="sts-head">
          <div className="sts-where">
            <p className="sts-label" key={`l${stage}`} aria-hidden="true">
              <i className="sts-dot" />{String(stage + 1).padStart(2, '0')} — {SCENES[stage].name}
            </p>
            {variant === 'segments' ? (
              <ol className="sts-segs" aria-label="Story chapters">
                {SCENES.map((s, i) => (
                  <li key={s.id} className={i === stage ? 'is-current' : i < stage ? 'is-before' : ''}>
                    <button type="button" onClick={() => goTo(i)} aria-label={`Chapter ${i + 1} of 5: ${s.name}`} aria-current={i === stage ? 'step' : undefined}>
                      <span className="sts-seg" aria-hidden="true" />
                      <span className="sts-tip" aria-hidden="true">{s.name}</span>
                    </button>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="sts-signal" ref={signalRef} role="group" aria-label="Story chapters">
                <span className="sts-sig-track" aria-hidden="true"><span className="sts-sig-done" /><span className="sts-sig-dot" /></span>
                <ol className="sts-sig-stops">
                  {SCENES.map((s, i) => {
                    const a = STARTS[i] / POSTER, z = i < 4 ? STARTS[i + 1] / POSTER : 1; // each chapter's real share of the timeline
                    return (
                      <li key={s.id} style={{ left: `${a * 100}%`, width: `${(z - a) * 100}%` }} className={i === stage ? 'is-current' : i < stage ? 'is-before' : ''}>
                        <button type="button" onClick={() => goTo(i)} aria-label={`Chapter ${i + 1} of 5: ${s.name}`} aria-current={i === stage ? 'step' : undefined}>
                          {i > 0 && <span className="sts-sig-tick" aria-hidden="true" />}
                          <span className="sts-tip" aria-hidden="true">{s.name}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}
          </div>
          <button type="button" className="sts-act" onClick={act} aria-label={controlName}>
            <Icon name={control[0]} /><span aria-hidden="true">{control[1]}</span>
          </button>
        </div>
        {/* The story. Every caption sits in the same cell, so the area always fits the longest one. */}
        <div className="sts-notes">
          {NOTES.map((n, i) => <p key={i} className="sts-note sts-note--ghost" aria-hidden="true">{n}</p>)}
          <p className="sts-note" key={stage}><span className="sr-only">Chapter {stage + 1} of 5, {SCENES[stage].name}: </span>{NOTES[stage]}</p>
        </div>
      </figcaption>
      <div className="sts-view" ref={viewRef} role="img" aria-label={label} style={{ aspectRatio: mobile ? `${MOBILE_ASPECT}` : `${crop.w} / ${crop.h}` }}>
        <div className="sts-host" ref={hostRef} aria-hidden="true" />
      </div>
    </figure>
  );
}
