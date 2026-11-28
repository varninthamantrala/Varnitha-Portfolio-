import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

const fine = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const calm = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Shared pointer position (viewport px). */
export const mouse = { x: -9999, y: -9999, active: false };

/** One global listener: publishes --mx/--my for the page spotlight and --gx/--gy local to glowing elements. */
export function usePointerVars() {
  useEffect(() => {
    if (!fine() || calm()) return;
    const root = document.documentElement;
    const on = (e: PointerEvent) => {
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
      root.style.setProperty('--mx', `${e.clientX}px`);
      root.style.setProperty('--my', `${e.clientY}px`);
      const g = (e.target as HTMLElement | null)?.closest<HTMLElement>('.glow,.btn,.chip');
      if (g) {
        const r = g.getBoundingClientRect();
        g.style.setProperty('--gx', `${e.clientX - r.left}px`);
        g.style.setProperty('--gy', `${e.clientY - r.top}px`);
      }
    };
    const off = () => { mouse.active = false; };
    window.addEventListener('pointermove', on, { passive: true });
    document.addEventListener('pointerleave', off);
    return () => { window.removeEventListener('pointermove', on); document.removeEventListener('pointerleave', off); };
  }, []);
}

/** Full-page dot grid that swells, brightens and is pushed away near the cursor. */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext('2d')!;
    const GAP = 28, R = 170;
    let w = 0, h = 0, raf = 0, sx = -9999, sy = -9999, dirty = true;
    const live = fine() && !calm();
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = true;
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let x = GAP / 2; x < w; x += GAP) {
        for (let y = GAP / 2; y < h; y += GAP) {
          const dx = x - sx, dy = y - sy, d = Math.hypot(dx, dy);
          const f = d < R ? 1 - d / R : 0;
          const k = f * f;
          const push = k * 10 / (d || 1);
          ctx.beginPath();
          ctx.arc(x + dx * push, y + dy * push, 1 + k * 2.6, 0, 6.2832);
          ctx.fillStyle = k > 0.02 ? `rgba(${74 + (1 - k) * 0},${222 - (1 - k) * 60},${128 + k * 60},${0.25 + k * 0.75})` : 'rgba(60,82,110,0.45)';
          ctx.fill();
        }
      }
    };
    const loop = () => {
      const tx = mouse.active ? mouse.x : -9999, ty = mouse.active ? mouse.y : -9999;
      const nx = sx + (tx - sx) * 0.18, ny = sy + (ty - sy) * 0.18;
      const moving = Math.abs(nx - sx) > 0.3 || Math.abs(ny - sy) > 0.3;
      if (!mouse.active && sx < -5000) { sx = tx; sy = ty; } else { sx = nx; sy = ny; }
      if (moving || dirty) { draw(); dirty = false; }
      raf = requestAnimationFrame(loop);
    };
    size();
    window.addEventListener('resize', size);
    if (live) raf = requestAnimationFrame(loop); else draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}

/** Soft light that follows the cursor over the whole page. */
export const Spotlight = () => <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 spot" />;

/** Dot + lagging ring. Ring grows over anything clickable. */
export function CursorRing() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!fine() || calm()) return;
    let rx = -100, ry = -100, raf = 0, grow = false;
    const over = (e: PointerEvent) => { grow = !!(e.target as HTMLElement | null)?.closest('a,button,.glow,.chip'); };
    window.addEventListener('pointerover', over, { passive: true });
    const loop = () => {
      rx += (mouse.x - rx) * 0.16; ry += (mouse.y - ry) * 0.16;
      const s = grow ? 1.9 : 1;
      if (ring.current) ring.current.style.transform = `translate(${rx - 16}px,${ry - 16}px) scale(${s})`;
      if (ring.current) ring.current.style.opacity = mouse.active ? '1' : '0';
      if (dot.current) { dot.current.style.transform = `translate(${mouse.x - 3}px,${mouse.y - 3}px)`; dot.current.style.opacity = mouse.active ? '1' : '0'; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointerover', over); };
  }, []);
  if (!fine()) return null;
  return (
    <>
      <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-50 h-8 w-8 rounded-full border border-green/70 opacity-0 transition-[opacity] duration-200" style={{ mixBlendMode: 'screen' }} />
      <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-50 h-1.5 w-1.5 rounded-full bg-green opacity-0" />
    </>
  );
}

/** Card that tilts toward the cursor, with a moving glare. */
export function Tilt({ children, className = '', max = 4 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const can = fine() && !calm();
  const move = (e: React.PointerEvent) => {
    if (!can) return;
    const el = ref.current!, r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateZ(0)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ''; };
  return <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`glow tilt ${className}`}>{children}</div>;
}

/** Pulls its child toward the cursor when it gets close. */
export function Magnetic({ children, pull = 0.3 }: { children: ReactNode; pull?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!fine() || calm()) return;
    const el = ref.current!;
    const on = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dx = e.clientX - cx, dy = e.clientY - cy;
      const near = Math.hypot(dx, dy) < Math.max(r.width, r.height) * 0.9 + 30;
      el.style.transform = near ? `translate(${dx * pull}px,${dy * pull}px)` : '';
    };
    window.addEventListener('pointermove', on, { passive: true });
    return () => window.removeEventListener('pointermove', on);
  }, [pull]);
  return <span ref={ref} className="inline-block transition-transform duration-200 ease-out">{children}</span>;
}

/** Headline whose letters rise and light up as the cursor passes. */
export function ReactiveText({ text, className = '' }: { text: string; className?: string }) {
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  useEffect(() => {
    if (!fine() || calm()) return;
    let raf = 0;
    const loop = () => {
      refs.current.forEach((el) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = mouse.active ? Math.hypot(mouse.x - (r.left + r.width / 2), mouse.y - (r.top + r.height / 2)) : 999;
        const f = Math.max(0, 1 - d / 140);
        el.style.transform = f > 0.01 ? `translateY(${(-f * 10).toFixed(1)}px) scale(${(1 + f * 0.12).toFixed(3)})` : '';
        el.style.color = f > 0.01 ? `rgb(${Math.round(214 - f * 140)},${Math.round(226 + f * 8)},${Math.round(240 - f * 60)})` : '';
        el.style.textShadow = f > 0.05 ? `0 0 ${Math.round(f * 22)}px rgba(74,222,128,${(f * 0.7).toFixed(2)})` : '';
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <span className={className} aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden ref={(el) => { refs.current[i] = el; }} className="inline-block whitespace-pre will-change-transform" style={{ transition: 'color .15s' } as CSSProperties}>{ch}</span>
      ))}
    </span>
  );
}
