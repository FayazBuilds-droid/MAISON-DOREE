import { useRef, useState } from 'react';
import { ScanEye } from 'lucide-react';
import { LOUPE_SPECIMENS } from '../data/products';

export function CraftLoupe() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lens, setLens] = useState({ active: false, x: 50, y: 50 });
  const stageRef = useRef<HTMLDivElement>(null);

  const active = LOUPE_SPECIMENS[selectedIdx];

  const updatePointer = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    setLens({ active: true, x, y });
  };

  return (
    <section id="loupe" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Controls */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] uppercase text-[#d8a55d]">
              <ScanEye className="w-3.5 h-3.5" />
              03 · Interactive Specimen Loupe
            </span>

            <h2 className="mt-4 font-serif font-light text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[0.98] tracking-[-0.02em] text-[#f8f1e6]">
              Inspect Every
              <span className="italic text-[#e5be82]"> Layer.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-[1.72] text-[#b0a08f] max-w-[420px]">
              Glide your cursor across the plate to activate our 2.4× optical
              patisserie loupe. Built to honor the honeycomb butter strata,
              mirror glazes, and blistered sourdough ears we bake each morning.
            </p>

            {/* Specimen Selector */}
            <div className="mt-9 space-y-2.5">
              {LOUPE_SPECIMENS.map((spec, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={spec.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left flex items-center justify-between px-5 py-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'border-[#d8a55d]/55 bg-[#1b140f]/90 shadow-[0_12px_36px_rgba(216,165,93,0.12)]'
                        : 'border-white/8 bg-[#120d0a]/55 hover:border-white/22 hover:bg-[#16100c]/75'
                    }`}
                  >
                    <div>
                      <p
                        className={`font-serif text-xl ${
                          isSelected ? 'text-[#f8f1e6]' : 'text-[#c4b5a3]'
                        }`}
                      >
                        {spec.label}
                      </p>
                      <p className="text-xs text-[#948576] mt-0.5">{spec.detail}</p>
                    </div>
                    <span
                      className={`font-mono text-[10px] tracking-[0.16em] ${
                        isSelected ? 'text-[#d8a55d]' : 'text-[#6c6055]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Interactive Optical Loupe Stage */}
          <div className="lg:col-span-7">
            <div
              ref={stageRef}
              onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
              onMouseLeave={() => setLens((l) => ({ ...l, active: false }))}
              onTouchMove={(e) => {
                const t = e.touches[0];
                if (t) updatePointer(t.clientX, t.clientY);
              }}
              onTouchEnd={() => setLens((l) => ({ ...l, active: false }))}
              className="relative aspect-[16/12] sm:aspect-[16/11] w-full rounded-[32px] overflow-hidden border border-[#d8a55d]/28 bg-[#0e0a08] shadow-[0_36px_100px_rgba(0,0,0,0.72)] cursor-none select-none"
            >
              <img
                src={active.image}
                alt={active.label}
                className="w-full h-full object-cover pointer-events-none"
                draggable={false}
              />

              {/* Subtle resting badge */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between pointer-events-none">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#e6d5be] bg-[#0b0806]/70 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full">
                  {active.coords}
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#d8a55d] bg-[#0b0806]/70 backdrop-blur-md border border-[#d8a55d]/35 px-3.5 py-1.5 rounded-full">
                  {lens.active ? '2.4× Optics Active' : 'Hover to Magnify'}
                </span>
              </div>

              {/* Optical Magnifying Glass Lens */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute w-48 h-48 sm:w-56 sm:h-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#e5be82]/85 shadow-[0_0_0_1px_rgba(0,0,0,0.5),0_20px_50px_rgba(0,0,0,0.75),inset_0_0_32px_rgba(235,195,128,0.2)] transition-opacity duration-200 ${
                  lens.active ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  left: `${lens.x}%`,
                  top: `${lens.y}%`,
                  backgroundImage: `url(${active.image})`,
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '240% 240%',
                  backgroundPosition: `${lens.x}% ${lens.y}%`,
                }}
              >
                {/* Glass highlight & subtle crosshair */}
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_28%,rgba(255,250,240,0.28),transparent_48%)]" />
                <div className="absolute top-1/2 left-1/2 w-5 h-[1px] -translate-x-1/2 -translate-y-1/2 bg-[#e5be82]/45" />
                <div className="absolute top-1/2 left-1/2 w-[1px] h-5 -translate-x-1/2 -translate-y-1/2 bg-[#e5be82]/45" />
              </div>

              {/* Bottom caption */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between pointer-events-none">
                <div className="rounded-2xl bg-[#0b0806]/72 backdrop-blur-md border border-white/10 px-4 py-2.5">
                  <p className="font-serif text-lg text-[#f8f1e6] leading-tight">
                    {active.label}
                  </p>
                  <p className="text-[11px] text-[#b4a493] mt-0.5">{active.detail}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
