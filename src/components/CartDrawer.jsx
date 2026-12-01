import React, { useState } from 'react';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    deliveryFee,
    total,
    activeCoupon,
    applyCoupon,
    removeCoupon,
    navigateTo,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState(null);

  if (!isCartOpen) return null;

  const freeShippingRemaining = Math.max(0, 1500 - (subtotal - discount));
  const progress = Math.min(100, Math.round(((subtotal - discount) / 1500) * 100));

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponMessage(res);
    if (res.ok) setCouponInput('');
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-[#26140A]/45 backdrop-blur-xs"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-[#FFF8F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EADBC8] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F7D6E0] text-[#3D2314]">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#3D2314]">
                Your Basket
              </h2>
              <p className="text-xs text-[#5C3824]">
                {cart.reduce((s, i) => s + i.quantity, 0)} freshly baked items
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EADBC8] bg-white text-[#3D2314] hover:bg-[#F5EBDC] cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {cart.length > 0 && (
          <div className="border-b border-[#EADBC8] bg-[#F5EBDC]/60 px-6 py-3">
            <p className="text-xs font-medium text-[#3D2314]">
              {freeShippingRemaining > 0 ? (
                <>
                  Add <span className="font-bold">₹{freeShippingRemaining}</span>{' '}
                  more for <span className="font-semibold text-[#D66D8A]">FREE Express Delivery</span>
                </>
              ) : (
                <span className="flex items-center gap-1.5 font-semibold text-[#235D3A]">
                  <Sparkles className="h-3.5 w-3.5" /> Yay! You unlocked FREE Express Delivery
                </span>
              )}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EADBC8]">
              <div
                className="h-full rounded-full bg-[#D66D8A] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F7D6E0]/60 text-[#3D2314]">
                <ShoppingBag className="h-9 w-9 stroke-[1.6]" />
              </div>
              <h3 className="font-display mt-5 text-2xl font-bold text-[#3D2314]">
                Your basket is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#5C3824]">
                Treat yourself to warm croissants, pastel cupcakes, or a custom celebration cake.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('menu', { category: 'All' });
                }}
                className="mt-6 rounded-full bg-[#3D2314] px-6 py-3 text-sm font-semibold text-[#FFF8F0] transition hover:bg-[#5C3824] cursor-pointer"
              >
                Explore Our Menu
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 rounded-2xl border border-[#EADBC8] bg-white p-3.5 shadow-2xs"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-lg font-bold leading-tight text-[#3D2314]">
                          {item.name}
                        </h4>
                        <p className="mt-0.5 text-xs text-[#5C3824]/80">
                          {item.weight}
                          {item.customDetails ? ` • ${item.customDetails}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#5C3824]/60 transition hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-[#EADBC8] bg-[#FFF8F0] px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[#3D2314] hover:bg-[#F5EBDC] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-4 text-center text-xs font-bold text-[#3D2314]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[#3D2314] hover:bg-[#F5EBDC] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#3D2314]">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="border-t border-[#EADBC8] bg-white px-6 py-5">
            {/* Quick Coupon */}
            <form onSubmit={handleApplyCoupon} className="mb-4">
              {activeCoupon ? (
                <div className="flex items-center justify-between rounded-xl border border-[#235D3A]/30 bg-[#E9F5EB] px-3 py-2 text-xs text-[#235D3A]">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Tag className="h-3.5 w-3.5" />
                    {activeCoupon.code} applied (-₹{discount})
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="font-bold underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code (e.g. SWEET15)"
                    className="flex-1 rounded-xl border border-[#EADBC8] bg-[#FFF8F0] px-3 py-2 text-xs text-[#3D2314] outline-none focus:border-[#C89552]"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#F5EBDC] px-3.5 py-2 text-xs font-bold text-[#3D2314] hover:bg-[#EADBC8] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              )}
              {couponMessage && (
                <p
                  className={`mt-1.5 text-[11px] font-medium ${
                    couponMessage.ok ? 'text-[#235D3A]' : 'text-[#B42318]'
                  }`}
                >
                  {couponMessage.message}
                </p>
              )}
            </form>

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5C3824]">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-medium text-[#235D3A]">
                  <span>Discount ({activeCoupon?.code})</span>
                  <span>-₹{discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C3824]">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between border-t border-[#F5EBDC] pt-2 text-base font-bold text-[#3D2314]">
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('cart');
                }}
                className="rounded-full border border-[#3D2314] px-4 py-3 text-xs font-bold text-[#3D2314] transition hover:bg-[#F5EBDC] cursor-pointer"
              >
                Full Cart Page
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('checkout');
                }}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#3D2314] px-4 py-3 text-xs font-bold text-[#FFF8F0] transition hover:bg-[#5C3824] cursor-pointer"
              >
                <span>Checkout</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
