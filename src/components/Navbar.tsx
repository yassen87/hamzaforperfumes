"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Heart, ShoppingBag, Menu, X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenSearch?: () => void;
}

export default function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "الرئيسية", enName: "Home", href: "/" },
    { name: "المتجر", enName: "Shop", href: "/shop" },
    { name: "عن حمزه", enName: "About", href: "/#about" },
    { name: "آراء العملاء", enName: "Reviews", href: "/#reviews" },
    { name: "تواصل معنا", enName: "Contact", href: "/#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Ticker with Mobile Safe Area */}
      <div className="bg-[#120F0D] text-white py-1.5 px-4 overflow-hidden border-b border-[#25201C] text-[10px] sm:text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          <div className="animate-ticker flex items-center gap-6 whitespace-nowrap text-[#D8CEBF] font-medium">
            <span>شحن مجاني للطلبات فوق 1,500 ج.م 🚚</span>
            <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
            <span>Buy 2,500 EGP Get 10% Off + Free Shipping</span>
            <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
            <span>زيوت عطرية فرنسية أصلية وثبات يتجاوز 24 ساعة ✨</span>
            <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
            <span>شحن مجاني للطلبات فوق 1,500 ج.م 🚚</span>
            <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
            <span>Buy 2,500 EGP Get 10% Off + Free Shipping</span>
          </div>
        </div>
      </div>

      {/* Main Luxury Navbar */}
      <nav
        className={`bg-white/95 backdrop-blur-md transition-all duration-300 border-b ${
          scrolled ? "border-[#EAE4DC] shadow-sm py-2" : "border-[#EFEBE4] py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="حمزه للعطور"
                width={46}
                height={46}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <div className="flex flex-col text-right">
              <span className="text-base sm:text-lg font-extrabold text-[#1A1816] font-cairo leading-none">
                حمزه للعطور
              </span>
              <span className="text-[9px] tracking-[0.2em] text-[#8C6D46] font-semibold uppercase mt-0.5 font-mono">
                HAMZA PERFUMES
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-[#3D3730] hover:text-[#8C6D46] transition-colors relative py-1 group"
              >
                <span>{link.name}</span>
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8C6D46] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-right" />
              </Link>
            ))}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            
            {/* Wishlist Link */}
            <Link
              href="/#products"
              className="relative p-2 rounded-full hover:bg-[#FAF8F5] transition-colors text-[#1A1816] hidden sm:block"
              title="المفضلة"
            >
              <Heart className="w-5 h-5 text-[#1A1816]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 bg-[#8C6D46] text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-full hover:bg-[#FAF8F5] transition-colors text-[#1A1816]"
              title="سلة المشتريات"
            >
              <ShoppingBag className="w-5 h-5 text-[#1A1816]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 bg-[#1A1816] text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Customer Service WhatsApp CTA (Desktop) */}
            <a
              href="https://wa.me/201141058632?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D8%AD%D9%85%D8%B2%D9%87%20%D9%84%D9%84%D8%B9%D8%B7%D9%88%D8%B1"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1A1816] hover:bg-black text-white text-xs font-bold transition-all shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>خدمة العملاء</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden hover:bg-[#FAF8F5] rounded-lg text-[#1A1816]"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-[#EAE4DC] bg-white px-5 py-4 shadow-xl"
            >
              <div className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-bold text-[#1A1816] hover:text-[#8C6D46] py-2 border-b border-[#FAF8F5] flex justify-between items-center"
                  >
                    <span>{link.name}</span>
                    <span className="text-xs text-[#9E958A] font-normal">{link.enName}</span>
                  </Link>
                ))}
                
                <a
                  href="https://wa.me/201141058632"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 py-3 rounded-xl bg-[#1A1816] text-white text-xs font-bold flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>تواصل مع خدمة العملاء (01141058632)</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
