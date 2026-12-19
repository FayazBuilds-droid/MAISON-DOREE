import { useEffect, useRef } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onExplore: () => void;
  onOrderBox: () => void;
}

export function Hero({ onExplore, onOrderBox }: HeroProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const metaRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial entrance choreography
      gsap.from('.hero-reveal', {
        y: 44,
        opacity: 0,
        duration: 1.15,
        stagger: 0.11,
        ease: 'power3.out',
        delay: 0.12,
      });

      // Scrolltide-style pinned hero camera zoom & parallax depth
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.7,
        },
      });

      tl.to(
        bgImageRef.current,
        {
          scale: 1.2,
          yPercent: 9,
          rotate: 1.2,
          filter: 'brightness(0.45) contrast(1.08)',
          ease: 'none',
        },
        0
      )
        .to(
          headlineRef.current,
          {
            yPercent: -24,
            opacity: 0.08,
            ease: 'none',
          },
          0
        )
        .to(
          ctaRef.current,
          {
            yPercent: -35,
            opacity: 0,
            ease: 'none',
          },
          0
        )
        .to(
          metaRightRef.current,
          {
            yPercent: -18,
            opacity: 0,
            ease: 'none',
          },
          0
        )
        .to(
          scrollHintRef.current,
          {
            opacity: 0,
            y: 20,
            ease: 'none',
          },
          0
        );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={wrapperRef}
      className="relative h-[165vh] w-full"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        {/* Background Studio Croissant Photograph */}
        <div className="absolute inset-0 z-0">
          <img
            ref={bgImageRef}
            src="/images/hero-croissant.jpg"
            alt="Floating golden French butter croissant dusted with flour"
            className="w-full h-full object-cover object-center sm:object-[68%_center] will-change-transform brightness-[0.82]"
          />
          {/* Rich atmospheric editorial vignettes for seamless obsidian blend */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0806]/95 via-[#0b0806]/58 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0806] via-transparent to-[#0b0806]/55" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_46%,rgba(216,165,93,0.14),transparent_52%)]" />
        </div>

        {/* Hero Typography & Actions */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 pt-20 grid grid-cols-1 lg:grid-cols-12 items-end gap-10">
          <div className="lg:col-span-8">
            <div ref={headlineRef} className="will-change-transform">
              <div className="hero-reveal inline-flex items-center gap-2.5 rounded-full border border-[#d8a55d]/35 bg-[#150f0b]/65 backdrop-blur-md px-3.5 py-1.5 mb-7">
                <Sparkles className="w-3.5 h-3.5 text-[#d8a55d]" />
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#e6d5be]">
                  Small-Batch Hearth · Morning Drop Live
                </span>
              </div>

              <h1 className="hero-reveal font-serif font-light text-[#f8f1e6] leading-[0.88] tracking-[-0.025em] text-[clamp(3.6rem,9.2vw,8.6rem)]">
                Sculpted in
                <span className="block italic text-[#e5be82] font-normal">
                  Quiet Gold.
                </span>
              </h1>

              <p className="hero-reveal mt-7 max-w-[490px] text-[15px] sm:text-[16px] leading-[1.7] text-[#c7b9a8] font-light">
                Artisanal laminated viennoiserie, 36-hour wild rye sourdough, and
                mirror-glazed patisserie—hand-turned before dawn and delivered
                while the crust still sings.
              </p>
            </div>

            <div
              ref={ctaRef}
              className="hero-reveal mt-10 flex flex-wrap items-center gap-4 will-change-transform"
            >
              <button
                type="button"
                onClick={onExplore}
                className="group inline-flex items-center gap-3 rounded-full bg-[#d8a55d] hover:bg-[#e5b874] text-[#0b0806] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 shadow-[0_12px_40px_rgba(216,165,93,0.28)] cursor-pointer"
              >
                Explore Daily Bake
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onOrderBox}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#f5ede1]/25 bg-[#140f0c]/55 hover:bg-[#1e1712]/80 hover:border-[#d8a55d]/60 backdrop-blur-md text-[#f5ede1] px-6 py-3.5 text-xs tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer"
              >
                Reserve Gift Box · $54
              </button>
            </div>
          </div>

          {/* Right-hand Scrolltide Telemetry Card */}
          <div
            ref={metaRightRef}
            className="hero-reveal hidden lg:flex lg:col-span-4 justify-end will-change-transform"
          >
            <div className="w-[260px] rounded-2xl border border-[#d8a55d]/22 bg-[#120d0a]/55 backdrop-blur-xl p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#d8a55d]">
                  Live Oven
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-mono text-[#e5d9c8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d8a55d] animate-pulse" />
                  210°C
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#9d8f80]">Butterfat AOP</span>
                  <span className="font-mono text-[#f5ede1]">84.0%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9d8f80]">Cold Fermentation</span>
                  <span className="font-mono text-[#f5ede1]">36 hrs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9d8f80]">Next Warm Drop</span>
                  <span className="font-mono text-[#e5be82]">10:00 AM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div
          ref={scrollHintRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 pointer-events-none"
        >
          <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#b5a594]">
            Scroll to descend
          </span>
          <div className="h-10 w-[1px] bg-white/15 relative overflow-hidden">
            <div className="absolute inset-0 bg-[#d8a55d] animate-scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
