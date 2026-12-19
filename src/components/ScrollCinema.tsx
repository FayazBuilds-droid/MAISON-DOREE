import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Play, Rewind, FastForward, Film } from 'lucide-react';

export interface CinemaScene {
  id: string;
  image: string;
  code: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  panX: number; // horizontal camera glide direction
  zoomStart: number;
  zoomEnd: number;
}

const CINEMA_SCENES: CinemaScene[] = [
  {
    id: 'flour',
    image: '/images/cinema-flour.jpg',
    code: 'ACT I · 04:00 AM',
    eyebrow: 'Stone-Milled T65 Wheat',
    title: 'Before Dawn,',
    highlight: 'the Dust.',
    subtitle: 'Scroll down to play the morning reel — scroll up anytime to rewind.',
    panX: 18,
    zoomStart: 1.04,
    zoomEnd: 1.15,
  },
  {
    id: 'lamination',
    image: '/images/cinema-lamination.jpg',
    code: 'ACT II · 04:35 AM',
    eyebrow: '84% AOP Normandy Butter',
    title: 'Twenty-Seven',
    highlight: 'Gold Folds.',
    subtitle: 'Cold-rolled at exactly 12°C for glass-crisp microscopic butter layers.',
    panX: -20,
    zoomStart: 1.06,
    zoomEnd: 1.16,
  },
  {
    id: 'oven',
    image: '/images/cinema-oven.jpg',
    code: 'ACT III · 05:50 AM',
    eyebrow: 'Lava-Stone Deck Hearth',
    title: 'Rise in',
    highlight: 'Amber Heat.',
    subtitle: '210°C radiant steam coaxes every sheet upward into feathered lace.',
    panX: 14,
    zoomStart: 1.03,
    zoomEnd: 1.14,
  },
  {
    id: 'hero',
    image: '/images/hero-croissant.jpg',
    code: 'ACT IV · 06:15 AM',
    eyebrow: 'Maison Dorée Signature',
    title: 'Sculpted in',
    highlight: 'Quiet Gold.',
    subtitle: 'Caramelized shell, honeyed aroma, suspended between fire and air.',
    panX: -12,
    zoomStart: 1.02,
    zoomEnd: 1.13,
  },
  {
    id: 'break',
    image: '/images/cinema-break.jpg',
    code: 'ACT V · 06:30 AM',
    eyebrow: 'High-Speed Crumb Study',
    title: 'Hear the',
    highlight: 'Crust Sing.',
    subtitle: 'Shattering golden shards revealing a weightless honeycomb interior.',
    panX: 18,
    zoomStart: 1.04,
    zoomEnd: 1.16,
  },
  {
    id: 'sourdough',
    image: '/images/sourdough-boule.jpg',
    code: 'ACT VI · 07:00 AM',
    eyebrow: '12-Year Wild Rye Levain',
    title: 'Thirty-Six Hours',
    highlight: 'of Cold.',
    subtitle: 'Blistered mahogany ear scored by hand just before meeting the stone.',
    panX: -15,
    zoomStart: 1.05,
    zoomEnd: 1.14,
  },
  {
    id: 'brioche',
    image: '/images/cardamom-brioche.jpg',
    code: 'ACT VII · 07:30 AM',
    eyebrow: 'Freshly Crushed Green Pods',
    title: 'Braided in',
    highlight: 'Cardamom.',
    subtitle: 'Orange blossom glaze sparkling across pearl sugar and warm steam.',
    panX: 16,
    zoomStart: 1.04,
    zoomEnd: 1.15,
  },
  {
    id: 'pistachio',
    image: '/images/pistachio-paris-brest.jpg',
    code: 'ACT VIII · 09:30 AM',
    eyebrow: 'Sicilian Bronte Praline',
    title: 'Velvet Green',
    highlight: 'Paris-Brest.',
    subtitle: 'Crisp choux crown piped generously with roasted pistachio mousseline.',
    panX: -18,
    zoomStart: 1.04,
    zoomEnd: 1.14,
  },
  {
    id: 'tart',
    image: '/images/raspberry-tart.jpg',
    code: 'ACT IX · 11:00 AM',
    eyebrow: '72% Valrhona · 24k Gold',
    title: 'Dark Cacao,',
    highlight: 'Ruby Glow.',
    subtitle: 'Mirror ganache and heritage raspberries finished with edible gold leaf.',
    panX: 12,
    zoomStart: 1.05,
    zoomEnd: 1.16,
  },
  {
    id: 'giftbox',
    image: '/images/gift-box.jpg',
    code: 'FINALE · DAWN COURIER',
    eyebrow: 'The Morning Ritual Box',
    title: 'Sealed Warm,',
    highlight: 'Yours at Sunrise.',
    subtitle: 'Eight signature bakes in our matte-obsidian folio box — delivered daily.',
    panX: -10,
    zoomStart: 1.03,
    zoomEnd: 1.11,
  },
];

