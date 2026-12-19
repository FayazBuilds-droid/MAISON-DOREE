import { useEffect, useRef, useState } from 'react';

interface Ingredient {
  id: string;
  name: string;
  origin: string;
  note: string;
  image: string;
}

const INGREDIENTS: Ingredient[] = [
  {
    id: 'butter',
    name: 'AOP Butter',
    origin: 'Isigny · Normandy',
    note: '84% cultured butterfat churned slowly for hazelnut depth.',
    image: '/images/cinema-lamination.jpg',
  },
  {
    id: 'levain',
    name: 'Wild Levain',
    origin: '12-Year Rye Mother',
    note: 'Fed twice daily at dawn for honeyed acidity and open crumb.',
    image: '/images/sourdough-boule.jpg',
  },
  {
    id: 'flour',
    name: 'T65 Flour',
    origin: 'Stone-Milled Wheat',
    note: 'High-protein heritage grain dusted lightly for crisp golden ears.',
    image: '/images/cinema-flour.jpg',
  },
  {
    id: 'pistachio',
    name: 'Bronte Pistachio',
    origin: 'Sicily · Volcanic Soil',
    note: 'Roasted in small copper pans and stone-ground into velvet praline.',
    image: '/images/pistachio-paris-brest.jpg',
  },
  {
    id: 'cacao',
    name: 'Valrhona 72%',
    origin: 'Grand Cru Dark',
    note: 'Bitter-fruity single-origin couverture finished with 24k gold leaf.',
    image: '/images/raspberry-tart.jpg',
  },
  {
    id: 'cardamom',
    name: 'Green Cardamom',
    origin: 'Idukki · Kerala',
    note: 'Whole pods cracked by mortar minutes before braiding the brioche.',
    image: '/images/cardamom-brioche.jpg',
  },
];

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#*&';

function ScrambleText({ text, trigger }: { text: string; trigger: boolean }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!trigger) {
      setDisplay(text);
      return;
    }
    let frame = 0;
    const total = 18;
    const timer = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / total) * text.length);
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < revealed) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');
      setDisplay(next);
      if (frame >= total) {
        setDisplay(text);
        window.clearInterval(timer);
      }
    }, 28);
    return () => window.clearInterval(timer);
  }, [text, trigger]);

  return <>{display}</>;
}

export function IngredientLedger() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));
      const idx = Math.min(INGREDIENTS.length - 1, Math.floor(p * INGREDIENTS.length));
      setActiveIdx(idx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const current = INGREDIENTS[activeIdx];

  return (
    <section
      id="ingredients"
      ref={sectionRef}
      aria-label="Six essentials toasted every morning"
      className="relative h-[220vh] w-full bg-[#070605]"
    >
      <div className="sticky top-0 h-screen flex items-center">
        <div className="mx-auto w-full max-w-[1380px] px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Sticky Headline + Floating Image */}
          <div className="lg:col-span-5">
            <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#a89989]">
              02 — In The Dough
            </span>
            <h2 className="mt-4 font-serif font-light text-[clamp(2.4rem,4.5vw,4.1rem)] leading-[0.98] text-[#f8f1e6]">
              Six essentials.
              <span className="block italic text-[#e6c27a]">
                Prepared every morning.
              </span>
            </h2>

            <div className="mt-8 relative aspect-[16/11] rounded-3xl overflow-hidden border border-[#e6c27a]/22 bg-[#120e0b] shadow-[0_32px_80px_rgba(0,0,0,0.75)]">
              {INGREDIENTS.map((ing, idx) => (
                <img
                  key={ing.id}
                  src={ing.image}
                  alt={ing.name}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                    idx === activeIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-108'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070605]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#e6c27a]">
                  {current.origin}
                </span>
                <span className="font-serif italic text-lg text-[#f8f1e6]">
                  0{activeIdx + 1} / 0{INGREDIENTS.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Scramble-Decode List — EXACT match to reference frame 11! */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {INGREDIENTS.map((ing, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={ing.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="w-full text-left py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 group cursor-pointer"
                >
                  <div className="flex items-center gap-5">
                    <span
                      className={`font-mono text-[10px] w-6 transition-colors ${
                        isActive ? 'text-[#e6c27a]' : 'text-[#5b5046]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-serif text-2xl sm:text-3xl tracking-[-0.01em] transition-colors ${
                        isActive
                          ? 'text-[#f8f1e6]'
                          : 'text-[#6c6055] group-hover:text-[#bfb09e]'
                      }`}
                    >
                      <ScrambleText text={ing.name} trigger={isActive} />
                    </span>
                  </div>
                  <p
                    className={`text-xs max-w-[300px] sm:text-right transition-all duration-300 ${
                      isActive ? 'text-[#c9b9a6] opacity-100' : 'text-[#5b5046] opacity-55'
                    }`}
                  >
                    {ing.note}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
