import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CRAFT_CHAPTERS } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

export function AtelierStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.atelier-chapter');
      cards.forEach((card) => {
        const img = card.querySelector<HTMLElement>('.atelier-img');
        const text = card.querySelector<HTMLElement>('.atelier-text');

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.16, yPercent: -6 },
            {
              scale: 1,
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            }
          );
        }

        if (text) {
          gsap.fromTo(
            text,
            { y: 56, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 78%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="atelier"
      ref={sectionRef}
      className="relative z-10 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16 border-b border-white/10">
          <div>
            <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#d8a55d]">
              01 · The Atelier
            </span>
            <h2 className="mt-4 font-serif font-light text-[clamp(2.6rem,5.4vw,4.9rem)] leading-[0.95] tracking-[-0.02em] text-[#f8f1e6]">
              Craft Measured in
              <span className="italic text-[#e5be82]"> Patience.</span>
            </h2>
          </div>
          <p className="max-w-[380px] text-sm sm:text-[15px] leading-[1.7] text-[#a99a89]">
            Every pastry is an exercise in thermal precision, cultured butter, and
            wild fermentation. Scroll through the three chapters of our morning ritual.
          </p>
        </div>

        {/* Staggered Scroll-Driven Chapters */}
        <div className="mt-20 space-y-28 sm:space-y-36">
          {CRAFT_CHAPTERS.map((chapter, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={chapter.index}
                className="atelier-chapter grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Parallax Masked Frame */}
                <div
                  className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="group relative aspect-[4/4.2] sm:aspect-[16/13] rounded-3xl overflow-hidden border border-[#d8a55d]/22 bg-[#140f0c] shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      className="atelier-img w-full h-full object-cover will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0806]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#e6d5be] bg-[#0b0806]/65 backdrop-blur-md border border-white/12 px-3 py-1.5 rounded-full">
                        {chapter.caption}
                      </span>
                      <span className="font-serif italic text-xl text-[#e5be82]">
                        {chapter.index}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Copy & Big Metric */}
                <div
                  className={`atelier-text lg:col-span-6 ${
                    reverse ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#d8a55d]">
                      {chapter.index} / {chapter.tag}
                    </span>
                    <span className="h-[1px] w-12 bg-[#d8a55d]/45" />
                  </div>

                  <h3 className="font-serif font-light text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.03] tracking-[-0.015em] text-[#f8f1e6]">
                    {chapter.title}
                  </h3>

                  <p className="mt-6 text-[15px] sm:text-base leading-[1.78] text-[#b8a998] max-w-[500px]">
                    {chapter.copy}
                  </p>

                  <div className="mt-10 pt-8 border-t border-white/10 flex items-baseline gap-5">
                    <span className="font-serif italic text-[clamp(3rem,5vw,4.2rem)] leading-none text-[#e5be82]">
                      {chapter.metric}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#9d8e7e]">
                      {chapter.metricLabel}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
