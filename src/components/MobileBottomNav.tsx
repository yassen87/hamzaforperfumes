"use client";

import Link from "next/link";
import { Home, Sparkles, Heart, ShoppingBag, MessageCircle } from "lucide-react";

interface MobileBottomNavProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
}

export default function MobileBottomNav({
  cartCount,
  wishlistCount,
  onOpenCart,
}: MobileBottomNavProps) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EAE4DC] py-2 px-3 flex justify-around items-center shadow-[0_-5px_20px_rgba(0,0,0,0.06)]">
      {/* Home */}
      <Link
        href="/"
        className="flex flex-col items-center gap-1 text-[#6B655C] hover:text-[#1A1816] active:scale-95 transition-all p-1"
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-semibold">الرئيسية</span>
      </Link>

      {/* Shop */}
      <Link
        href="/shop"
        className="flex flex-col items-center gap-1 text-[#6B655C] hover:text-[#1A1816] active:scale-95 transition-all p-1"
      >
        <Sparkles className="w-5 h-5" />
        <span className="text-[10px] font-semibold">المتجر</span>
      </Link>

      {/* WhatsApp Center Highlight */}
      <a
        href="https://wa.me/201141058632?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D8%AD%D9%85%D8%B2%D9%87%20%D9%84%D9%84%D8%B9%D8%B7%D9%88%D8%B1"
        target="_blank"
        rel="noopener noreferrer"
        className="-mt-5 w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg active:scale-90 transition-all border-2 border-white"
        title="خدمة العملاء واتساب"
        aria-label="خدمة العملاء واتساب"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
      </a>

      {/* Wishlist / Boutique */}
      <Link
        href="/shop"
        className="relative flex flex-col items-center gap-1 text-[#6B655C] hover:text-[#1A1816] active:scale-95 transition-all p-1"
      >
        <Heart className="w-5 h-5" />
        {wishlistCount > 0 && (
          <span className="absolute top-0 right-1 min-w-4 h-4 bg-[#8C6D46] text-white text-[9px] font-bold rounded-full flex items-center justify-center px-1">
            {wishlistCount}
          </span>
        )}
        <span className="text-[10px] font-semibold">المفضلة</span>
      </Link>

      {/* Cart */}
      <button
        onClick={onOpenCart}
        className="relative flex flex-col items-center gap-1 text-[#6B655C] hover:text-[#1A1816] active:scale-95 transition-all p-1"
      >
        <ShoppingBag className="w-5 h-5" />
        {cartCount > 0 && (
          <span className="absolute top-0 right-1 min-w-4 h-4 bg-[#1A1816] text-white text-[9px] font-bold rounded-full flex items-center justify-center px-1">
            {cartCount}
          </span>
        )}
        <span className="text-[10px] font-semibold">السلة</span>
      </button>
    </div>
  );
}
