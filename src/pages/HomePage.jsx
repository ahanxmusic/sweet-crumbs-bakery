import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CakeSlice,
  Camera,
  Check,
  Clock,
  Copy,
  Heart,
  Sparkles,
  Star,
  Tag,
  X,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import {
  COUPONS,
  INSTAGRAM_GALLERY,
  PRODUCTS,
  TESTIMONIALS,
} from '../data/bakeryData';
import { useStore } from '../context/StoreContext';

const QUICK_CATEGORIES = [
  { name: 'Birthday Cakes', img: 'images/birthday-cake.jpg', count: '3+ Varieties' },
  { name: 'Wedding Cakes', img: 'images/wedding-cake.jpg', count: 'Custom Tiers' },
  { name: 'Cupcakes', img: 'images/cupcakes.jpg', count: 'Fresh Swirls' },
  { name: 'Pastries', img: 'images/pastries.jpg', count: 'French Style' },
  { name: 'Cookies', img: 'images/cookies.jpg', count: 'Warm Batches' },
  { name: 'Donuts', img: 'images/donuts.jpg', count: 'Brioche Glaze' },
  { name: 'Breads', img: 'images/breads.jpg', count: '36h Sourdough' },
  { name: 'Chocolates', img: 'images/chocolates.jpg', count: 'Belgian Praline' },
];

