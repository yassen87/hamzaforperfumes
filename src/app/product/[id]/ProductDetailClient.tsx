"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Star,
  ShoppingBag,
  MessageCircle,
  Heart,
  Truck,
  ShieldCheck,
  Clock,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Share2,
  CheckCircle2,
  Wind,
  Layers,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import { Perfume } from "@/types";
import { PERFUMES_DATA } from "@/data/perfumes";
import { REVIEWS_DATA } from "@/data/reviews";
import { useCart } from "@/lib/useCart";
import confetti from "canvas-confetti";

interface ProductDetailClientProps {
  perfume: Perfume;
}

export default function ProductDetailClient({ perfume }: ProductDetailClientProps) {
  const [selectedSize, setSelectedSize] = useState<string>("100ml");
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<"pyramid" | "performance" | "details">("pyramid");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const {
    cartItems,
    wishlistIds,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    toggleWishlist,
  } = useCart();

  const isWishlisted = wishlistIds.includes(perfume.id);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddToCart = () => {
    addToCart(perfume, quantity);

    try {
      confetti({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.8 },
        colors: ["#C5A880", "#1A1816", "#D4C5B3"],
      });
    } catch {
      // ignore
    }

    showToast(`تمت إضافة ${quantity} من "${perfume.arabicName}" إلى السلة 🛍️`);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const relatedPerfumes = PERFUMES_DATA.filter((p) => p.id !== perfume.id).slice(0, 3);

  const whatsappMessage = encodeURIComponent(
    `مرحباً حمزه للعطور، أود طلب عطر "${perfume.arabicName}" (${perfume.name}) الحجم: ${selectedSize}، الكمية: ${quantity}، السعر: ${perfume.price * quantity} ج.م`
  );

  const reviewsForThisPerfume = REVIEWS_DATA.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A1816] relative pb-16 md:pb-0 selection:bg-[#1A1816] selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 bg-[#1A1816] text-white text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-ping" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Navbar */}
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={isWishlisted ? 1 : 0}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => {}}
      />

      {/* Main Content Area */}
      <main className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#8C847A] mb-6 sm:mb-8 overflow-x-auto whitespace-nowrap pb-1">
          <Link href="/" className="hover:text-black transition-colors">
            الرئيسية
          </Link>
          <ChevronLeft className="w-3.5 h-3.5" />
          <Link href="/#products" className="hover:text-black transition-colors">
            المتجر
          </Link>
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="text-[#8C6D46] font-semibold">{perfume.categoryLabel}</span>
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="text-[#1A1816] font-bold">{perfume.arabicName}</span>
        </nav>

        {/* Product Hero Layout: Grid 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* Left Column: Product Showcase Gallery (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square sm:aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-b from-[#F7F4EF] to-[#EDE7DF] border border-[#EAE4DC] shadow-lg group">
              <Image
                src={perfume.image}
                alt={perfume.arabicName}
                fill
                priority
                className="object-contain p-6 group-hover:scale-105 transition-transform duration-700 ease-out drop-shadow-2xl"
              />

              {/* Badges Overlay */}
              <div className="absolute top-4 right-4 flex flex-col gap-2 items-end z-10">
                {perfume.isBestseller && (
                  <span className="px-3.5 py-1 rounded-full bg-[#1A1816] text-white text-xs font-bold shadow-md">
                    الأكثر طلباً ⭐
                  </span>
                )}
                {perfume.isNew && (
                  <span className="px-3.5 py-1 rounded-full bg-[#8C6D46] text-white text-xs font-bold shadow-md">
                    إصدار حصري ✨
                  </span>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => {
                  const added = toggleWishlist(perfume);
                  showToast(added ? "تمت الإضافة للمفضلة ❤️" : "تم الحذف من المفضلة");
                }}
                className={`absolute top-4 left-4 p-3 rounded-full transition-all duration-200 z-10 shadow-md ${
                  isWishlisted ? "bg-red-50 text-red-500" : "bg-white/90 text-[#444] hover:text-red-500"
                }`}
                title="إضافة للمفضلة"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? "fill-red-500" : ""}`} />
              </button>

              {/* Volume Indicator */}
              <div className="absolute bottom-4 right-4 px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md text-xs font-bold text-white border border-white/15">
                {perfume.volume}
              </div>
            </div>

            {/* Quick Guarantees Chips underneath image */}
            <div className="grid grid-cols-3 gap-2.5 pt-2">
              <div className="p-3 rounded-2xl bg-white border border-[#EAE4DC] flex flex-col items-center text-center gap-1 shadow-sm">
                <Truck className="w-5 h-5 text-[#8C6D46]" />
                <span className="text-[11px] font-bold text-[#1A1816]">شحن مجاني</span>
                <span className="text-[9px] text-[#8C847A]">لكل المحافظات</span>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-[#EAE4DC] flex flex-col items-center text-center gap-1 shadow-sm">
                <Clock className="w-5 h-5 text-[#8C6D46]" />
                <span className="text-[11px] font-bold text-[#1A1816]">+24h ثبات</span>
                <span className="text-[9px] text-[#8C847A]">تركيز إكستري</span>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-[#EAE4DC] flex flex-col items-center text-center gap-1 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-[#8C6D46]" />
                <span className="text-[11px] font-bold text-[#1A1816]">معاينة عند الاستلام</span>
                <span className="text-[9px] text-[#8C847A]">ضمان الرضا</span>
              </div>
            </div>
          </div>

          {/* Right Column: Perfume Information & Action Panel (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-right">
            
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between text-xs text-[#8C6D46] mb-2">
                <span className="font-bold tracking-wider uppercase font-mono">{perfume.name}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F4EFEA] text-[#1A1816] font-semibold">
                  {perfume.categoryLabel}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-cairo text-[#1A1816] leading-tight">
                {perfume.arabicName}
              </h1>

              <p className="text-sm sm:text-base text-[#6E685F] mt-2 font-light leading-relaxed">
                {perfume.tagline}
              </p>

              {/* Rating Review Stars */}
              <div className="flex items-center gap-2 mt-3.5">
                <div className="flex items-center gap-1 text-[#C5A880]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C5A880]" />
                  ))}
                </div>
                <span className="text-sm font-bold text-[#1A1816]">{perfume.rating}</span>
                <span className="text-xs text-[#8C847A]">({perfume.reviewsCount} تقييم حقيقي)</span>
                <span className="text-xs text-[#2E7D32] bg-[#E8F5E9] px-2 py-0.5 rounded-full font-medium">
                  طلب موثق ✓
                </span>
              </div>
            </div>

            {/* Pricing Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#EAE4DC] flex items-baseline justify-between shadow-sm">
              <div>
                <span className="text-xs text-[#8C847A] block mb-0.5">السعر الحالي:</span>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#1A1816]">
                    {perfume.price} <span className="text-sm font-normal text-[#8C847A]">ج.م / EGP</span>
                  </span>
                  {perfume.originalPrice && (
                    <span className="text-base text-[#9E958A] line-through">
                      {perfume.originalPrice} ج.م
                    </span>
                  )}
                </div>
              </div>

              {perfume.originalPrice && (
                <span className="px-3 py-1 rounded-xl bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold">
                  وفر {perfume.originalPrice - perfume.price} ج.م
                </span>
              )}
            </div>

            {/* Size / Volume Choice */}
            <div>
              <span className="text-xs font-bold text-[#1A1816] block mb-2">اختر الحجم:</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedSize("100ml")}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                    selectedSize === "100ml"
                      ? "bg-[#1A1816] text-white border-[#1A1816] shadow-sm"
                      : "bg-white text-[#555] border-[#E0D9CF] hover:border-[#1A1816]"
                  }`}
                >
                  100 مل مركز (الأكثر طلباً)
                </button>
                <button
                  onClick={() => setSelectedSize("50ml")}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                    selectedSize === "50ml"
                      ? "bg-[#1A1816] text-white border-[#1A1816] shadow-sm"
                      : "bg-white text-[#555] border-[#E0D9CF] hover:border-[#1A1816]"
                  }`}
                >
                  50 مل تجربة خاصة
                </button>
              </div>
            </div>

            {/* Quantity Selector & Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                {/* Quantity Controls */}
                <div className="flex items-center gap-3 p-1.5 rounded-xl bg-white border border-[#E0D9CF]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 rounded-lg bg-[#FAF8F5] hover:bg-[#1A1816] hover:text-white transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-sm px-2 min-w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 rounded-lg bg-[#FAF8F5] hover:bg-[#1A1816] hover:text-white transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart Primary Button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-[#1A1816] hover:bg-black text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>إضافة إلى السلة ({perfume.price * quantity} ج.م)</span>
                </button>
              </div>
            </div>

            {/* Interactive Tabs: الهرم العطري والمواصفات */}
            <div className="pt-4 border-t border-[#EAE4DC]">
              <div className="flex items-center gap-2 border-b border-[#EAE4DC] pb-2">
                <button
                  onClick={() => setActiveTab("pyramid")}
                  className={`pb-2 text-xs sm:text-sm font-bold transition-all relative ${
                    activeTab === "pyramid"
                      ? "text-[#1A1816] border-b-2 border-[#1A1816]"
                      : "text-[#8C847A] hover:text-[#1A1816]"
                  }`}
                >
                  الهرم العطري والنوتات
                </button>
                <button
                  onClick={() => setActiveTab("performance")}
                  className={`pb-2 text-xs sm:text-sm font-bold transition-all relative ${
                    activeTab === "performance"
                      ? "text-[#1A1816] border-b-2 border-[#1A1816]"
                      : "text-[#8C847A] hover:text-[#1A1816]"
                  }`}
                >
                  الثبات والفوحان
                </button>
                <button
                  onClick={() => setActiveTab("details")}
                  className={`pb-2 text-xs sm:text-sm font-bold transition-all relative ${
                    activeTab === "details"
                      ? "text-[#1A1816] border-b-2 border-[#1A1816]"
                      : "text-[#8C847A] hover:text-[#1A1816]"
                  }`}
                >
                  وصف وتركيبة العطر
                </button>
              </div>

              <div className="pt-4">
                {activeTab === "pyramid" && (
                  <div className="space-y-3 bg-white p-5 rounded-2xl border border-[#EAE4DC]">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-[#FAF8F5] border border-[#EAE4DC] flex items-center justify-center text-[#8C6D46] shrink-0 font-bold text-xs">
                        1
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#8C6D46] block">قمة العطر (افتتاحية):</span>
                        <p className="text-xs sm:text-sm text-[#444] mt-0.5">{perfume.topNotes.join(" • ")}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-[#FAF8F5] border border-[#EAE4DC] flex items-center justify-center text-[#8C6D46] shrink-0 font-bold text-xs">
                        2
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#8C6D46] block">قلب العطر (جوهر الرائحة):</span>
                        <p className="text-xs sm:text-sm text-[#444] mt-0.5">{perfume.heartNotes.join(" • ")}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-[#FAF8F5] border border-[#EAE4DC] flex items-center justify-center text-[#8C6D46] shrink-0 font-bold text-xs">
                        3
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#8C6D46] block">قاعدة العطر (ثبات يدوم طويلاً):</span>
                        <p className="text-xs sm:text-sm text-[#444] mt-0.5">{perfume.baseNotes.join(" • ")}</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "performance" && (
                  <div className="grid grid-cols-2 gap-4 bg-white p-5 rounded-2xl border border-[#EAE4DC]">
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE4DC] space-y-1">
                      <Clock className="w-5 h-5 text-[#8C6D46]" />
                      <span className="text-xs text-[#8C847A] block">مستوى الثبات</span>
                      <strong className="text-sm text-[#1A1816] block">{perfume.longevity}</strong>
                      <div className="w-full h-1.5 bg-[#EAE4DC] rounded-full overflow-hidden mt-2">
                        <div className="w-[95%] h-full bg-[#8C6D46] rounded-full" />
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE4DC] space-y-1">
                      <Wind className="w-5 h-5 text-[#8C6D46]" />
                      <span className="text-xs text-[#8C847A] block">مستوى الفوحان والانتشار</span>
                      <strong className="text-sm text-[#1A1816] block">{perfume.sillage}</strong>
                      <div className="w-full h-1.5 bg-[#EAE4DC] rounded-full overflow-hidden mt-2">
                        <div className="w-[90%] h-full bg-[#C5A880] rounded-full" />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "details" && (
                  <div className="bg-white p-5 rounded-2xl border border-[#EAE4DC]">
                    <p className="text-sm text-[#4A443B] leading-relaxed">
                      {perfume.description}
                    </p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Customer Reviews for this specific perfume */}
        <section className="mt-20 pt-12 border-t border-[#EAE4DC]">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold text-[#8C6D46] uppercase tracking-widest">
              REVIEWS & TESTIMONIALS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-cairo text-[#1A1816] mt-1">
              آراء من جربوا {perfume.arabicName}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviewsForThisPerfume.map((rev) => (
              <div
                key={rev.id}
                className="p-5 rounded-2xl bg-white border border-[#EAE4DC] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-sm text-[#1A1816] flex items-center gap-1">
                      {rev.customerName}
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32]" />
                    </span>
                    <div className="flex gap-0.5 text-[#C5A880]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#C5A880]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#555] leading-relaxed mb-4">
                    "{rev.comment}"
                  </p>
                </div>
                <span className="text-[11px] text-[#8C847A] pt-2 border-t border-[#F4EFEA]">
                  {rev.city} • {rev.date}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Related Perfumes (عطور مقترحة قد تعجبك) */}
        <section className="mt-20 pt-12 border-t border-[#EAE4DC]">
          <div className="flex items-end justify-between mb-8">
            <div className="text-right">
              <span className="text-xs font-bold text-[#8C6D46] uppercase tracking-widest">
                YOU MAY ALSO LIKE
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-cairo text-[#1A1816] mt-1">
                عطور أخرى مختارة بعناية
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs sm:text-sm font-bold text-[#8C6D46] hover:underline flex items-center gap-1"
            >
              <span>مشاهدة كل العطور بالمتجر</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
            {relatedPerfumes.map((rel) => (
              <Link
                key={rel.id}
                href={`/product/${rel.id}`}
                className="group bg-white rounded-2xl sm:rounded-3xl border border-[#EAE4DC] hover:border-[#D4C5B3] hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div className="relative aspect-square sm:aspect-[4/3] bg-[#F7F4EF] overflow-hidden">
                  <Image
                    src={rel.image}
                    alt={rel.arabicName}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-white/90 text-[10px] font-bold text-[#1A1816]">
                    {rel.volume}
                  </span>
                </div>

                <div className="p-3 sm:p-5 text-right space-y-1">
                  <span className="text-[10px] text-[#8C6D46] font-semibold">{rel.categoryLabel}</span>
                  <h3 className="text-xs sm:text-base font-bold text-[#1A1816] group-hover:text-[#8C6D46] transition-colors truncate">
                    {rel.arabicName}
                  </h3>
                  <div className="flex items-baseline justify-between pt-1">
                    <span className="text-sm sm:text-lg font-extrabold text-[#1A1816]">
                      {rel.price} ج.م
                    </span>
                    <span className="text-[10px] sm:text-xs text-[#8C6D46] font-semibold">
                      عرض التفاصيل ←
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        cartCount={totalCartCount}
        wishlistCount={isWishlisted ? 1 : 0}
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
    </div>
  );
}
