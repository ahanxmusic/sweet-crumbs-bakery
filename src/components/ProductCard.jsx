import React from 'react';
import { Eye, Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const {
    cart,
    addToCart,
    updateQuantity,
    wishlist,
    toggleWishlist,
    setQuickViewProduct,
  } = useStore();

  const isWishlisted = wishlist.includes(product.id);
  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#EADBC8]/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#3D2314]/8">
      {/* Image Area */}
      <div className="relative aspect-square overflow-hidden bg-[#F5EBDC]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onClick={() => setQuickViewProduct(product)}
          className="h-full w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-[#FFF8F0]/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#3D2314] shadow-xs backdrop-blur-xs">
              {product.badge}
            </span>
          )}
          {product.egglessAvailable && (
            <span className="rounded-full bg-[#E9F5EB]/95 px-2.5 py-1 text-[10px] font-semibold text-[#235D3A] shadow-xs">
              Eggless Opt.
            </span>
          )}
        </div>

        {/* Wishlist & Quick View Buttons */}
        <div className="absolute right-3.5 top-3.5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur-xs transition-all duration-200 cursor-pointer ${
              isWishlisted
                ? 'bg-[#D66D8A] text-white scale-105'
                : 'bg-white/90 text-[#3D2314] hover:bg-[#F7D6E0]'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`}
            />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#3D2314] opacity-0 shadow-sm backdrop-blur-xs transition-all duration-200 hover:bg-[#F5EBDC] group-hover:opacity-100 cursor-pointer"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-[#C89552]">
            {product.category}
          </span>
          <span className="rounded-full bg-[#F5EBDC] px-2.5 py-0.5 font-medium text-[#5C3824]">
            {product.weight}
          </span>
        </div>

        <h3
          onClick={() => setQuickViewProduct(product)}
          className="font-display cursor-pointer text-xl font-bold leading-snug text-[#3D2314] transition-colors group-hover:text-[#5C3824]"
        >
          {product.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-[#5C3824]/85">
          {product.description}
        </p>

        {/* Star Rating */}
        <div className="mt-3 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5 text-[#C89552]">
            {[...Array(5)].map((_, idx) => (
              <Star
                key={idx}
                className={`h-3.5 w-3.5 ${
                  idx < Math.round(product.rating)
                    ? 'fill-[#C89552] text-[#C89552]'
                    : 'text-[#EADBC8]'
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-[#3D2314]">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-xs text-[#5C3824]/70">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price + Add to Cart */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#F5EBDC] pt-4">
          <div>
            <span className="block text-[11px] font-medium text-[#5C3824]/70">
              Price
            </span>
            <span className="text-lg font-bold text-[#3D2314]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
          </div>

          {cartItem ? (
            <div className="flex items-center gap-2 rounded-full bg-[#3D2314] px-2.5 py-1.5 text-[#FFF8F0]">
              <button
                type="button"
                onClick={() => updateQuantity(product.id, -1)}
                aria-label="Decrease quantity"
                className="flex h-6 w-6 items-center justify-center rounded-full transition hover:bg-white/15 cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-5 text-center text-sm font-bold">
                {cartItem.quantity}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(product.id, 1)}
                aria-label="Increase quantity"
                className="flex h-6 w-6 items-center justify-center rounded-full transition hover:bg-white/15 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              className="flex items-center gap-2 rounded-full bg-[#3D2314] px-4 py-2.5 text-xs font-semibold text-[#FFF8F0] shadow-xs transition-all duration-200 hover:bg-[#5C3824] active:scale-95 cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
