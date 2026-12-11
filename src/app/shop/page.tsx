"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Star,
  Heart,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import CartDrawer from "@/components/CartDrawer";
import { Perfume } from "@/types";
import { PERFUMES_DATA } from "@/data/perfumes";
import { useCart } from "@/lib/useCart";

export default function ShopPage() {
  const [perfumes, setPerfumes] = useState<Perfume[]>(PERFUMES_DATA);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [maxPrice, setMaxPrice] = useState<number>(1500);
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

  // Fetch live perfumes from the Backend API
  useEffect(() => {
    async function loadPerfumes() {
      try {
        const res = await fetch("/api/perfumes");
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.perfumes) && data.perfumes.length > 0) {
            setPerfumes(data.perfumes);
          }
        }
      } catch (err) {
        console.error("Failed to fetch perfumes from API, using fallback data", err);
      } finally {
        setLoading(false);
      }
    }
    loadPerfumes();
  }, []);

  const categories = [
    { id: "all", name: "كل التشكيلة", count: perfumes.length },
    { id: "oriental", name: "عطور شرقية وعود", count: perfumes.filter((p) => p.category === "oriental").length },
    { id: "men", name: "عطور رجالية", count: perfumes.filter((p) => p.category === "men").length },
    { id: "women", name: "عطور نسائية", count: perfumes.filter((p) => p.category === "women").length },
    { id: "unisex", name: "عطور للجنسين", count: perfumes.filter((p) => p.category === "unisex").length },
    { id: "niche", name: "مجموعة النيش الفاخرة", count: perfumes.filter((p) => p.category === "niche").length },
  ];

  const filteredAndSortedPerfumes = useMemo(() => {
    return perfumes
      .filter((perfume) => {
        const matchesCategory = selectedCategory === "all" || perfume.category === selectedCategory;
        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !query ||
          perfume.name.toLowerCase().includes(query) ||
          perfume.arabicName.includes(query) ||
          perfume.tagline.includes(query) ||
          perfume.description.includes(query) ||
          perfume.topNotes.some((n) => n.includes(query)) ||
          perfume.heartNotes.some((n) => n.includes(query)) ||
          perfume.baseNotes.some((n) => n.includes(query));
        const matchesPrice = perfume.price <= maxPrice;
        return matchesCategory && matchesSearch && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        // default featured: bestsellers & new first
        if (a.isBestseller && !b.isBestseller) return -1;
        if (!a.isBestseller && b.isBestseller) return 1;
        return 0;
      });
  }, [perfumes, selectedCategory, searchQuery, sortBy, maxPrice]);

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1A1816] relative pb-20 md:pb-0 selection:bg-[#1A1816] selection:text-white">
      {/* Navbar */}
      <Navbar
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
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

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 bg-[#1A1816] text-white text-xs sm:text-sm px-4 sm:px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-ping" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Boutique Hero Header */}
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 bg-gradient-to-b from-[#181512] via-[#241F1A] to-[#FAF8F5] text-white relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A880]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-[#EAD8C3] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>بوتيك حمزه للعطور الفاخرة | Hamza Parfums Boutique</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-cairo text-white tracking-tight leading-tight max-w-3xl mx-auto">
            متجر العطور الملكية والنيش
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#D0C4B7] max-w-2xl mx-auto font-light leading-relaxed">
            استكشف روائع التركيبات العطرية المستوحاة من سحر الشرق وأناقة فرنسا. ثبات استثنائي، فوحان يأسر الحواس، وزيوت نقية مصممة لأصحاب الذوق الرفيع.
          </p>

          {/* Quick Value Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-[#EAD8C3] font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C5A880]" />
              <span>زيوت عطرية أصلية 100%</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#C5A880]" />
              <span>شحن سريع لجميع محافظات مصر</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-[#C5A880]" />
              <span>معاينة العطر والتجربة قبل الدفع</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-20">
        
        {/* Search & Filter Control Bar */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#EAE4DC] shadow-[0_10px_30px_rgba(26,24,22,0.06)] p-4 sm:p-6 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 justify-between">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8A847C]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث باسم العطر، النوتات (عود، عنبر، فانيليا، مسك)..."
                className="w-full pl-9 pr-10 py-2.5 sm:py-3 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] text-xs sm:text-sm text-[#1A1816] placeholder:text-[#9E958A] focus:outline-none focus:border-[#C5A880] focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-1 text-[#8A847C] hover:text-[#1A1816]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2">
              <label htmlFor="shop-sort" className="text-xs text-[#6B655C] font-semibold whitespace-nowrap">الترتيب:</label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3.5 py-2.5 sm:py-3 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] text-xs sm:text-sm font-semibold text-[#1A1816] focus:outline-none focus:border-[#C5A880] transition-all cursor-pointer"
              >
                <option value="featured">الأكثر تميزاً وشهرة</option>
                <option value="price-asc">السعر: من الأقل للأعلى</option>
                <option value="price-desc">السعر: من الأعلى للأقل</option>
                <option value="rating">الأعلى تقييماً (5 نجوم)</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-t border-[#F2ECE3] pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? "bg-[#1A1816] text-[#EAD8C3] shadow-md"
                    : "bg-[#FAF8F5] text-[#6B655C] hover:bg-[#F2EDE6] hover:text-[#1A1816] border border-[#EAE4DC]"
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    selectedCategory === cat.id
                      ? "bg-[#C5A880]/30 text-white"
                      : "bg-[#EAE4DC] text-[#7A746B]"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>

          {/* Results count & active search summary */}
          <div className="flex items-center justify-between text-xs text-[#8A847C] pt-2 border-t border-[#F2ECE3]">
            <span>
              عرض <strong className="text-[#1A1816]">{filteredAndSortedPerfumes.length}</strong> من أصل {perfumes.length} عطر فاخر
            </span>
            {(searchQuery || selectedCategory !== "all") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="text-[#8C6D46] hover:underline font-semibold"
              >
                إعادة ضبط الفلاتر ↺
              </button>
            )}
          </div>
        </div>

        {/* Perfumes Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8 mb-16"
        >
          <AnimatePresence>
            {filteredAndSortedPerfumes.map((perfume, index) => {
              const isWishlisted = wishlistIds.includes(perfume.id);

              return (
                <motion.div
                  key={perfume.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="group bg-white rounded-2xl sm:rounded-3xl border border-[#EAE4DC] hover:border-[#C5A880] hover:shadow-[0_15px_35px_-10px_rgba(26,24,22,0.12)] transition-all duration-300 overflow-hidden flex flex-col justify-between relative"
                >
                  {/* Card is directly a link to the dedicated product detail page */}
                  <Link href={`/product/${perfume.id}`} className="flex-1 flex flex-col justify-between">
                    
                    {/* Image Container with Studio Background */}
                    <div className="relative aspect-square sm:aspect-[4/3] bg-gradient-to-b from-[#F7F4EF] to-[#EDE7DF] overflow-hidden">
                      <Image
                        src={perfume.image}
                        alt={perfume.arabicName}
                        fill
                        className="object-contain p-3 group-hover:scale-108 transition-transform duration-500 ease-out drop-shadow-md"
                      />

                      {/* Top Badges */}
                      <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex flex-col gap-1 items-end z-10 pointer-events-none">
                        {perfume.isBestseller && (
                          <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#1A1816] text-[#EAD8C3] text-[9px] sm:text-[11px] font-bold shadow-sm border border-[#C5A880]/30">
                            الأكثر مبيعاً ⭐
                          </span>
                        )}
                        {perfume.isNew && (
                          <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#8C6D46] text-white text-[9px] sm:text-[11px] font-bold shadow-sm">
                            جديد ✨
                          </span>
                        )}
                      </div>

                      {/* Bottle Volume Pill */}
                      <span className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 px-2 py-0.5 rounded bg-white/90 backdrop-blur-sm text-[9px] sm:text-[11px] font-semibold text-[#524B42] border border-[#EAE4DC]">
                        {perfume.volume}
                      </span>
                    </div>

                    {/* Perfume Info */}
                    <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between space-y-2 sm:space-y-4">
                      <div>
                        {/* Category & Rating */}
                        <div className="flex items-center justify-between text-[10px] sm:text-xs text-[#8A847C] mb-1">
                          <span className="font-semibold text-[#8C6D46] truncate">{perfume.categoryLabel}</span>
                          <div className="flex items-center gap-1 text-[#C5A880]">
                            <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#C5A880]" />
                            <span className="font-bold text-[#1A1816] text-[10px] sm:text-xs">{perfume.rating}</span>
                          </div>
                        </div>

                        {/* Perfume Title */}
                        <h3 className="text-xs sm:text-lg font-bold font-cairo text-[#1A1816] group-hover:text-[#8C6D46] transition-colors leading-snug line-clamp-1">
                          {perfume.arabicName}
                        </h3>
                        <p className="text-[10px] sm:text-xs text-[#8A847C] font-mono tracking-wider truncate">
                          {perfume.name}
                        </p>

                        {/* Scent Notes Preview Tags */}
                        <div className="hidden sm:flex flex-wrap gap-1.5 mt-2.5">
                          {perfume.topNotes.slice(0, 3).map((note, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-md bg-[#F4EFEA] text-[10px] text-[#4A443B]"
                            >
                              {note}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Price & View Details Action Indicator (NO Cart/WhatsApp button) */}
                      <div className="pt-2 sm:pt-3 border-t border-[#EAE4DC] flex items-center justify-between">
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-base sm:text-xl font-extrabold text-[#1A1816]">
                              {perfume.price} <span className="text-[10px] sm:text-xs font-normal text-[#8A847C]">ج.م</span>
                            </span>
                            {perfume.originalPrice && (
                              <span className="text-[10px] sm:text-xs text-[#A29A8F] line-through">
                                {perfume.originalPrice} ج.م
                              </span>
                            )}
                          </div>
                          <span className="text-[9px] sm:text-[11px] text-[#8C6D46] font-medium block">
                            شامل الضريبة
                          </span>
                        </div>

                        <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#FAF8F5] group-hover:bg-[#1A1816] group-hover:text-white text-[#1A1816] border border-[#EAE4DC] flex items-center justify-center transition-all duration-300">
                          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:-translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Wishlist Heart Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      const added = toggleWishlist(perfume);
                      showToast(
                        added
                          ? `تمت إضافة "${perfume.arabicName}" للمفضلة ❤️`
                          : `تمت إزالة "${perfume.arabicName}" من المفضلة`
                      );
                    }}
                    className={`absolute top-2 left-2 sm:top-3 sm:left-3 p-1.5 sm:p-2 rounded-full transition-all duration-200 z-20 shadow-sm ${
                      isWishlisted
                        ? "bg-red-50 text-red-500"
                        : "bg-white/90 hover:bg-white text-[#555] hover:text-red-500"
                    }`}
                    title="إضافة للمفضلة"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isWishlisted ? "fill-red-500" : ""}`}
                    />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredAndSortedPerfumes.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#EAE4DC] shadow-sm mb-16 p-6">
            <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#EAE4DC] flex items-center justify-center mx-auto mb-4 text-2xl">
              🔍
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#1A1816]">
              لم نعثر على عطور مطابقة لبحثك
            </h3>
            <p className="text-xs sm:text-sm text-[#8A847C] mt-1 max-w-md mx-auto">
              جرب البحث بكلمات أخرى أو تصفح الأقسام المقترحة أعلاه، أو تواصل معنا لصناعة تركيبة خاصة.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-4 px-6 py-2.5 rounded-full bg-[#1A1816] text-white text-xs font-bold hover:bg-black transition-all"
            >
              عرض كل العطور
            </button>
          </div>
        )}
      </section>

      {/* Footer */}
      <Footer />

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
      />
    </main>
  );
}
