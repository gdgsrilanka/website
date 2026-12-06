'use client';

import { useEffect, useRef } from 'react';
import ThemeToggle from './ThemeToggle';
import { GDG, Themed } from './Logo';
import styles from './Intro.module.css';

// Opening scene: four parallax depth layers, each with a day and a night image.
// The title sits between the far hills and the landmarks, so it sinks behind them on scroll;
// the GDG icon glides up into the menu bar (the element marked data-nav-mark in <Nav />).

const LAYERS = [
  { key: 'sky', z: 1 },
  { key: 'far', z: 2 },
  { key: 'land', z: 4 },
  { key: 'fore', z: 6 },
] as const;

// Layer image geometry (all layers share it): 3344×3002 with 1120px of extra sky on top.
const IMG_W = 3344;
const IMG_H = 3002;
const SKY_PAD = 1120;
const SPIRE_ROW = 704; // stupa spire tip, in artwork rows below the padding

// Night-sky stars: a fixed pseudo-random field (seeded, so server and browser render the
// same thing). Positions are % of the scene; anything low enough to fall behind the hills
// is simply hidden by the hill layers in front.
const STARS = (() => {
  let seed = 20261219;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  return Array.from({ length: 110 }, () => {
    const big = rnd() < 0.12;
    const sparkle = rnd() < 0.2; // about one in five flares and glints
    return {
      sparkle,
      left: +(rnd() * 100).toFixed(2),
      top: +(Math.pow(rnd(), 1.35) * 62).toFixed(2), // denser higher up
      size: +(big ? 2.2 + rnd() * 1.2 : 1 + rnd() * 1.1).toFixed(2),
      glow: big,
      delay: +(rnd() * 6).toFixed(2),
      duration: +(sparkle ? 1.8 + rnd() * 2.2 : 2.5 + rnd() * 4).toFixed(2),
      dim: +(0.35 + rnd() * 0.5).toFixed(2),
    };
  });
})();

// How far each layer drifts per pixel scrolled (higher = further away).
const SPEED: Record<string, number> = { sky: 0.6, far: 0.42, title: 0.85, land: 0.22, fore: 0 };

