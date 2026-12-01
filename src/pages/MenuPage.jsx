import React, { useMemo, useState } from 'react';
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/bakeryData';
import { useStore } from '../context/StoreContext';

export default function MenuPage() {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    wishlist,
  } = useStore();

  const [sortBy, setSortBy] = useState('featured');

  const filterTabs = [...CATEGORIES, 'Wishlist'];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All'
          ? true
          : selectedCategory === 'Wishlist'
          ? wishlist.includes(product.id)
          : product.category === selectedCategory;

      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [selectedCategory, searchQuery, sortBy, wishlist]);

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-3xl border border-[#EADBC8] bg-gradient-to-r from-[#F5EBDC] via-[#FFF8F0] to-[#F7D6E0]/55 p-7 sm:p-10">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89552]">
          Artisan Patisserie Menu
        </span>
        <h1 className="font-display mt-2 text-4xl font-bold text-[#3D2314] sm:text-5xl">
          Handcrafted Cakes &amp; Bakery Treats
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#5C3824] sm:text-base">
          Browse our eight signature counters — from multi-tier wedding centerpieces and birthday cakes to 72-hour laminated pastries and Belgian praline chocolates.
        </p>

        {/* Search & Sort Controls */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2.5 rounded-full border border-[#EADBC8] bg-white px-4 py-3 shadow-2xs focus-within:border-[#C89552]">
            <Search className="h-4.5 w-4.5 text-[#C89552]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cakes, cupcakes, sourdough, biscoff..."
              className="w-full bg-transparent text-sm text-[#3D2314] placeholder-[#5C3824]/55 outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="text-[#5C3824] hover:text-[#3D2314] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#EADBC8] bg-white px-4 py-3 shadow-2xs">
            <SlidersHorizontal className="h-4 w-4 text-[#C89552]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="bg-transparent text-sm font-medium text-[#3D2314] outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {filterTabs.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
                isActive
                  ? 'bg-[#3D2314] text-[#FFF8F0] shadow-sm'
                  : 'border border-[#EADBC8] bg-white text-[#5C3824] hover:border-[#F2B5C8] hover:bg-[#F7D6E0]/40'
              }`}
            >
              {cat === 'Wishlist' && (
                <Heart
                  className={`h-3.5 w-3.5 ${
                    isActive ? 'fill-[#F7D6E0] text-[#F7D6E0]' : 'text-[#D66D8A]'
                  }`}
                />
              )}
              <span>{cat}</span>
              {cat === 'Wishlist' && (
                <span className="rounded-full bg-[#F7D6E0] px-1.5 py-0.5 text-[10px] text-[#3D2314]">
                  {wishlist.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs font-medium text-[#5C3824]">
        <span>
          Showing <strong className="text-[#3D2314]">{filteredProducts.length}</strong>{' '}
          {filteredProducts.length === 1 ? 'item' : 'items'} in{' '}
          <strong className="text-[#3D2314]">{selectedCategory}</strong>
        </span>
        {(selectedCategory !== 'All' || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="font-bold text-[#D66D8A] underline cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#EADBC8] bg-white p-12 text-center">
          <h3 className="font-display text-2xl font-bold text-[#3D2314]">
            No baked treats matched your filter
          </h3>
          <p className="mt-2 text-sm text-[#5C3824]">
            {selectedCategory === 'Wishlist'
              ? 'Tap the heart icon on any cake or pastry to save your favorites here.'
              : 'Try a different keyword or browse all bakery categories.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 rounded-full bg-[#3D2314] px-6 py-3 text-xs font-bold text-[#FFF8F0] hover:bg-[#5C3824] cursor-pointer"
          >
            Show All Bakery Items
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