const TOTAL_FRAMES = 450; // Virtual cinema reel frame count (18.75s @ 24fps)

interface MotesData {
  x: number;
  y: number;
  r: number;
  speed: number;
  driftX: number;
  alpha: number;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number,
  scale: number,
  offsetX: number,
  offsetY: number,
  alpha: number
) {
  if (!img.complete || img.naturalWidth === 0 || alpha <= 0.004) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = cw / ch;

  let drawW = cw;
  let drawH = ch;
  if (canvasRatio > imgRatio) {
    drawW = cw;
    drawH = cw / imgRatio;
  } else {
    drawH = ch;
    drawW = ch * imgRatio;
  }

  drawW *= scale;
  drawH *= scale;

  const dx = (cw - drawW) / 2 + offsetX;
  const dy = (ch - drawH) / 2 + offsetY;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, dx, dy, drawW, drawH);
  ctx.restore();
}

function formatTimecode(progress: number): string {
  const totalSec = progress * 18;
  const sec = Math.floor(totalSec);
  const frames = Math.floor((totalSec - sec) * 24);
  return `00:${String(sec).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
}

interface ScrollCinemaProps {
  onExplore: () => void;
  onOrderBox: () => void;
}

export function ScrollCinema({ onExplore, onOrderBox }: ScrollCinemaProps) {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const progressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const lastDirectionRef = useRef<'idle' | 'forward' | 'rewind'>('idle');
  const lastDirChangeAt = useRef(0);

  const [uiState, setUiState] = useState({
    progress: 0,
    sceneIndex: 0,
    direction: 'idle' as 'idle' | 'forward' | 'rewind',
    loadedCount: 0,
  });

  // Preload all cinema keyframe photographs once
  useEffect(() => {
    let loaded = 0;
    const imgs = CINEMA_SCENES.map((scene) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = scene.image;
      img.onload = () => {
        loaded += 1;
        setUiState((prev) => ({ ...prev, loadedCount: loaded }));
      };
      return img;
    });
    imagesRef.current = imgs;
  }, []);

  // Main retina canvas bidirectional scroll-scrub engine
  useEffect(() => {
    const canvas = canvasRef.current;
    const track = trackRef.current;
    if (!canvas || !track) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Seed deterministic floating flour / golden ember motes tied directly to scroll progress
    const motes: MotesData[] = Array.from({ length: 65 }, (_, i) => {
      const s = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const t = (Math.sin(i * 78.233) * 43758.5453) % 1;
      const u = (Math.sin(i * 39.425) * 43758.5453) % 1;
      return {
        x: Math.abs(s),
        y: Math.abs(t),
        r: 1 + Math.abs(u) * 3.1,
        speed: 0.6 + Math.abs(s) * 2.1,
        driftX: (t - 0.5) * 0.16,
        alpha: 0.14 + Math.abs(u) * 0.4,
      };
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const computeScrollTarget = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      targetProgressRef.current = Math.min(1, Math.max(0, raw));
    };

    resize();
    computeScrollTarget();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', computeScrollTarget, { passive: true });

    let rafId = 0;
    let lastUiCommit = 0;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      const prev = progressRef.current;
      const target = targetProgressRef.current;

      // Buttery cinema scrub inertia — smoothly plays forward AND rewinds backward!
      const next = prev + (target - prev) * 0.095;
      progressRef.current = Math.abs(target - next) < 0.0002 ? target : next;
      const delta = progressRef.current - prev;

      if (Math.abs(delta) > 0.00025) {
        lastDirectionRef.current = delta > 0 ? 'forward' : 'rewind';
        lastDirChangeAt.current = now;
      } else if (now - lastDirChangeAt.current > 750) {
        lastDirectionRef.current = 'idle';
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      const p = progressRef.current;

      ctx.fillStyle = '#0b0806';
      ctx.fillRect(0, 0, w, h);

      // Map global progress [0..1] across scene segments with smooth optical cross-dissolve
      const count = CINEMA_SCENES.length;
      const scaled = p * (count - 1);
      const idxA = Math.min(count - 1, Math.floor(scaled));
      const idxB = Math.min(count - 1, idxA + 1);
      const localT = scaled - idxA;

      // Smooth cubic cross-dissolve window in middle-to-end of each segment
      const blendStart = 0.28;
      const rawBlend = Math.min(1, Math.max(0, (localT - blendStart) / (1 - blendStart)));
      const smoothBlend = rawBlend * rawBlend * (3 - 2 * rawBlend);

      const sceneA = CINEMA_SCENES[idxA];
      const sceneB = CINEMA_SCENES[idxB];
      const imgA = imagesRef.current[idxA];
      const imgB = imagesRef.current[idxB];

      // Draw current outgoing cinema frame with dolly zoom & pan
      if (imgA) {
        const scaleA = sceneA.zoomStart + (sceneA.zoomEnd - sceneA.zoomStart) * localT;
        const panXA = sceneA.panX * (localT - 0.5);
        const panYA = (localT - 0.5) * -14;
        drawCoverImage(ctx, imgA, w, h, scaleA, panXA, panYA, 1);
      }

      // Blend incoming cinema frame seamlessly on top
      if (imgB && idxB !== idxA && smoothBlend > 0.004) {
        const scaleB = sceneB.zoomStart + (sceneB.zoomEnd - sceneB.zoomStart) * (localT * 0.25);
        const panXB = sceneB.panX * (localT * 0.25 - 0.5);
        const panYB = (localT * 0.25 - 0.5) * -10;
        drawCoverImage(ctx, imgB, w, h, scaleB, panXB, panYB, smoothBlend);
      }

      // Subtle warm golden light-leak flare peaking softly at cut transitions
      const cutPeak = Math.sin(smoothBlend * Math.PI);
      if (cutPeak > 0.02) {
        const flareX = w * (0.28 + p * 0.48);
        const flareY = h * 0.44;
        const grad = ctx.createRadialGradient(flareX, flareY, 0, flareX, flareY, w * 0.55);
        grad.addColorStop(0, `rgba(229, 178, 98, ${cutPeak * 0.14})`);
        grad.addColorStop(0.5, `rgba(184, 111, 62, ${cutPeak * 0.06})`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Dark cinematic radial vignette so editorial typography always pops crisply
      const vig = ctx.createRadialGradient(w * 0.55, h * 0.48, w * 0.12, w * 0.5, h * 0.5, w * 0.78);
      vig.addColorStop(0, 'rgba(11, 8, 6, 0.12)');
      vig.addColorStop(0.62, 'rgba(11, 8, 6, 0.48)');
      vig.addColorStop(1, 'rgba(11, 8, 6, 0.88)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      // Left-side text protection gradient
      const leftGrad = ctx.createLinearGradient(0, 0, w * 0.62, 0);
      leftGrad.addColorStop(0, 'rgba(11, 8, 6, 0.88)');
      leftGrad.addColorStop(0.55, 'rgba(11, 8, 6, 0.42)');
      leftGrad.addColorStop(1, 'rgba(11, 8, 6, 0)');
      ctx.fillStyle = leftGrad;
      ctx.fillRect(0, 0, w * 0.65, h);

      // Scroll-locked golden flour dust / cinema bokeh motes (fly forward on scroll down, backward on rewind!)
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const yRaw = (m.y - p * m.speed * 1.45) % 1;
        const my = (yRaw < 0 ? yRaw + 1 : yRaw) * h;
        const xRaw = (m.x + p * m.driftX * 3.5) % 1;
        const mx = (xRaw < 0 ? xRaw + 1 : xRaw) * w;

        const radial = ctx.createRadialGradient(mx, my, 0, mx, my, m.r * 2.2);
        radial.addColorStop(0, `rgba(248, 222, 175, ${m.alpha})`);
        radial.addColorStop(0.5, `rgba(216, 165, 93, ${m.alpha * 0.45})`);
        radial.addColorStop(1, 'rgba(216, 165, 93, 0)');
        ctx.fillStyle = radial;
        ctx.beginPath();
        ctx.arc(mx, my, m.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Throttle React HUD state updates cleanly (~24fps) while canvas runs at full 60fps
      if (now - lastUiCommit > 42) {
        lastUiCommit = now;
        const activeScene = Math.min(count - 1, Math.round(scaled));
        setUiState((prevState) => {
          if (
            Math.abs(prevState.progress - p) < 0.001 &&
            prevState.sceneIndex === activeScene &&
            prevState.direction === lastDirectionRef.current
          ) {
            return prevState;
          }
          return {
            ...prevState,
            progress: p,
            sceneIndex: activeScene,
            direction: lastDirectionRef.current,
          };
        });
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', computeScrollTarget);
    };
  }, []);

  const activeScene = CINEMA_SCENES[uiState.sceneIndex];
  const frameNum = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(uiState.progress * (TOTAL_FRAMES - 1)) + 1));

  // Click any scene tick on the bottom film scrubber to jump smoothly (forward or backward)
  const jumpToScene = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const scrollable = track.offsetHeight - window.innerHeight;
    const targetTop = track.offsetTop + (index / (CINEMA_SCENES.length - 1)) * scrollable;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  // Interactive scrub directly by clicking/dragging the timeline track
  const handleScrubBar = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const scrollable = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: track.offsetTop + ratio * scrollable, behavior: 'auto' });
  };

  const allLoaded = uiState.loadedCount >= CINEMA_SCENES.length;

  return (
    <section
      id="top"
      ref={trackRef}
      aria-label="Scroll-controlled bakery cinema reel"
      className="relative h-[560vh] w-full bg-[#0b0806]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Full-bleed retina HTML5 Canvas playing frames forward/backward with scroll */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
        />

        {/* Subtle 2.39:1 Anamorphic Cinema Letterbox Bars */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[4vh] sm:h-[5.5vh] bg-[#060403]/92 border-b border-white/[0.06] z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[4vh] sm:h-[5.5vh] bg-[#060403]/92 border-t border-white/[0.06] z-10"
        />

        {/* Bottom & Top safety vignettes for crisp HUD */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#060403]/95 via-[#060403]/45 to-transparent z-10"
        />

        {/* Center-Left Dynamic Cinema Subtitle Overlay */}
        <div className="relative z-20 h-full mx-auto max-w-[1380px] px-5 sm:px-8 flex flex-col justify-center">
          <div className="max-w-[700px] transition-all duration-500">
            {/* Act Badge + Direction Status Pill */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d8a55d]/40 bg-[#120d0a]/72 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] tracking-[0.22em] uppercase text-[#e5be82]">
                <Film className="w-3.5 h-3.5 text-[#d8a55d]" />
                {activeScene.code}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase backdrop-blur-md transition-all duration-200 ${
                  uiState.direction === 'rewind'
                    ? 'border-sky-400/45 bg-sky-950/55 text-sky-200'
                    : uiState.direction === 'forward'
                    ? 'border-emerald-400/45 bg-emerald-950/55 text-emerald-200'
                    : 'border-white/15 bg-[#120d0a]/55 text-[#c2b3a1]'
                }`}
              >
                {uiState.direction === 'rewind' ? (
                  <>
                    <Rewind className="w-3 h-3" />
                    Rewinding
                  </>
                ) : uiState.direction === 'forward' ? (
                  <>
                    <FastForward className="w-3 h-3" />
                    Playing Forward
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    Scroll to Scrub
                  </>
                )}
              </span>
            </div>

            {/* Keyed Scene Headline for Smooth Cinema Cut Transition */}
            <div key={activeScene.id} className="animate-[cinemaFade_0.55s_cubic-bezier(0.22,1,0.36,1)]">
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#cbbba8] mb-3">
                {activeScene.eyebrow}
              </p>

              <h1 className="font-serif font-light text-[#f9f3ea] leading-[0.88] tracking-[-0.025em] text-[clamp(3.2rem,8.4vw,7.8rem)] drop-shadow-[0_12px_36px_rgba(0,0,0,0.65)]">
                {activeScene.title}
                <span className="block italic text-[#e7bf80] font-normal">
                  {activeScene.highlight}
                </span>
              </h1>

              <p className="mt-6 max-w-[490px] text-sm sm:text-[16px] leading-[1.7] text-[#d0c2b2] font-light drop-shadow-[0_4px_16px_rgba(0,0,0,0.75)]">
                {activeScene.subtitle}
              </p>
            </div>

            {/* Persistent Quick Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#d8a55d] hover:bg-[#e9c07f] text-[#0b0806] px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-all shadow-[0_12px_36px_rgba(216,165,93,0.32)] cursor-pointer"
              >
                Shop Daily Bake
                <ChevronDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOrderBox}
                className="inline-flex items-center gap-2 rounded-full border border-[#f5ede1]/28 bg-[#120d0a]/60 hover:border-[#d8a55d]/65 backdrop-blur-md text-[#f5ede1] px-5 py-3 text-xs tracking-[0.16em] uppercase transition-all cursor-pointer"
              >
                Reserve Gift Box · $54
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Cinema Film Reel Scrubber & Timecode HUD */}
        <div className="absolute bottom-[5.5vh] sm:bottom-[7vh] left-0 right-0 z-20 mx-auto max-w-[1380px] px-5 sm:px-8">
          {/* Interactive Progress Scrubber Track */}
          <div
            role="slider"
            aria-label="Cinema reel timeline scrubber"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(uiState.progress * 100)}
            tabIndex={0}
            onClick={handleScrubBar}
            className="group relative h-6 flex items-center cursor-pointer"
          >
            <div className="w-full h-[2px] bg-white/20 rounded-full overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-[#b86f3e] via-[#d8a55d] to-[#f4d7a3] transition-[width] duration-75"
                style={{ width: `${uiState.progress * 100}%` }}
              />
            </div>

            {/* Scene Keyframe Dots */}
            {CINEMA_SCENES.map((scene, idx) => {
              const leftPct = (idx / (CINEMA_SCENES.length - 1)) * 100;
              const isPast = idx <= uiState.sceneIndex;
              const isCurrent = idx === uiState.sceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  title={`${scene.title} ${scene.highlight}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    jumpToScene(idx);
                  }}
                  style={{ left: `${leftPct}%` }}
                  className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200 cursor-pointer ${
                    isCurrent
                      ? 'w-3.5 h-3.5 bg-[#f4d7a3] shadow-[0_0_16px_rgba(244,215,163,0.9)] ring-4 ring-[#d8a55d]/28'
                      : isPast
                      ? 'w-2 h-2 bg-[#d8a55d] hover:scale-150'
                      : 'w-1.5 h-1.5 bg-white/40 hover:bg-white hover:scale-150'
                  }`}
                />
              );
            })}
          </div>

          {/* Telemetry Readout Row */}
          <div className="mt-2 flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-[#c4b4a2]">
            <div className="flex items-center gap-4">
              <span className="text-[#e7bf80]">{formatTimecode(uiState.progress)}</span>
              <span className="hidden sm:inline text-[#7d7062]">/</span>
              <span className="hidden sm:inline">00:18:00</span>
              <span className="hidden md:inline text-[#8d7f70]">
                FRAME {String(frameNum).padStart(3, '0')} / {TOTAL_FRAMES}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden sm:inline text-[#a89989]">
                {allLoaded
                  ? `REEL READY · ${CINEMA_SCENES.length}/${CINEMA_SCENES.length} SCENES`
                  : `LOADING REEL · ${uiState.loadedCount}/${CINEMA_SCENES.length}`}
              </span>
              <button
                type="button"
                onClick={onExplore}
                className="text-[#e7bf80] hover:text-white transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                Skip Reel
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
