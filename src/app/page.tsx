"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import AboutSection from "@/components/AboutSection";
import Reviews from "@/components/Reviews";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import MobileBottomNav from "@/components/MobileBottomNav";
import { Perfume } from "@/types";
import { useCart } from "@/lib/useCart";

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const {
    cartItems,
    wishlistIds,
    updateQuantity,
    removeItem,
    clearCart,
    toggleWishlist,
  } = useCart();

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleWishlist = (perfume: Perfume) => {
    const added = toggleWishlist(perfume);
    showToast(
      added
        ? `تمت إضافة "${perfume.arabicName}" للمفضلة ❤️`
        : `تمت إزالة "${perfume.arabicName}" من المفضلة`
    );
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1A1816] relative pb-16 md:pb-0 selection:bg-[#1A1816] selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 bg-[#1A1816] text-white text-xs sm:text-sm px-4 sm:px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-ping" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Main Clean Light Navbar */}
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={scrollToProducts}
      />

      {/* Hero Section */}
      <Hero />

      {/* Products Section (Cards now link directly to /product/[id] without cart/whatsapp buttons) */}
      <Products
        onToggleWishlist={handleToggleWishlist}
        wishlistIds={wishlistIds}
      />

      {/* Story / About Section */}
      <AboutSection />

      {/* Customer Reviews Section (Windmill Animation) */}
      <Reviews />

      {/* Store Location & Contact */}
      <ContactSection />

      {/* Footer with Transystems Developer Signature */}
      <Footer />

      {/* Mobile Sticky Bottom App Navigation Bar */}
      <MobileBottomNav
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />
    </main>
  );
}
