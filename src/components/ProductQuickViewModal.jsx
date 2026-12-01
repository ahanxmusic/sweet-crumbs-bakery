import React, { useState } from 'react';
import { Check, Heart, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductQuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    wishlist,
    toggleWishlist,
  } = useStore();

  const [qty, setQty] = useState(1);
  const [eggless, setEggless] = useState(true);

  if (!quickViewProduct) return null;

  const isWishlisted = wishlist.includes(quickViewProduct.id);

  const handleAdd = () => {
    addToCart(
      {
        ...quickViewProduct,
        selectedPreference: quickViewProduct.egglessAvailable
          ? eggless
            ? 'Eggless'
            : 'Classic'
          : 'Classic',
      },
      qty
    );
    setQty(1);
    setQuickViewProduct(null);
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#26140A]/55 p-4 backdrop-blur-xs"
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#FFF8F0] shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#3D2314] shadow-sm transition hover:bg-[#F7D6E0] cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Image */}
        <div className="aspect-square bg-[#F5EBDC] md:aspect-auto md:h-full">
          <img
            src={quickViewProduct.image}
            alt={quickViewProduct.name}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C89552]">
              <span>{quickViewProduct.category}</span>
              <span>&bull;</span>
              <span>{quickViewProduct.weight}</span>
            </div>

            <h2 className="font-display mt-2 text-3xl font-bold text-[#3D2314]">
              {quickViewProduct.name}
            </h2>

            <div className="mt-2.5 flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-[#C89552]">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#C89552]" />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#3D2314]">
                {quickViewProduct.rating}
              </span>
              <span className="text-xs text-[#5C3824]/75">
                ({quickViewProduct.reviews} verified reviews)
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#5C3824]">
              {quickViewProduct.description}
            </p>

            {quickViewProduct.egglessAvailable && (
              <div className="mt-5">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#3D2314]">
                  Dietary Preference
                </span>
                <div className="flex gap-2">
                  {[
                    { label: '100% Eggless', value: true },
                    { label: 'Classic Recipe', value: false },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setEggless(opt.value)}
                      className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        eggless === opt.value
                          ? 'border-[#3D2314] bg-[#3D2314] text-[#FFF8F0]'
                          : 'border-[#EADBC8] bg-white text-[#5C3824] hover:border-[#C89552]'
                      }`}
                    >
                      {eggless === opt.value && <Check className="h-3 w-3" />}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-[#EADBC8] pt-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-[#5C3824]/75">Total Price</span>
                <p className="text-2xl font-bold text-[#3D2314]">
                  ₹{(quickViewProduct.price * qty).toLocaleString('en-IN')}
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-[#EADBC8] bg-white px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#3D2314] hover:bg-[#F5EBDC] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-6 text-center text-sm font-bold text-[#3D2314]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#3D2314] hover:bg-[#F5EBDC] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#3D2314] px-6 py-3.5 text-sm font-semibold text-[#FFF8F0] transition hover:bg-[#5C3824] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Basket</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct)}
                aria-label="Toggle wishlist"
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition cursor-pointer ${
                  isWishlisted
                    ? 'border-[#D66D8A] bg-[#D66D8A] text-white'
                    : 'border-[#EADBC8] bg-white text-[#3D2314] hover:bg-[#F7D6E0]'
                }`}
              >
                <Heart
                  className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
