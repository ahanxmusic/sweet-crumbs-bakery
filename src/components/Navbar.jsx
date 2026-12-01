import React, { useState } from 'react';
import {
  Croissant,
  Heart,
  LogOut,
  Menu,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const {
    activePage,
    navigateTo,
    selectedCategory,
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsAuthOpen,
    user,
    logoutUser,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home', action: () => navigateTo('home') },
    { label: 'About Us', id: 'about', action: () => navigateTo('about') },
    {
      label: 'Our Menu',
      id: 'menu',
      action: () => navigateTo('menu', { category: 'All' }),
    },
    {
      label: 'Cakes',
      id: 'cakes',
      action: () => navigateTo('menu', { category: 'Birthday Cakes' }),
    },
    {
      label: 'Custom Orders',
      id: 'custom-order',
      action: () => navigateTo('custom-order'),
    },
    { label: 'Contact', id: 'contact', action: () => navigateTo('contact') },
  ];

  const isNavActive = (itemId) => {
    if (itemId === 'cakes') {
      return (
        activePage === 'menu' &&
        (selectedCategory === 'Birthday Cakes' || selectedCategory === 'Wedding Cakes')
      );
    }
    if (itemId === 'menu') {
      return (
        activePage === 'menu' &&
        selectedCategory !== 'Birthday Cakes' &&
        selectedCategory !== 'Wedding Cakes'
      );
    }
    return activePage === itemId;
  };

  const handleNavClick = (action) => {
    action();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EADBC8]/80 bg-[#FFF8F0]/90 backdrop-blur-md transition-all">
      {/* Top Promo Bar */}
      <div className="bg-[#3D2314] px-4 py-1.5 text-center text-xs font-medium tracking-wide text-[#FFF8F0]">
        <span>
          Freshly baked every morning in Bandra &bull; Free delivery on orders above ₹1,500 &bull; Use code{' '}
          <button
            type="button"
            onClick={() => navigateTo('menu', { category: 'All' })}
            className="font-bold text-[#F7D6E0] underline decoration-[#F7D6E0]/60 underline-offset-2 hover:text-white cursor-pointer"
          >
            SWEET15
          </button>{' '}
          for 15% off
        </span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="group flex items-center gap-2.5 text-left cursor-pointer"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F7D6E0] text-[#3D2314] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <Croissant className="h-6 w-6 stroke-[1.8]" />
          </span>
          <div>
            <span className="font-display block text-xl font-bold leading-none tracking-tight text-[#3D2314] sm:text-2xl">
              Sweet Crumbs
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C89552]">
              Artisan Bakery
            </span>
          </div>
        </button>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F7D6E0]/70 text-[#3D2314] font-semibold'
                    : 'text-[#5C3824] hover:bg-[#F5EBDC] hover:text-[#3D2314]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Wishlist Quick Shortcut */}
          <button
            type="button"
            onClick={() => navigateTo('menu', { category: 'Wishlist' })}
            title="View Saved Wishlist"
            aria-label="Wishlist"
            className="relative hidden h-10 w-10 items-center justify-center rounded-full border border-[#EADBC8] bg-white/80 text-[#3D2314] transition hover:border-[#F2B5C8] hover:bg-[#F7D6E0]/50 sm:flex cursor-pointer"
          >
            <Heart className="h-4.5 w-4.5" />
            {wishlist.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#D66D8A] px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Shopping Cart */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Shopping Cart"
            className="relative flex items-center gap-2 rounded-full border border-[#EADBC8] bg-white/90 px-3.5 py-2 text-sm font-semibold text-[#3D2314] shadow-xs transition hover:border-[#C89552] hover:bg-[#F5EBDC] cursor-pointer"
          >
            <ShoppingBag className="h-4.5 w-4.5 text-[#3D2314]" />
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#3D2314] px-1.5 text-[11px] font-bold text-[#FFF8F0]">
              {cartCount}
            </span>
          </button>

          {/* Login / Sign Up */}
          {user ? (
            <div className="hidden items-center gap-2 rounded-full border border-[#EADBC8] bg-[#F5EBDC]/80 py-1.5 pl-3 pr-2 sm:flex">
              <span className="text-xs font-semibold text-[#3D2314]">
                Hi, {user.name.split(' ')[0]}
              </span>
              <button
                type="button"
                onClick={logoutUser}
                title="Sign Out"
                aria-label="Sign Out"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#5C3824] transition hover:bg-[#F7D6E0] hover:text-[#3D2314] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsAuthOpen(true)}
              className="hidden items-center gap-1.5 rounded-full bg-[#3D2314] px-4 py-2 text-sm font-semibold text-[#FFF8F0] shadow-xs transition hover:bg-[#5C3824] sm:flex cursor-pointer"
            >
              <User className="h-4 w-4" />
              <span>Login / Sign Up</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EADBC8] bg-white text-[#3D2314] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="animate-fade-in border-t border-[#EADBC8] bg-[#FFF8F0] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const active = isNavActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.action)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#F7D6E0]/75 font-semibold text-[#3D2314]'
                      : 'text-[#5C3824] hover:bg-[#F5EBDC]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() =>
                handleNavClick(() => navigateTo('menu', { category: 'Wishlist' }))
              }
              className="flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium text-[#5C3824] hover:bg-[#F5EBDC] cursor-pointer"
            >
              <span>Saved Wishlist</span>
              <span className="rounded-full bg-[#F7D6E0] px-2.5 py-0.5 text-xs font-bold text-[#3D2314]">
                {wishlist.length}
              </span>
            </button>
            <div className="mt-2 border-t border-[#EADBC8] pt-3">
              {user ? (
                <div className="flex items-center justify-between rounded-2xl bg-[#F5EBDC] px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-[#3D2314]">{user.name}</p>
                    <p className="text-xs text-[#5C3824]">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      logoutUser();
                      setMobileMenuOpen(false);
                    }}
                    className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#3D2314] shadow-xs cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsAuthOpen(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3D2314] px-4 py-3 text-sm font-semibold text-[#FFF8F0] cursor-pointer"
                >
                  <User className="h-4 w-4" />
                  <span>Login / Sign Up</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
