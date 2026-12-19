import { useEffect, useRef, useState } from 'react';

export function MaskTextReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      setP(Math.min(1, Math.max(0, raw)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scale text window dramatically from crisp giant word into full-bleed cinema image!
  const scale = 1 + Math.pow(p, 2.2) * 3.8;
  const imgScale = 1.15 - p * 0.15;
  const subtitleOpacity = Math.max(0, 1 - p * 2.8);
  const revealOverlay = Math.max(0, (p - 0.55) / 0.45);

  return (
    <section
      ref={sectionRef}
      aria-label="Scroll mask typographic reveal"
      className="relative h-[220vh] w-full bg-[#070605]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Background Full-Bleed Image revealed as text zooms past */}
        <img
          src="/images/cinema-break.jpg"
          alt="Golden flaky croissant pulled apart"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{
            opacity: revealOverlay * 0.78,
            transform: `scale(${imgScale})`,
          }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#070605] via-transparent to-[#070605]"
          style={{ opacity: revealOverlay }}
        />

        {/* Giant SVG Clipped Word Reveal — EXACT match to reference frame 09! */}
        <div
          className="relative z-10 w-full max-w-[1400px] px-4 flex flex-col items-center justify-center pointer-events-none select-none will-change-transform"
          style={{
            transform: `scale(${scale})`,
            opacity: 1 - Math.max(0, (p - 0.72) / 0.28),
          }}
        >
          <svg
            viewBox="0 0 1200 280"
            className="w-full h-auto"
            role="img"
            aria-label="DORÉE"
          >
            <defs>
              <clipPath id="doree-word-clip">
                <text
                  x="600"
                  y="218"
                  textAnchor="middle"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontWeight="700"
                  fontSize="248"
                  letterSpacing="12"
                >
                  DORÉE
                </text>
              </clipPath>
            </defs>
            <image
              href="/images/cinema-break.jpg"
              x={-80 + p * 80}
              y={-40 + p * 35}
              width="1360"
              height="380"
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#doree-word-clip)"
            />
            <text
              x="600"
              y="218"
              textAnchor="middle"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontWeight="700"
              fontSize="248"
              letterSpacing="12"
              fill="none"
              stroke="rgba(230,194,122,0.3)"
              strokeWidth="1.5"
            >
              DORÉE
            </text>
          </svg>
        </div>

        <p
          className="absolute bottom-14 left-1/2 -translate-x-1/2 z-20 font-mono text-[10px] tracking-[0.26em] uppercase text-[#a89989]"
          style={{ opacity: subtitleOpacity }}
        >
          Scroll into the crumb
        </p>

        {/* Emerging caption once image opens full-screen */}
        <div
          className="absolute z-20 text-center px-6 pointer-events-none"
          style={{
            opacity: Math.max(0, (p - 0.62) / 0.3),
            transform: `translateY(${(1 - Math.max(0, (p - 0.62) / 0.38)) * 28}px)`,
          }}
        >
          <p className="font-serif italic text-[clamp(2rem,4.5vw,3.8rem)] text-[#f8f1e6] drop-shadow-[0_12px_40px_rgba(0,0,0,0.9)]">
            Pulled warm from the stone.{' '}
            <span className="text-[#e6c27a]">Never reheated.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
