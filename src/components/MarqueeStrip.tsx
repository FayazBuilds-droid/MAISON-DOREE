export function MarqueeStrip() {
  const items = [
    'AOP Normandy Butter',
    '36-Hour Wild Rye Levain',
    'Stone-Milled T65 Flour',
    'Deck-Baked on Lava Hearth',
    '24k Edible Gold Finish',
    'Small-Batch Dawn Courier',
  ];

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="relative z-10 w-full overflow-hidden border-y border-[#d8a55d]/16 bg-[#0f0b08]/80 backdrop-blur-md py-4">
      <div className="flex w-max animate-marquee">
        {repeated.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-8 px-4 shrink-0">
            <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#c9b9a6]">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-[#d8a55d]" />
          </div>
        ))}
      </div>
    </div>
  );
}
