import { useEffect, useRef, useState } from 'react';

export function ImpactStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight + window.innerHeight;
      const raw = (window.innerHeight - rect.top) / Math.max(1, total);
      setP(Math.min(1, Math.max(0, raw)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Flour Butter Patience"
      className="relative h-[125vh] w-full overflow-hidden bg-[#070605] flex items-center justify-center"
    >
      {/* Parallax Backlit Bakery Photo */}
      <img
        src="/images/cinema-oven.jpg"
        alt="Golden croissants glowing inside stone oven"
        className="absolute inset-0 w-full h-full object-cover opacity-55 will-change-transform"
        style={{
          transform: `scale(${1.14 - p * 0.12}) translateY(${(p - 0.5) * 80}px)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#070605] via-[#070605]/38 to-[#070605]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(230,194,122,0.12),transparent_62%)]" />

      {/* Stacked Giant Typography — EXACT match to reference frame 13 ("Butter. Ghee. Patience.") */}
      <div className="relative z-10 text-center px-6 select-none">
        <p
          className="font-serif font-bold tracking-[-0.03em] leading-[0.88] text-[clamp(3.8rem,12vw,9.5rem)] text-[#f7efe2] drop-shadow-[0_18px_50px_rgba(0,0,0,0.85)]"
          style={{ transform: `translateY(${(0.5 - p) * 34}px)` }}
        >
          Flour.
        </p>
        <p
          className="font-serif italic font-semibold tracking-[-0.02em] leading-[0.88] text-[clamp(4rem,12.8vw,10rem)] text-[#e6c27a] drop-shadow-[0_18px_60px_rgba(230,194,122,0.3)]"
          style={{ transform: `translateX(${(p - 0.5) * 28}px)` }}
        >
          Butter.
        </p>
        <p
          className="font-serif font-bold tracking-[-0.03em] leading-[0.88] text-[clamp(3.8rem,12vw,9.5rem)] text-[#f7efe2] drop-shadow-[0_18px_50px_rgba(0,0,0,0.85)]"
          style={{ transform: `translateY(${(p - 0.5) * 34}px)` }}
        >
          Patience.
        </p>
      </div>
    </section>
  );
}
