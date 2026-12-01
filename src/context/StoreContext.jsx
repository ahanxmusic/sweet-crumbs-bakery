import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { COUPONS } from '../data/bakeryData';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  CART: 'sweet_crumbs_cart',
  WISHLIST: 'sweet_crumbs_wishlist',
  USER: 'sweet_crumbs_user',
  COUPON: 'sweet_crumbs_coupon',
};

export function StoreProvider({ children }) {
  const [activePage, setActivePage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [appliedCouponCode, setAppliedCouponCode] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.COUPON) || '';
    } catch {
      return '';
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      if (appliedCouponCode) {
        localStorage.setItem(STORAGE_KEYS.COUPON, appliedCouponCode);
      } else {
        localStorage.removeItem(STORAGE_KEYS.COUPON);
      }
    } catch {
      // Ignore storage errors
    }
  }, [appliedCouponCode]);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2800 ? null : prev));
    }, 3000);
  };

  const navigateTo = (page, options = {}) => {
    if (options.category) {
      setSelectedCategory(options.category);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    showToast(`Added "${product.name}" to your basket`);
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
    showToast('Item removed from basket', 'info');
  };

  const updateQuantity = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCouponCode('');
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast(`Removed "${product.name}" from wishlist`, 'info');
        return prev.filter((id) => id !== product.id);
      }
      showToast(`Saved "${product.name}" to wishlist`);
      return [...prev, product.id];
    });
  };

  const applyCoupon = (rawCode) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Please enter a coupon code.' };
    }
    const found = COUPONS.find((c) => c.code === normalized);
    if (!found) {
      return { ok: false, message: 'Invalid coupon code. Try SWEET15, FIRSTCAKE, or CRUMBS10.' };
    }
    if (subtotal < found.minOrder) {
      return {
        ok: false,
        message: `Add ₹${found.minOrder - subtotal} more to unlock ${found.code}.`,
      };
    }
    setAppliedCouponCode(found.code);
    showToast(`Coupon ${found.code} applied!`);
    return { ok: true, message: `${found.code} applied: ${found.label}` };
  };

  const removeCoupon = () => {
    setAppliedCouponCode('');
    showToast('Coupon removed', 'info');
  };

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const activeCoupon = useMemo(() => {
    const found = COUPONS.find((c) => c.code === appliedCouponCode);
    if (!found || subtotal < found.minOrder) return null;
    return found;
  }, [appliedCouponCode, subtotal]);

  const discount = useMemo(() => {
    if (!activeCoupon || subtotal === 0) return 0;
    if (activeCoupon.type === 'percent') {
      return Math.round((subtotal * activeCoupon.value) / 100);
    }
    return Math.min(activeCoupon.value, subtotal);
  }, [activeCoupon, subtotal]);

  const deliveryFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal - discount >= 1500 ? 0 : 79;
  }, [subtotal, discount]);

  const total = Math.max(0, subtotal - discount + deliveryFee);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const loginUser = (userData) => {
    setUser(userData);
    setIsAuthOpen(false);
    showToast(`Welcome, ${userData.name}!`);
  };

  const logoutUser = () => {
    setUser(null);
    showToast('Signed out successfully', 'info');
  };

  const placeOrder = (customerDetails) => {
    const order = {
      orderId: `SCB-${Math.floor(100000 + Math.random() * 900000)}`,
      placedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      items: [...cart],
      subtotal,
      discount,
      couponCode: activeCoupon?.code || null,
      deliveryFee,
      total,
      customer: customerDetails,
    };
    setLastOrder(order);
    clearCart();
    setIsCartOpen(false);
    navigateTo('order-confirmation');
    return order;
  };

  return (
    <StoreContext.Provider
      value={{
        activePage,
        navigateTo,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        cart,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        subtotal,
        discount,
        deliveryFee,
        total,
        activeCoupon,
        appliedCouponCode,
        applyCoupon,
        removeCoupon,
        isCartOpen,
        setIsCartOpen,
        isAuthOpen,
        setIsAuthOpen,
        user,
        loginUser,
        logoutUser,
        quickViewProduct,
        setQuickViewProduct,
        placeOrder,
        lastOrder,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
