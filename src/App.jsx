import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import AuthModal from './components/AuthModal';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ProductQuickViewModal from './components/ProductQuickViewModal';
import { StoreProvider, useStore } from './context/StoreContext';
import AboutPage from './pages/AboutPage';
import {
  CartPage,
  CheckoutPage,
  OrderConfirmationPage,
} from './pages/CartCheckoutPages';
import ContactPage from './pages/ContactPage';
import CustomOrderPage from './pages/CustomOrderPage';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';

function BakeryShell() {
  const { activePage, toast } = useStore();

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage />;
      case 'menu':
        return <MenuPage />;
      case 'custom-order':
        return <CustomOrderPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'order-confirmation':
        return <OrderConfirmationPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF8F0] text-[#3D2314]">
      <Navbar />

      <main className="flex-1">{renderPage()}</main>

      <Footer />

      <CartDrawer />
      <AuthModal />
      <ProductQuickViewModal />

      {/* Global Toast Notification */}
      {toast && (
        <div className="animate-fade-up fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#EADBC8] bg-[#3D2314] px-5 py-3 text-xs font-semibold text-[#FFF8F0] shadow-xl sm:text-sm">
          {toast.type === 'info' ? (
            <Info className="h-4 w-4 text-[#F2B5C8]" />
          ) : (
            <CheckCircle2 className="h-4 w-4 text-[#F7D6E0]" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BakeryShell />
    </StoreProvider>
  );
}
