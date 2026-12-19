import { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, CheckCircle2, Sparkles } from 'lucide-react';
import type { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

const FREE_DELIVERY_THRESHOLD = 65;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 7.5;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      onClear();
    }, 300);
  };

  const handleClose = () => {
    setCheckedOut(false);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/68 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      {/* Drawer */}
      <aside
        className="relative z-10 w-full max-w-[440px] h-full bg-[#110c09] border-l border-[#d8a55d]/22 shadow-[0_0_80px_rgba(0,0,0,0.85)] flex flex-col"
        aria-label="Shopping bag"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-4 h-4 text-[#d8a55d]" />
            <h2 className="font-serif text-2xl text-[#f8f1e6]">Your Morning Bag</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="h-9 w-9 rounded-full border border-white/12 flex items-center justify-center text-[#bfb09e] hover:text-[#f8f1e6] hover:border-[#d8a55d]/50 transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {checkedOut ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <div className="h-16 w-16 rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center mb-6">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>
            <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#d8a55d]">
              Order Reserved · Demo Preview
            </span>
            <h3 className="mt-3 font-serif text-3xl text-[#f8f1e6]">
              Warmth is on the Way.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#a89989]">
              Your demo reservation reference <span className="font-mono text-[#e5be82]">#MD-0419</span> is
              confirmed. When you&apos;re ready, we can wire this straight to Stripe,
              Razorpay, or Shopify checkout.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-8 rounded-full bg-[#d8a55d] text-[#0b0806] px-7 py-3 text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer hover:bg-[#e8bd7b] transition-colors"
            >
              Continue Exploring
            </button>
          </div>
        ) : (
          <>
            {/* Free Courier Progress Bar */}
            <div className="px-6 py-4 bg-[#17110d]/70 border-b border-white/8">
              <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                {remaining > 0 ? (
                  <span className="text-[#c9b9a6]">
                    Add <span className="text-[#e5be82]">${remaining.toFixed(2)}</span> for free dawn courier
                  </span>
                ) : (
                  <span className="text-emerald-400 inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Complimentary Dawn Courier Unlocked
                  </span>
                )}
                <span className="text-[#9d8e7e]">{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#b86f3e] to-[#e5be82] transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="h-14 w-14 rounded-full border border-white/12 bg-white/[0.03] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6 text-[#857668]" />
                  </div>
                  <p className="font-serif text-2xl text-[#e5d8c6]">Your bag is empty</p>
                  <p className="mt-2 text-xs text-[#958676] max-w-[240px]">
                    Add a warm butter croissant, sourdough boule, or tasting box from the daily bake.
                  </p>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-4 p-3 rounded-2xl border border-white/8 bg-[#16100c]/85"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-20 w-20 rounded-xl object-cover shrink-0 border border-white/10"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="font-serif text-lg leading-tight text-[#f8f1e6] truncate">
                            {product.name}
                          </h4>
                          <p className="font-mono text-[10px] text-[#9b8c7d] mt-0.5">
                            ${product.price.toFixed(2)} · {product.weight}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          className="text-[#7c6e61] hover:text-rose-400 transition-colors cursor-pointer"
                          aria-label={`Remove ${product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center rounded-full border border-white/12 bg-[#0b0806]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            className="p-1.5 text-[#bfb09e] hover:text-[#f8f1e6] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center font-mono text-xs text-[#f8f1e6]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            className="p-1.5 text-[#bfb09e] hover:text-[#f8f1e6] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-mono text-xs text-[#e5be82]">
                          ${(product.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-white/10 bg-[#0d0907] space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#a89989]">
                    <span>Subtotal</span>
                    <span className="font-mono text-[#e5d9c8]">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#a89989]">
                    <span>Dawn Courier</span>
                    <span className="font-mono text-[#e5d9c8]">
                      {deliveryFee === 0 ? 'Complimentary' : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-white/8 text-sm">
                    <span className="font-serif text-xl text-[#f8f1e6]">Total</span>
                    <span className="font-serif italic text-2xl text-[#e5be82]">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full rounded-full bg-[#d8a55d] hover:bg-[#e8bd7b] text-[#0b0806] py-3.5 text-xs font-semibold tracking-[0.18em] uppercase transition-all shadow-[0_12px_36px_rgba(216,165,93,0.24)] cursor-pointer"
                >
                  Reserve Morning Delivery
                </button>
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
