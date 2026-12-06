// Official logos from github.com/gdgsrilanka/brand-assets.
// Guidelines: colour logo on light backgrounds, white-text logo on dark ones; never
// recolour, stretch or redraw; keep clear space of at least the mark's height around it.

/* eslint-disable @next/next/no-img-element */

// GDG Sri Lanka lockup geometry, measured from the official file (7906 × 898 px):
// mark 0–1626, wordmark 2020–7906. Rendering the two slices at these exact proportions
// reproduces the official lockup, while letting the intro move the mark on its own.
export const GDG = {
  markRatio: 1626 / 898, // mark width ÷ lockup height
  gapRatio: 394 / 898,
  wordRatio: 5886 / 898,
  get widthRatio() {
    return this.markRatio + this.gapRatio + this.wordRatio;
  },
};

/** Both theme variants of one image; CSS shows the right one (see globals.css). */
export function Themed({ base, alt = '', className = '', style }: { base: string; alt?: string; className?: string; style?: React.CSSProperties }) {
  return (
    <>
      <img className={`only-light ${className}`} src={`/images/logos/${base}-light.png`} alt={alt} style={style} />
      <img className={`only-dark ${className}`} src={`/images/logos/${base}-dark.png`} alt={alt} style={style} />
    </>
  );
}

/**
 * The GDG Sri Lanka lockup. Its height is 1em, so set `font-size` on a parent to size it.
 * `markProps` lets the nav tag the mark so the intro's flying mark can land on it.
 */
export function GdgLockup({ markProps }: { markProps?: Record<string, string> }) {
  const box = (w: number): React.CSSProperties => ({ display: 'block', width: `${w}em`, height: '1em' });
  const fill: React.CSSProperties = { width: '100%', height: '100%', display: 'block' };
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: `${GDG.gapRatio}em`, height: '1em', lineHeight: 1 }} role="img" aria-label="GDG Sri Lanka">
      <span {...markProps} style={box(GDG.markRatio)}>
        <Themed base="gdg-sri-lanka-mark" style={fill} />
      </span>
      <span style={box(GDG.wordRatio)}>
        <Themed base="gdg-sri-lanka-wordmark" style={fill} />
      </span>
    </span>
  );
}

/**
 * A full official lockup for a community, up to a given height. It scales down as a whole
 * (never squashed) when its container is narrower: with width and height both `auto`,
 * the browser keeps the image's proportions while honouring max-width and max-height.
 */
export function CommunityLogo({ base, name, height }: { base: string; name: string; height: number }) {
  return (
    <span style={{ display: 'block', maxWidth: '100%' }}>
      <Themed
        base={base}
        alt={name}
        style={{ display: 'block', width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: height }}
      />
    </span>
  );
}
