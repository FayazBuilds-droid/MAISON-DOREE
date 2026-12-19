import { useEffect, useRef, useState } from 'react';

type Token =
  | { type: 'word'; text: string; italic?: boolean; gold?: boolean }
  | { type: 'img'; src: string; alt: string };

const TOKENS: Token[] = [
  { type: 'word', text: 'Every' },
  { type: 'word', text: 'morning' },
  { type: 'word', text: 'starts' },
  { type: 'word', text: 'the' },
  { type: 'word', text: 'night' },
  { type: 'word', text: 'before.' },
  { type: 'img', src: '/images/cinema-flour.jpg', alt: 'Artisan flour cloud' },
  { type: 'word', text: 'Flour' },
  { type: 'word', text: 'rests' },
  { type: 'word', text: 'in' },
  { type: 'word', text: 'cold' },
  { type: 'word', text: 'wild' },
  { type: 'word', text: 'levain,' },
  { type: 'word', text: 'Normandy' },
  { type: 'word', text: 'butter' },
  { type: 'word', text: 'is' },
  { type: 'word', text: 'folded' },
  { type: 'img', src: '/images/cinema-lamination.jpg', alt: 'Laminated butter folds' },
  { type: 'word', text: 'twenty-seven' },
  { type: 'word', text: 'times' },
  { type: 'word', text: 'until' },
  { type: 'word', text: 'the' },
  { type: 'word', text: 'atelier' },
  { type: 'word', text: 'smells' },
  { type: 'word', text: 'like' },
  { type: 'word', text: 'amber.' },
  { type: 'word', text: 'Then' },
  { type: 'word', text: 'we' },
  { type: 'word', text: 'deck-bake' },
  { type: 'word', text: 'on' },
  { type: 'word', text: 'hot' },
  { type: 'word', text: 'lava' },
  { type: 'word', text: 'stone' },
  { type: 'img', src: '/images/cinema-oven.jpg', alt: 'Glow of stone oven' },
  { type: 'word', text: 'and' },
  { type: 'word', text: 'leave' },
  { type: 'word', text: 'it' },
  { type: 'word', text: 'alone', italic: true, gold: true },
  { type: 'word', text: 'to' },
  { type: 'word', text: 'rise.' },
  { type: 'word', text: 'That' },
  { type: 'word', text: 'is' },
  { type: 'word', text: 'lamination', italic: true, gold: true },
  { type: 'word', text: '—' },
  { type: 'word', text: 'the' },
  { type: 'word', text: 'oldest' },
  { type: 'word', text: 'craft' },
  { type: 'word', text: 'in' },
  { type: 'word', text: 'Paris,' },
  { type: 'word', text: 'and' },
  { type: 'word', text: 'the' },
  { type: 'word', text: 'only' },
  { type: 'word', text: 'one' },
  { type: 'word', text: 'we' },
  { type: 'word', text: 'use.' },
];

export function CraftManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, -rect.top / scrollable)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="atelier"
      ref={sectionRef}
      aria-label="Bakery craft manifesto"
      className="relative h-[220vh] w-full bg-[#070605]"
    >
      <div className="sticky top-0 h-screen flex items-center">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#e6c27a]">
              01 — The Craft
            </span>
            <span className="h-[1px] w-16 bg-white/15" />
          </div>

          <p className="font-serif font-light text-[clamp(1.85rem,4.1vw,3.65rem)] leading-[1.24] tracking-[-0.015em]">
            {TOKENS.map((token, idx) => {
              const start = (idx / TOKENS.length) * 0.88;
              const end = start + 0.08;
              const local = Math.min(1, Math.max(0, (progress - start) / (end - start)));
              const opacity = 0.14 + local * 0.86;

              if (token.type === 'img') {
                return (
                  <span
                    key={idx}
                    className="inline-flex align-middle mx-2 sm:mx-3 -mt-1.5 rounded-full overflow-hidden border border-[#e6c27a]/35 transition-transform duration-300"
                    style={{
                      opacity: 0.22 + local * 0.78,
                      transform: `scale(${0.86 + local * 0.14})`,
                      width: 'clamp(46px, 5.2vw, 76px)',
                      height: 'clamp(30px, 3.3vw, 48px)',
                    }}
                  >
                    <img
                      src={token.src}
                      alt={token.alt}
                      className="w-full h-full object-cover"
                    />
                  </span>
                );
              }

              return (
                <span
                  key={idx}
                  className={`inline-block mr-[0.26em] transition-opacity duration-150 ${
                    token.italic ? 'italic' : ''
                  } ${token.gold ? 'text-[#e6c27a]' : 'text-[#f8f1e6]'}`}
                  style={{ opacity }}
                >
                  {token.text}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
