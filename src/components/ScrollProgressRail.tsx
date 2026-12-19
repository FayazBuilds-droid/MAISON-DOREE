import { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'top', num: '00' },
  { id: 'atelier', num: '01' },
  { id: 'collection', num: '02' },
  { id: 'loupe', num: '03' },
  { id: 'gifting', num: '04' },
];

export function ScrollProgressRail() {
  const [pct, setPct] = useState(0);
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setPct(Math.round((window.scrollY / maxScroll) * 100));

      const probe = window.scrollY + window.innerHeight * 0.4;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.offsetTop <= probe) {
          setActiveId(CHAPTERS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      aria-label="Page scroll progress"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-4"
    >
      <div className="h-24 w-[1px] bg-white/12 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 bg-[#d8a55d] transition-[height] duration-150"
          style={{ height: `${pct}%` }}
        />
      </div>

      <div className="flex flex-col gap-2">
        {CHAPTERS.map((ch) => (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className={`font-mono text-[9px] tracking-[0.14em] transition-colors ${
              activeId === ch.id ? 'text-[#d8a55d]' : 'text-[#6c6055] hover:text-[#bfb09e]'
            }`}
          >
            {ch.num}
          </a>
        ))}
      </div>

      <span className="font-mono text-[9px] tracking-[0.1em] text-[#a89989] mt-1">
        {String(pct).padStart(2, '0')}%
      </span>
    </aside>
  );
}