export default function Intro() {
  const sceneRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLParagraphElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const markWrapRef = useRef<HTMLDivElement>(null);
  const moveRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const scene = sceneRef.current!;
    const title = titleRef.current!;
    const word = wordRef.current!;
    const spacer = spacerRef.current!;
    const welcome = welcomeRef.current!;
    const sub = subRef.current!;
    const markWrap = markWrapRef.current!;
    const move = moveRef.current!;
    const mark = markRef.current!;
    const nav = document.querySelector<HTMLElement>('[data-nav]');
    const navMark = document.querySelector<HTMLElement>('[data-nav-mark]');
    if (!nav || !navMark) return;
    const layers = Array.from(scene.querySelectorAll<HTMLElement>('[data-layer]'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let geo: { tx: number; ty: number; s: number } | null = null;
    let ticking = false;
    let lastY = window.scrollY;

    // Lay out the official GDG Sri Lanka lockup in the sky above the stupa spire, sized for
    // the current screen. The mark is a separate fixed element (so it can fly to the menu bar);
    // a spacer in the lockup row holds its place at the official spacing. "welcome to" sits
    // above with clear space equal to the mark height, as the brand guidelines ask.
    function layout() {
      const W = scene.offsetWidth;
      const H = scene.offsetHeight;
      if (!W || !H) return;
      const s = Math.max(W / IMG_W, H / IMG_H);
      const offY = H - IMG_H * s; // images are bottom-aligned
      const spireY = offY + (SKY_PAD + SPIRE_ROW) * s;
      const bottom = spireY - Math.max(72, H * 0.17); // breathing room above the spire
      const top = Math.max(40, H * 0.07);

      // h = lockup height (= mark height)
      let h = Math.min(104, Math.max(34, W * 0.052));
      // Balanced stack: small spaced label · logo · caption, centred, with gaps tied to h.
      const welcomeFor = (h: number) => Math.min(18, Math.max(11, h * 0.19));
      const subFor = (h: number) => Math.min(26, Math.max(13, h * 0.27));
      const gapFor = (h: number) => h * 0.42;
      const totalH = (h: number) => welcomeFor(h) * 1.4 + gapFor(h) * 2 + h + subFor(h) * 1.4;
      while (h > 26 && (h * GDG.widthRatio > W - 48 || totalH(h) > bottom - top)) h *= 0.94;

      const welcomeGap = gapFor(h);
      welcome.style.fontSize = `${welcomeFor(h).toFixed(1)}px`;
      sub.style.fontSize = `${subFor(h).toFixed(1)}px`;
      (title.firstElementChild as HTMLElement).style.gap = `${welcomeGap.toFixed(1)}px`;
      const row = spacer.parentElement as HTMLElement;
      row.style.gap = `${(h * GDG.gapRatio).toFixed(1)}px`;
      row.style.height = `${h.toFixed(1)}px`;
      spacer.style.width = `${(h * GDG.markRatio).toFixed(1)}px`;
      spacer.style.height = `${h.toFixed(1)}px`;
      word.style.width = `${(h * GDG.wordRatio).toFixed(1)}px`;
      word.style.height = `${h.toFixed(1)}px`;
      const rowTop = Math.max(top, bottom - totalH(h));
      title.style.top = `${rowTop.toFixed(1)}px`;
      mark.style.width = `${(h * GDG.markRatio).toFixed(1)}px`;
      mark.style.height = `${h.toFixed(1)}px`;
      // Put the flying mark exactly over the spacer. The spacer's offsetParent is the title
      // block, and offset* ignores the scroll transform on the title.
      markWrap.style.left = `${spacer.offsetLeft.toFixed(1)}px`;
      markWrap.style.top = `${(rowTop + spacer.offsetTop).toFixed(1)}px`;
      geo = null;
    }

    // Where the big icon has to travel to land exactly on the menu-bar icon.
    function measure() {
      const prev = move.style.transform;
      move.style.transform = 'none';
      const m = mark.getBoundingClientRect();
      const w = move.getBoundingClientRect();
      const n = navMark!.getBoundingClientRect();
      move.style.transform = prev;
      if (!m.width || !n.width) return null;
      move.style.transformOrigin = `${m.left + m.width / 2 - w.left}px ${m.top + m.height / 2 - w.top}px`;
      return {
        tx: n.left + n.width / 2 - (m.left + m.width / 2),
        ty: n.top + n.height / 2 - (m.top + m.height / 2),
        s: n.width / m.width,
      };
    }

    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    function paint(y: number) {
      if (reduce) {
        nav!.style.opacity = '1';
        nav!.style.visibility = 'visible';
        markWrap.style.display = 'none';
        return;
      }
      if (y <= scene.offsetHeight * 1.4) {
        for (const el of layers) {
          el.style.transform = `translate3d(0, ${(y * (SPEED[el.dataset.layer!] ?? 0)).toFixed(1)}px, 0)`;
        }
        title.style.transform = `translate3d(0, ${(y * SPEED.title).toFixed(1)}px, 0)`;
        // Soft focus as the words sink into the scene.
        const blur = Math.min(12, y * 0.035);
        title.style.filter = blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : 'none';
      }
      const p = Math.min(1, Math.max(0, y / 560));
      const e = ease(p);
      if (!geo) geo = measure();
      if (geo) {
        const sc = 1 + (geo.s - 1) * e;
        move.style.transform = `translate3d(${(geo.tx * e).toFixed(1)}px, ${(geo.ty * e).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
      }
      const arrived = p >= 0.999;
      markWrap.style.opacity = arrived ? '0' : '1';
      navMark!.style.opacity = arrived ? '1' : '0';
      const f = Math.min(1, Math.max(0, (p - 0.78) / 0.22));
      nav!.style.opacity = f.toFixed(3);
      nav!.style.visibility = f > 0 ? 'visible' : 'hidden';
    }

    const onScroll = () => {
      lastY = window.scrollY;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        paint(lastY);
      });
    };
    const onResize = () => {
      layout();
      paint(window.scrollY);
    };

    layout();
    paint(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    let alive = true;
    document.fonts?.ready.then(() => alive && onResize());

    // Reveal the logo as one: wait until the icon and the name are decoded and placed, and
    // the scene has mostly faded in, then flip data-ready so both run the same animation.
    const started = performance.now();
    const logoImgs = Array.from(scene.querySelectorAll<HTMLImageElement>('img')).filter(
      (img) => img.src.includes('gdg-sri-lanka-mark') || img.src.includes('gdg-sri-lanka-wordmark'),
    );
    const reveal = () => {
      if (!alive || scene.dataset.ready) return;
      layout();
      geo = null;
      paint(window.scrollY);
      scene.dataset.ready = '1';
    };
    Promise.all([
      ...logoImgs.map((img) => (img.decode ? img.decode().catch(() => {}) : Promise.resolve())),
      document.fonts?.ready ?? Promise.resolve(),
    ]).then(() => {
      const wait = Math.max(0, 700 - (performance.now() - started));
      window.setTimeout(reveal, wait);
    });
    const fallback = window.setTimeout(reveal, 2500); // never leave the logo hidden
    // Re-measure once the icon's fade-in has settled.
    const t = window.setTimeout(() => {
      geo = null;
      paint(window.scrollY);
    }, 2100);

    return () => {
      alive = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.clearTimeout(t);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <section ref={sceneRef} className={styles.intro} aria-label="GDG Sri Lanka">
      <div className={styles.scene}>
        {LAYERS.map((l) => (
          <div key={l.key} className={styles.layer} data-layer={l.key} style={{ zIndex: l.z }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="scene-day" src={`/images/scene/day-${l.key}.webp`} alt="" decoding="async" fetchPriority={l.key === 'land' ? 'high' : 'auto'} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="scene-night" src={`/images/scene/night-${l.key}.webp`} alt="" decoding="async" />
            {l.key === 'sky' && (
              // The moon is its own image so it can rise when the page switches to dark mode.
              // eslint-disable-next-line @next/next/no-img-element
              <img className={styles.moon} src="/images/scene/night-moon.webp" alt="" decoding="async" />
            )}
            {l.key === 'sky' && (
              <div className={styles.stars} aria-hidden="true">
                {STARS.map((s, i) => (
                  <span
                    key={i}
                    className={[styles.star, s.glow && styles.starBright, s.sparkle && styles.sparkle].filter(Boolean).join(' ')}
                    style={
                      {
                        left: `${s.left}%`,
                        top: `${s.top}%`,
                        width: s.size,
                        height: s.size,
                        animationDelay: `${s.delay}s`,
                        animationDuration: `${s.duration}s`,
                        '--dim': s.dim,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            )}
          </div>
        ))}

        <div ref={titleRef} className={styles.title}>
          <div className={styles.lockup}>
            <p ref={welcomeRef} className={styles.welcome}>welcome to</p>
            <h1 className={styles.titleRow}>
              <span className="sr-only">GDG Sri Lanka</span>
              <span ref={spacerRef} className={styles.spacer} aria-hidden="true" />
              <span ref={wordRef} className={styles.word} aria-hidden="true">
                <Themed base="gdg-sri-lanka-wordmark" className={styles.fill} />
              </span>
            </h1>
            <p ref={subRef} className={styles.sub}>Google Developer Groups Sri Lanka</p>
          </div>
        </div>
      </div>

      <div ref={markWrapRef} className={styles.mark}>
        <div ref={moveRef}>
          <span ref={markRef} className={styles.markBox}>
            <Themed base="gdg-sri-lanka-mark" className={styles.fill} />
          </span>
        </div>
      </div>

      <ThemeToggle className={styles.toggle} size={22} />
    </section>
  );
}
