import { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { PRODUCTS, type Category, type Product } from '../data/products';

const TABS: Category[] = ['All', 'Viennoiserie', 'Sourdough', 'Patisserie', 'Gift Boxes'];

interface BakeryMenuProps {
  onAddToCart: (product: Product) => void;
  onInspect: (product: Product) => void;
}

export function BakeryMenu({ onAddToCart, onInspect }: BakeryMenuProps) {
  const [tab, setTab] = useState<Category>('All');
  const [addedId, setAddedId] = useState<string | null>(null);

  const items = tab === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === tab);

  const handleAdd = (e: React.MouseEvent, p: Product) => {
    e.stopPropagation();
    onAddToCart(p);
    setAddedId(p.id);
    window.setTimeout(() => setAddedId(null), 1100);
  };

  return (
    <section
      id="collection"
      aria-label="Full bakery menu"
      className="relative z-10 py-28 sm:py-36 bg-[#070605]"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        {/* Oversized Editorial Feature Trio Header — inspired by reference frame 12 */}
        <div className="space-y-2 pb-16 border-b border-white/10">
          <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#e6c27a] block mb-6">
            03 — The Full Counter Menu
          </span>
          {PRODUCTS.slice(0, 3).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onInspect(p)}
              className="w-full py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-left group cursor-pointer border-b border-white/[0.06] last:border-b-0"
            >
              <span className="font-serif font-light text-[clamp(2rem,4.6vw,3.6rem)] leading-tight text-[#f8f1e6] group-hover:text-[#e6c27a] transition-colors">
                {p.name}
              </span>
              <div className="flex items-baseline gap-6 shrink-0">
                <span className="hidden md:inline text-xs text-[#8f8072] max-w-[300px] truncate">
                  {p.frenchSubtitle} · {p.weight}
                </span>
                <span className="font-serif italic text-2xl text-[#e6c27a]">
                  ${p.price.toFixed(2)}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Category Pills */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
          {TABS.map((t) => {
            const active = t === tab;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-full font-mono text-[10px] tracking-[0.18em] uppercase transition-all cursor-pointer ${
                  active
                    ? 'bg-[#e6c27a] text-[#070605] font-bold'
                    : 'text-[#9e8f7e] border border-white/12 hover:text-[#f8f1e6] hover:border-white/30'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        {/* Clean Two-Column Architectural Menu Ledger — EXACT match to reference frame 12! */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-2">
          {items.map((product) => (
            <div
              key={product.id}
              onClick={() => onInspect(product)}
              className="group py-6 border-b border-white/10 flex items-start justify-between gap-6 cursor-pointer hover:border-[#e6c27a]/45 transition-colors"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e6c27a] mt-3 shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl text-[#f8f1e6] group-hover:text-[#e6c27a] transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#948576] line-clamp-2 max-w-[380px]">
                    {product.description}
                  </p>
                  <div className="mt-2.5 flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] uppercase text-[#7b6e61]">
                    <span>{product.weight}</span>
                    <span>·</span>
                    <span>{product.bakeTime}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-3 shrink-0">
                <span className="font-mono text-sm text-[#e6c27a]">
                  ${product.price.toFixed(2)}
                </span>
                <button
                  type="button"
                  onClick={(e) => handleAdd(e, product)}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase border transition-all cursor-pointer ${
                    addedId === product.id
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-[#e6c27a]/35 text-[#e6c27a] hover:bg-[#e6c27a] hover:text-[#070605]'
                  }`}
                >
                  {addedId === product.id ? (
                    <>
                      <Check className="w-3 h-3" /> Added
                    </>
                  ) : (
                    <>
                      <Plus className="w-3 h-3" /> Add
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
