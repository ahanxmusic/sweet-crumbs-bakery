import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  User,
} from 'lucide-react';
import { COUPONS } from '../data/bakeryData';
import { useStore } from '../context/StoreContext';

export function CartPage() {
  const {
    cart,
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

  const [couponCode, setCouponCode] = useState('');
  const [couponFeedback, setCouponFeedback] = useState(null);

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    const result = applyCoupon(couponCode);
    setCouponFeedback(result);
    if (result.ok) setCouponCode('');
  };

  if (cart.length === 0) {
    return (
      <div className="animate-fade-in mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#F7D6E0]/65 text-[#3D2314]">
          <ShoppingBag className="h-11 w-11 stroke-[1.6]" />
        </div>
        <h1 className="font-display mt-6 text-4xl font-bold text-[#3D2314]">
          Your Shopping Cart is Empty
        </h1>
        <p className="mt-3 text-sm text-[#5C3824] sm:text-base">
          Looks like you haven’t picked any cakes, cupcakes, or pastries yet. Explore our fresh daily menu!
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigateTo('menu', { category: 'All' })}
            className="rounded-full bg-[#3D2314] px-7 py-3.5 text-sm font-bold text-[#FFF8F0] hover:bg-[#5C3824] cursor-pointer"
          >
            Browse Our Menu
          </button>
          <button
            type="button"
            onClick={() => navigateTo('custom-order')}
            className="rounded-full border border-[#3D2314] bg-white px-7 py-3.5 text-sm font-bold text-[#3D2314] hover:bg-[#F7D6E0] cursor-pointer"
          >
            Order Custom Cake
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navigateTo('menu', { category: 'All' })}
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C3824] hover:text-[#3D2314] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Continue Shopping</span>
      </button>

      <h1 className="font-display mt-3 text-4xl font-bold text-[#3D2314]">
        Your Bakery Basket
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Items */}
        <div className="space-y-4 lg:col-span-8">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-3xl border border-[#EADBC8] bg-white p-5 shadow-xs sm:flex-row sm:items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-28 w-28 shrink-0 rounded-2xl object-cover"
              />

              <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#C89552]">
                      {item.category} &bull; {item.weight}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#3D2314]">
                      {item.name}
                    </h3>
                    {item.customDetails && (
                      <p className="mt-1 text-xs text-[#5C3824]">
                        {item.customDetails}
                      </p>
                    )}
                    {item.selectedPreference && (
                      <p className="mt-1 text-xs font-semibold text-[#235D3A]">
                        Preference: {item.selectedPreference}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-full p-2 text-[#5C3824]/60 transition hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-3 rounded-full border border-[#EADBC8] bg-[#FFF8F0] px-3 py-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[#3D2314] hover:bg-[#F5EBDC] cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-5 text-center text-sm font-bold text-[#3D2314]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[#3D2314] hover:bg-[#F5EBDC] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="block text-xs text-[#5C3824]/70">
                      ₹{item.price.toLocaleString('en-IN')} each
                    </span>
                    <span className="text-lg font-bold text-[#3D2314]">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-md sm:p-7">
            <h2 className="font-display text-2xl font-bold text-[#3D2314]">
              Order Summary
            </h2>

            {/* Coupon Box */}
            <form onSubmit={handleCouponSubmit} className="mt-4">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                Apply Coupon Code
              </label>
              {activeCoupon ? (
                <div className="flex items-center justify-between rounded-2xl border border-[#235D3A]/30 bg-[#E9F5EB] px-4 py-3 text-xs text-[#235D3A]">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Tag className="h-3.5 w-3.5" />
                    {activeCoupon.code} (-₹{discount})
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
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="SWEET15"
                    className="flex-1 rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-3.5 py-2.5 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                  />
                  <button
                    type="submit"
                    className="rounded-2xl bg-[#3D2314] px-4 py-2.5 text-xs font-bold text-[#FFF8F0] hover:bg-[#5C3824] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              )}

              {couponFeedback && (
                <p
                  className={`mt-1.5 text-xs font-medium ${
                    couponFeedback.ok ? 'text-[#235D3A]' : 'text-[#B42318]'
                  }`}
                >
                  {couponFeedback.message}
                </p>
              )}

              {/* Quick Available Coupons */}
              {!activeCoupon && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {COUPONS.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        setCouponCode(c.code);
                        const res = applyCoupon(c.code);
                        setCouponFeedback(res);
                      }}
                      className="rounded-full border border-dashed border-[#D66D8A] bg-[#F7D6E0]/35 px-2.5 py-1 text-[11px] font-bold text-[#3D2314] hover:bg-[#F7D6E0] cursor-pointer"
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              )}
            </form>

            <div className="mt-6 space-y-2.5 border-t border-[#F5EBDC] pt-4 text-sm">
              <div className="flex justify-between text-[#5C3824]">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-semibold text-[#235D3A]">
                  <span>Coupon Discount</span>
                  <span>-₹{discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C3824]">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between border-t border-[#EADBC8] pt-3 text-xl font-bold text-[#3D2314]">
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigateTo('checkout')}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#3D2314] py-4 text-sm font-bold text-[#FFF8F0] shadow-md transition hover:bg-[#5C3824] cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CheckoutPage() {
  const {
    cart,
    subtotal,
    discount,
    deliveryFee,
    total,
    activeCoupon,
    user,
    placeOrder,
    navigateTo,
    showToast,
  } = useStore();

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: '',
    address: '',
    landmark: '',
    pincode: '400050',
    deliverySlot: 'Morning (9:00 AM – 12:00 PM)',
    paymentMethod: 'UPI / GPay / PhonePe',
  });

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h2 className="font-display text-3xl font-bold text-[#3D2314]">
          Your basket is empty
        </h2>
        <button
          type="button"
          onClick={() => navigateTo('menu', { category: 'All' })}
          className="mt-6 rounded-full bg-[#3D2314] px-6 py-3 text-sm font-bold text-[#FFF8F0] cursor-pointer"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      showToast('Please enter your name, phone number, and delivery address', 'info');
      return;
    }
    placeOrder(form);
  };

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navigateTo('cart')}
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C3824] hover:text-[#3D2314] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Cart</span>
      </button>

      <h1 className="font-display mt-3 text-4xl font-bold text-[#3D2314]">
        Delivery &amp; Checkout
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid gap-8 lg:grid-cols-12"
      >
        {/* Customer Details */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-xs sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#3D2314]">
              Customer &amp; Delivery Information
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                  <User className="h-3.5 w-3.5 text-[#C89552]" />
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Riya Malhotra"
                  className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                  <Phone className="h-3.5 w-3.5 text-[#C89552]" />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98204 51234"
                  className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                <MapPin className="h-3.5 w-3.5 text-[#C89552]" />
                Complete Delivery Address *
              </label>
              <textarea
                rows={3}
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Flat 402, Blossom Residency, Pali Hill, Bandra West, Mumbai"
                className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
              />
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                  Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={form.landmark}
                  onChange={(e) => setForm({ ...form, landmark: e.target.value })}
                  placeholder="Near Pali Market"
                  className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                  PIN Code
                </label>
                <input
                  type="text"
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  placeholder="400050"
                  className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                  Preferred Delivery Slot
                </label>
                <select
                  value={form.deliverySlot}
                  onChange={(e) =>
                    setForm({ ...form, deliverySlot: e.target.value })
                  }
                  className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                >
                  <option>Morning (9:00 AM – 12:00 PM)</option>
                  <option>Afternoon (12:00 PM – 4:00 PM)</option>
                  <option>Evening (4:00 PM – 8:00 PM)</option>
                  <option>Midnight Surprise (11:30 PM – 12:15 AM)</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                  Payment Method
                </label>
                <select
                  value={form.paymentMethod}
                  onChange={(e) =>
                    setForm({ ...form, paymentMethod: e.target.value })
                  }
                  className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                >
                  <option>UPI / GPay / PhonePe</option>
                  <option>Credit / Debit Card</option>
                  <option>Cash on Delivery</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Order Review */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-md sm:p-7">
            <h2 className="font-display text-2xl font-bold text-[#3D2314]">
              Order Review ({cart.reduce((s, i) => s + i.quantity, 0)} items)
            </h2>

            <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#FFF8F0] p-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 rounded-xl object-cover"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#3D2314]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#5C3824]">
                        Qty: {item.quantity} &bull; {item.weight}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#3D2314]">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-[#F5EBDC] pt-4 text-sm">
              <div className="flex justify-between text-[#5C3824]">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-semibold text-[#235D3A]">
                  <span>Discount ({activeCoupon?.code})</span>
                  <span>-₹{discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C3824]">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between border-t border-[#EADBC8] pt-3 text-xl font-bold text-[#3D2314]">
                <span>Total Payable</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#3D2314] py-4 text-sm font-bold text-[#FFF8F0] shadow-md transition hover:bg-[#5C3824] cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-[#F7D6E0]" />
              <span>Confirm &amp; Place Order</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export function OrderConfirmationPage() {
  const { lastOrder, navigateTo } = useStore();

  if (!lastOrder) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h2 className="font-display text-3xl font-bold text-[#3D2314]">
          No Recent Order Found
        </h2>
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="mt-6 rounded-full bg-[#3D2314] px-6 py-3 text-sm font-bold text-[#FFF8F0] cursor-pointer"
        >
          Back to Homepage
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="rounded-[2rem] border border-[#EADBC8] bg-white p-7 text-center shadow-xl sm:p-11">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E9F5EB] text-[#235D3A]">
          <CheckCircle2 className="h-9 w-9" />
        </span>

        <span className="mt-4 inline-block rounded-full bg-[#F7D6E0] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#3D2314]">
          Order Confirmed
        </span>

        <h1 className="font-display mt-3 text-4xl font-bold text-[#3D2314]">
          Thank You, {lastOrder.customer.name}!
        </h1>
        <p className="mt-2 text-sm text-[#5C3824]">
          Your freshly baked treats are scheduled with our kitchen. Order ID:{' '}
          <strong className="text-[#3D2314]">{lastOrder.orderId}</strong>
        </p>

        <div className="mt-7 rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] p-5 text-left text-sm">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase text-[#C89552]">
                Delivering To
              </span>
              <p className="mt-1 font-semibold text-[#3D2314]">
                {lastOrder.customer.name} ({lastOrder.customer.phone})
              </p>
              <p className="text-xs text-[#5C3824]">
                {lastOrder.customer.address}, {lastOrder.customer.pincode}
              </p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-[#C89552]">
                Slot &amp; Payment
              </span>
              <p className="mt-1 font-semibold text-[#3D2314]">
                {lastOrder.customer.deliverySlot}
              </p>
              <p className="text-xs text-[#5C3824]">
                {lastOrder.customer.paymentMethod} &bull; {lastOrder.placedAt}
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-[#EADBC8] pt-4">
            <p className="text-xs font-bold uppercase text-[#C89552]">
              Items Ordered
            </p>
            <div className="mt-2 space-y-2">
              {lastOrder.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-xs text-[#3D2314]"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-bold">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between border-t border-[#EADBC8] pt-3 text-base font-bold text-[#3D2314]">
              <span>Total Paid</span>
              <span>₹{lastOrder.total.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigateTo('menu', { category: 'All' })}
            className="rounded-full bg-[#3D2314] px-7 py-3.5 text-sm font-bold text-[#FFF8F0] hover:bg-[#5C3824] cursor-pointer"
          >
            Continue Shopping
          </button>
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="rounded-full border border-[#3D2314] bg-white px-7 py-3.5 text-sm font-bold text-[#3D2314] hover:bg-[#F7D6E0] cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
