import { useEffect, useRef, useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';

interface ShowcaseSlide {
  index: string;
  tag: string;
  giantWord: string;
  accentColor: string;
  product: Product;
}

const SLIDES: ShowcaseSlide[] = [
  {
    index: '01',
    tag: 'SIGNATURE · VIENNOISERIE',
    giantWord: 'Croissant',
    accentColor: '#e6c27a',
    product: PRODUCTS[0],
  },
  {
    index: '02',
    tag: '36H WILD LEVAIN · HEARTH',
    giantWord: 'Sourdough',
    accentColor: '#e8b97c',
    product: PRODUCTS[1],
  },
  {
    index: '03',
    tag: 'SINGLE-ORIGIN · PATISSERIE',
    giantWord: 'Tarte',
    accentColor: '#e59a8e',
    product: PRODUCTS[2],
  },
  {
    index: '04',
    tag: 'BRONTE PRALINE · CHOUX',
    giantWord: 'Pistachio',
    accentColor: '#c3d99b',
    product: PRODUCTS[3],
  },
  {
    index: '05',
    tag: 'ORANGE BLOSSOM · BRIOCHE',
    giantWord: 'Cardamom',
    accentColor: '#e9c687',
    product: PRODUCTS[4],
  },
  {
    index: '06',
    tag: 'LIMITED FOLIO · 8 PIECES',
    giantWord: 'Ritual',
    accentColor: '#f0d290',
    product: PRODUCTS[5],
  },
];

interface PastryShowcaseReelProps {
  onAddToCart: (product: Product) => void;
  onInspect: (product: Product) => void;
}

export function PastryShowcaseReel({ onAddToCart, onInspect }: PastryShowcaseReelProps) {
  const trackRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const targetRef = useRef(0);

  const [state, setState] = useState({
    progress: 0,
    activeIdx: 0,
    localT: 0,
  });
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      targetRef.current = Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    let raf = 0;
    let lastEmit = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const prev = progressRef.current;
      const next = prev + (targetRef.current - prev) * 0.11;
      progressRef.current = Math.abs(targetRef.current - next) < 0.0003 ? targetRef.current : next;

      if (now - lastEmit > 24) {
        lastEmit = now;
        const scaled = progressRef.current * (SLIDES.length - 1);
        const activeIdx = Math.min(SLIDES.length - 1, Math.round(scaled));
        const localT = scaled - Math.floor(scaled);
        setState((s) =>
          Math.abs(s.progress - progressRef.current) < 0.0008
            ? s
            : { progress: progressRef.current, activeIdx, localT }
        );
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const jumpTo = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const scrollable = track.offsetHeight - window.innerHeight;
    const y = track.offsetTop + (idx / (SLIDES.length - 1)) * scrollable;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const active = SLIDES[state.activeIdx];
  const ringCircumference = 2 * Math.PI * 22;
  const ringOffset = ringCircumference * (1 - state.progress);

  const handleAdd = (p: Product) => {
    onAddToCart(p);
    setAddedId(p.id);
    window.setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <section
      id="top"
      ref={trackRef}
      aria-label="Signature bakery scroll showcase"
      className="relative h-[520vh] w-full bg-[#070605]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* Ambient radial warmth behind active bake */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 52% 46%, ${active.accentColor}16 0%, rgba(7,6,5,0) 52%)`,
          }}
        />

        {/* Main 3-Column Reference Layout */}
        <div className="relative z-10 flex-1 mx-auto w-full max-w-[1440px] px-6 sm:px-10 pt-24 pb-6 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          {/* LEFT: Numbered Editorial Dish Card */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <div
              key={active.index}
              className="animate-[cinemaFade_0.48s_cubic-bezier(0.22,1,0.36,1)]"
            >
              <div className="flex items-baseline gap-2.5">
                <span
                  className="font-serif italic text-[clamp(3.2rem,5vw,4.5rem)] leading-none tracking-[-0.03em]"
                  style={{ color: active.accentColor }}
                >
                  {active.index}
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#7c7063]">
                  / 0{SLIDES.length}
                </span>
              </div>

              <p className="mt-4 font-mono text-[10px] tracking-[0.22em] uppercase text-[#a39483]">
                {active.tag}
              </p>

              <h2 className="mt-2 font-serif text-3xl sm:text-[38px] leading-[1.02] text-[#f8f1e6]">
                {active.product.name.split(' ').slice(0, -1).join(' ')}{' '}
                <span className="italic block" style={{ color: active.accentColor }}>
                  {active.product.name.split(' ').slice(-1)}
                </span>
              </h2>

              <p className="mt-4 text-[13px] leading-[1.68] text-[#a99a8a] max-w-[290px]">
                {active.product.description.slice(0, 128)}…
              </p>

              <div className="mt-6 flex items-center gap-4">
                <span className="font-serif italic text-2xl text-[#f8f1e6]">
                  ${active.product.price.toFixed(2)}
                </span>
                <span className="h-[1px] w-6 bg-white/18" />
                <button
                  type="button"
                  onClick={() => handleAdd(active.product)}
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors cursor-pointer hover:text-white"
                  style={{ color: active.accentColor }}
                >
                  {addedId === active.product.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Added</span>
                    </>
                  ) : (
                    <>
                      Add to Bag
                      <Plus className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* CENTER: Hero Floating Dish Image + Giant Overlapping Serif Word */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative flex flex-col items-center justify-center h-[42vh] sm:h-[58vh] lg:h-[74vh]">
            {SLIDES.map((slide, idx) => {
              const dist = state.progress * (SLIDES.length - 1) - idx;
              const abs = Math.abs(dist);
              const opacity = Math.max(0, 1 - abs * 1.38);
              const scale = 1 - Math.min(0.2, abs * 0.18) + (dist > 0 ? 0.04 : 0);
              const translateY = dist * -42;
              const rotate = dist * -3.5;

              if (opacity <= 0.01) return null;

              return (
                <div
                  key={slide.product.id}
                  onClick={() => onInspect(slide.product)}
                  className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer"
                  style={{
                    opacity,
                    transform: `translate3d(0, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                    willChange: 'transform, opacity',
                  }}
                >
                  {/* Floating Plate Photo seamlessly blended into pure obsidian */}
                  <div className="relative w-[min(92%,520px)] aspect-[4/3.4] flex items-center justify-center">
                    <img
                      src={slide.product.image}
                      alt={slide.product.name}
                      className="w-full h-full object-cover rounded-[42%] drop-shadow-[0_40px_90px_rgba(0,0,0,0.9)]"
                      style={{
                        maskImage:
                          'radial-gradient(ellipse 78% 72% at 50% 50%, #000 56%, transparent 98%)',
                        WebkitMaskImage:
                          'radial-gradient(ellipse 78% 72% at 50% 50%, #000 56%, transparent 98%)',
                      }}
                    />
                  </div>
                </div>
              );
            })}

            {/* GIGANTIC Editorial Serif Word overlapping beneath dish — EXACT reference signature! */}
            <div className="pointer-events-none absolute -bottom-2 sm:bottom-0 lg:bottom-4 inset-x-0 flex justify-center overflow-hidden">
              <div
                key={active.giantWord}
                className="font-serif font-bold tracking-[-0.04em] leading-[0.82] select-none flex"
                style={{
                  fontSize: 'clamp(4.4rem, 11.5vw, 9.8rem)',
                  color: '#f2e7d2',
                  textShadow: '0 22px 60px rgba(0,0,0,0.88)',
                }}
              >
                {active.giantWord.split('').map((ch, i) => (
                  <span
                    key={`${active.giantWord}-${i}`}
                    className="inline-block animate-[letterRise_0.55s_cubic-bezier(0.22,1,0.36,1)_both]"
                    style={{ animationDelay: `${i * 32}ms` }}
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Circular Dial + "THE COUNTER" Interactive Nav List */}
          <div className="lg:col-span-3 order-3 hidden lg:flex flex-col items-end gap-8">
            {/* Circular Progress Gauge */}
            <div className="relative h-14 w-14 flex items-center justify-center">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 52 52">
                <circle
                  cx="26"
                  cy="26"
                  r="22"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="26"
                  cy="26"
                  r="22"
                  fill="none"
                  stroke={active.accentColor}
                  strokeWidth="1.8"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute font-mono text-[10px] tracking-[0.1em] text-[#f5ede1]">
                {active.index}
              </span>
            </div>

            {/* Interactive Menu Stack */}
            <div className="w-full max-w-[230px]">
              <p className="font-mono text-[9px] tracking-[0.24em] uppercase text-[#7f7265] mb-3.5 text-right">
                The Counter
              </p>
              <ul className="space-y-2.5">
                {SLIDES.map((s, idx) => {
                  const isActive = idx === state.activeIdx;
                  return (
                    <li key={s.index}>
                      <button
                        type="button"
                        onClick={() => jumpTo(idx)}
                        className={`w-full flex items-center justify-end gap-3 text-right transition-all duration-300 cursor-pointer ${
                          isActive ? 'text-[#f8f1e6]' : 'text-[#6c6055] hover:text-[#bfb09e]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] tracking-[0.12em] uppercase truncate ${
                            isActive ? 'font-bold' : ''
                          }`}
                        >
                          {s.giantWord}
                        </span>
                        <span
                          className="font-mono text-[10px] w-5 shrink-0"
                          style={{ color: isActive ? s.accentColor : undefined }}
                        >
                          {s.index}
                        </span>
                        <span
                          className={`h-[1px] transition-all duration-300 ${
                            isActive ? 'w-5 bg-[#e6c27a]' : 'w-2 bg-white/15'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Scroll Cue + Live Progress Rail */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 pb-6 flex items-center justify-between gap-6">
          <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#8f8172] shrink-0">
            Scroll to serve the next bake
          </span>
          <div className="flex-1 h-[1px] bg-white/12 relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#b86f3e] to-[#f0d290]"
              style={{ width: `${state.progress * 100}%` }}
            />
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#e6c27a] shrink-0">
            {String(Math.round(state.progress * 100)).padStart(2, '0')}%
          </span>
        </div>
      </div>
    </section>
  );
}
