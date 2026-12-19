import { useRef, useState } from 'react';
import { Plus, Eye, Check } from 'lucide-react';
import type { Product } from '../data/products';

interface PastryCard3DProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onInspect: (product: Product) => void;
}

export function PastryCard3D({ product, onAddToCart, onInspect }: PastryCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [justAdded, setJustAdded] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = (px - 0.5) * 14;
    const rotX = (0.5 - py) * 12;

    setTransform(
      `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.018, 1.018, 1.018)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onInspect(product)}
      style={{ transform }}
      className="group relative flex flex-col rounded-3xl border border-white/10 hover:border-[#d8a55d]/45 bg-[#130e0b]/82 backdrop-blur-xl overflow-hidden transition-[transform,border-color,box-shadow] duration-200 ease-out shadow-[0_24px_60px_rgba(0,0,0,0.45)] hover:shadow-[0_32px_80px_rgba(216,165,93,0.12)] cursor-pointer will-change-transform"
    >
      {/* Dynamic cursor-tracking specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(380px circle at ${glare.x}% ${glare.y}%, rgba(235, 195, 128, 0.14), transparent 62%)`,
        }}
      />

      {/* Image Container */}
      <div className="relative aspect-[4/3.6] overflow-hidden bg-[#0e0a08]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#130e0b] via-transparent to-black/25" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          {product.badge ? (
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase px-3 py-1 rounded-full bg-[#0b0806]/78 backdrop-blur-md border border-[#d8a55d]/40 text-[#e5be82]">
              {product.badge}
            </span>
          ) : (
            <span />
          )}
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#e6d9c7] bg-[#0b0806]/65 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full">
            {product.batchCount} left
          </span>
        </div>

        {/* Inspect Pill on Hover */}
        <div className="absolute bottom-4 right-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0b0806]/82 backdrop-blur-md border border-white/18 px-3 py-1.5 text-[10px] font-mono tracking-[0.16em] uppercase text-[#f5ede1]">
            <Eye className="w-3.5 h-3.5 text-[#d8a55d]" />
            Inspect
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#9d8e7e]">
              {product.frenchSubtitle}
            </p>
            <h3 className="mt-1.5 font-serif text-2xl sm:text-[26px] leading-[1.1] text-[#f8f1e6] group-hover:text-[#e5be82] transition-colors">
              {product.name}
            </h3>
          </div>
          <span className="font-serif italic text-2xl text-[#e5be82] shrink-0">
            ${product.price.toFixed(2)}
          </span>
        </div>

        {/* Tasting Notes */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.tastingNotes.map((note) => (
            <span
              key={note}
              className="text-[11px] text-[#bfaf9d] bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-full"
            >
              {note}
            </span>
          ))}
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-auto pt-6 flex items-center justify-between border-t border-white/8">
          <div className="flex flex-col">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d7f70]">
              {product.weight}
            </span>
            <span className="text-[11px] text-[#bfb09e] mt-0.5">
              {product.bakeTime}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-mono tracking-[0.14em] uppercase transition-all duration-300 cursor-pointer ${
              justAdded
                ? 'bg-emerald-500/90 text-[#07150e] scale-95'
                : 'bg-[#d8a55d] hover:bg-[#e8bd7b] text-[#0b0806] shadow-[0_8px_24px_rgba(216,165,93,0.22)]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