export default function HomePage() {
  const { navigateTo, applyCoupon, showToast } = useStore();
  const [copiedCode, setCopiedCode] = useState('');
  const [selectedInsta, setSelectedInsta] = useState(null);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const bestsellerProducts = PRODUCTS.filter((p) => p.bestseller).slice(0, 4);

  const handleCopyCoupon = (code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    const res = applyCoupon(code);
    if (!res.ok) {
      showToast(`Code ${code} copied! Apply it in your cart.`);
    }
    setTimeout(() => setCopiedCode(''), 2200);
  };

  return (
    <div className="animate-fade-in">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F5EBDC]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          {/* Hero Text */}
          <div className="animate-fade-up relative z-10 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F2B5C8] bg-[#FFF8F0]/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#3D2314] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#D66D8A]" />
              <span>Artisan Patisserie &amp; Cake Studio &bull; Mumbai</span>
            </div>

            <h1 className="font-display mt-5 text-4xl font-bold leading-[1.06] tracking-tight text-[#3D2314] sm:text-5xl lg:text-6xl">
              Freshly Baked Happiness,{' '}
              <span className="italic text-[#D66D8A]">Every Day!</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C3824] sm:text-lg">
              Handcrafted with love, baked with passion. Discover velvety celebration cakes, flaky French viennoiserie, and warm artisanal treats made from pure cultured butter and Belgian chocolate.
            </p>

            {/* Two CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigateTo('menu', { category: 'All' })}
                className="flex items-center gap-2 rounded-full bg-[#3D2314] px-7 py-4 text-sm font-bold text-[#FFF8F0] shadow-lg shadow-[#3D2314]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5C3824] cursor-pointer"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => navigateTo('custom-order')}
                className="flex items-center gap-2 rounded-full border-2 border-[#3D2314] bg-[#FFF8F0] px-7 py-3.5 text-sm font-bold text-[#3D2314] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F7D6E0] cursor-pointer"
              >
                <CakeSlice className="h-4 w-4" />
                <span>Order Now</span>
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#EADBC8] pt-6">
              <div>
                <p className="font-display text-2xl font-bold text-[#3D2314] sm:text-3xl">
                  100%
                </p>
                <p className="text-xs text-[#5C3824]">Pure Butter &amp; Natural Cream</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#3D2314] sm:text-3xl">
                  4.9★
                </p>
                <p className="text-xs text-[#5C3824]">2,400+ Happy Celebrations</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#3D2314] sm:text-3xl">
                  7:30 AM
                </p>
                <p className="text-xs text-[#5C3824]">First Warm Batch Daily</p>
              </div>
            </div>
          </div>

          {/* Hero Visual Banner */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-[#FFF8F0] shadow-2xl shadow-[#3D2314]/15">
              <img
                src="images/hero-bakery.jpg"
                alt="Sweet Crumbs Bakery spread with berry cake, pastel cupcakes, croissants, and chocolate pastries"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#26140A]/35 via-transparent to-transparent" />
            </div>

            {/* Floating Accent Card */}
            <div className="animate-float absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-[#EADBC8] bg-[#FFF8F0]/95 p-4 shadow-xl backdrop-blur-md sm:left-6 sm:right-auto sm:w-80">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7D6E0] text-[#3D2314]">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C89552]">
                    Today’s Special
                  </p>
                  <p className="font-display text-lg font-bold leading-tight text-[#3D2314]">
                    Blush Berry Cake
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('menu', { category: 'Birthday Cakes' })}
                className="rounded-full bg-[#3D2314] px-3.5 py-2 text-xs font-bold text-[#FFF8F0] hover:bg-[#5C3824] cursor-pointer"
              >
                ₹1,450
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BROWSE BY CATEGORY STRIP */}
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C89552]">
              Crafted Daily
            </span>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#3D2314] sm:text-4xl">
              Explore Our Patisserie Counters
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('menu', { category: 'All' })}
            className="flex items-center gap-1.5 text-sm font-bold text-[#3D2314] underline decoration-[#C89552] underline-offset-4 hover:text-[#D66D8A] cursor-pointer"
          >
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8">
          {QUICK_CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => navigateTo('menu', { category: cat.name })}
              className="group flex flex-col items-center rounded-2xl border border-[#EADBC8] bg-white p-3 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#F2B5C8] hover:bg-[#FFF8F0] hover:shadow-md cursor-pointer"
            >
              <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[#F7D6E0] bg-[#F5EBDC]">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <span className="mt-2.5 text-xs font-bold text-[#3D2314]">
                {cat.name}
              </span>
              <span className="mt-0.5 text-[10px] text-[#5C3824]/75">
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D66D8A]">
              Curated Selection
            </span>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#3D2314] sm:text-4xl">
              Featured Creations
            </h2>
            <p className="mt-1.5 text-sm text-[#5C3824]">
              Signature cakes, French pastries, and artisan gift boxes straight from our pastry chefs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('menu', { category: 'All' })}
            className="rounded-full border border-[#EADBC8] bg-white px-5 py-2.5 text-xs font-bold text-[#3D2314] transition hover:bg-[#F7D6E0]/50 cursor-pointer"
          >
            Browse All 16 Treats
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SPECIAL OFFERS & DISCOUNTS */}
      <section className="bg-gradient-to-br from-[#F7D6E0]/55 via-[#FFF8F0] to-[#F5EBDC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D66D8A] shadow-2xs">
              <Tag className="h-3.5 w-3.5" /> Sweet Offers &amp; Coupons
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#3D2314] sm:text-4xl">
              Extra Sweetness on Every Order
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#5C3824]">
              Click any coupon below to copy and apply it automatically in your shopping basket.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {COUPONS.map((coupon) => {
              const isCopied = copiedCode === coupon.code;
              return (
                <div
                  key={coupon.code}
                  className="flex flex-col justify-between rounded-3xl border border-dashed border-[#D66D8A]/60 bg-white/95 p-6 shadow-xs transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#F7D6E0] px-3 py-1 text-xs font-bold text-[#3D2314]">
                        {coupon.type === 'percent'
                          ? `${coupon.value}% OFF`
                          : `₹${coupon.value} OFF`}
                      </span>
                      <Clock className="h-4 w-4 text-[#C89552]" />
                    </div>
                    <h3 className="font-display mt-4 text-2xl font-bold text-[#3D2314]">
                      {coupon.code}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#5C3824]">{coupon.label}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyCoupon(coupon.code)}
                    className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#3D2314] px-4 py-2.5 text-xs font-bold text-[#FFF8F0] transition hover:bg-[#5C3824] cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#F7D6E0]" />
                        <span>Copied &amp; Ready!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy &amp; Apply Code</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BEST-SELLING BAKERY ITEMS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C89552]">
              Most Loved
            </span>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#3D2314] sm:text-4xl">
              Best-Selling Bakery Items
            </h2>
            <p className="mt-1.5 text-sm text-[#5C3824]">
              Tried, adored, and re-ordered by thousands of dessert lovers every week.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('custom-order')}
            className="flex items-center gap-2 rounded-full bg-[#F7D6E0] px-5 py-2.5 text-xs font-bold text-[#3D2314] transition hover:bg-[#F2B5C8] cursor-pointer"
          >
            <CakeSlice className="h-4 w-4" />
            <span>Design a Custom Cake</span>
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellerProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CUSTOM CAKE & STORY SPLIT BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[2rem] border border-[#EADBC8] bg-[#3D2314] text-[#FFF8F0] shadow-xl lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#F2B5C8]">
              Bespoke Celebrations
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold leading-tight sm:text-4xl">
              Dreaming of a Custom Birthday or Wedding Cake?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#EADBC8]">
              Choose your flavour, tiers, buttercream artistry, custom message, and upload an inspiration photo. Get an instant price estimate in ₹ and reserve your date in minutes.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigateTo('custom-order')}
                className="rounded-full bg-[#F7D6E0] px-6 py-3 text-sm font-bold text-[#3D2314] transition hover:bg-white cursor-pointer"
              >
                Customize Your Cake
              </button>
              <button
                type="button"
                onClick={() => navigateTo('about')}
                className="rounded-full border border-[#EADBC8]/40 px-6 py-3 text-sm font-semibold text-[#FFF8F0] transition hover:bg-white/10 cursor-pointer"
              >
                Read Our Story
              </button>
            </div>
          </div>
          <div className="aspect-[16/11] lg:aspect-auto">
            <img
              src="images/about-bakery.jpg"
              alt="Sweet Crumbs Bakery pastry chef frosting a tiered pastel cake"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C89552]">
            Sweet Words
          </span>
          <h2 className="font-display mt-1 text-3xl font-bold text-[#3D2314] sm:text-4xl">
            Loved by Families &amp; Celebrations
          </h2>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-[#EADBC8] bg-white p-7 shadow-xs"
            >
              <div>
                <div className="flex items-center gap-1 text-[#C89552]">
                  {[...Array(item.rating)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[#C89552]" />
                  ))}
                </div>
                <p className="mt-4 text-sm italic leading-relaxed text-[#5C3824]">
                  “{item.quote}”
                </p>
              </div>
              <div className="mt-6 border-t border-[#F5EBDC] pt-4">
                <p className="font-display text-lg font-bold text-[#3D2314]">
                  {item.name}
                </p>
                <p className="text-xs text-[#C89552]">
                  {item.occasion} &bull; {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INSTAGRAM GALLERY */}
      <section className="border-t border-[#EADBC8] bg-[#F5EBDC]/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#D66D8A]">
                <Camera className="h-4 w-4" /> @sweetcrumbs.mumbai
              </span>
              <h2 className="font-display mt-1 text-3xl font-bold text-[#3D2314] sm:text-4xl">
                Fresh From Our Instagram Feed
              </h2>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#3D2314] bg-white px-5 py-2.5 text-xs font-bold text-[#3D2314] transition hover:bg-[#3D2314] hover:text-[#FFF8F0]"
            >
              Follow @sweetcrumbs.mumbai
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_GALLERY.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => setSelectedInsta(post)}
                className="group relative aspect-square overflow-hidden rounded-2xl border border-[#EADBC8] bg-white cursor-pointer"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#26140A]/55 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex items-center gap-1 text-xs font-bold text-white">
                    <Heart className="h-4 w-4 fill-[#F2B5C8] text-[#F2B5C8]" />
                    {post.likes}
                  </span>
                  <span className="mt-1 line-clamp-2 text-center text-[11px] text-[#FFF8F0]">
                    {post.caption}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Lightbox Modal */}
      {selectedInsta && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#26140A]/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedInsta(null)}
        >
          <div
            className="relative max-w-lg overflow-hidden rounded-3xl bg-[#FFF8F0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedInsta(null)}
              aria-label="Close post"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#3D2314] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={selectedInsta.image}
              alt={selectedInsta.caption}
              className="aspect-square w-full object-cover"
            />
            <div className="p-5">
              <div className="flex items-center justify-between text-xs font-bold text-[#D66D8A]">
                <span>@sweetcrumbs.mumbai</span>
                <span className="flex items-center gap-1">
                  <Heart className="h-3.5 w-3.5 fill-current" /> {selectedInsta.likes}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#3D2314]">{selectedInsta.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
