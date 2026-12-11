"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Heart, Search, ArrowLeft } from "lucide-react";
import { PERFUMES_DATA } from "@/data/perfumes";
import { Perfume } from "@/types";

interface ProductsProps {
  onToggleWishlist?: (perfume: Perfume) => void;
  wishlistIds?: string[];
}

export default function Products({
  onToggleWishlist,
  wishlistIds = [],
}: ProductsProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", name: "كل العطور" },
    { id: "oriental", name: "عطور شرقية وعود" },
    { id: "men", name: "عطور رجالية" },
    { id: "women", name: "عطور نسائية" },
    { id: "unisex", name: "عطور للجنسين" },
    { id: "niche", name: "مجموعة النيش" },
  ];

  const filteredPerfumes = PERFUMES_DATA.filter((perfume) => {
    const matchesCategory =
      activeCategory === "all" || perfume.category === activeCategory;
    const matchesSearch =
      perfume.arabicName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      perfume.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      perfume.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="py-16 sm:py-24 px-3 sm:px-6 lg:px-8 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#8C6D46] uppercase">
            HAMZA PERFUMES COLLECTION
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-cairo text-[#1A1816] mt-1.5 sm:mt-2">
            تشكيلة العطور المختارة
          </h2>
          <p className="text-xs sm:text-base text-[#6E685F] mt-2 sm:mt-3 font-light leading-relaxed">
            استكشف روائح استثنائية صُممت بأيدي خبراء العطور لتدوم وتلفت الأنظار
          </p>
        </div>

        {/* Filter Pills & Search Bar (Mobile Optimized with horizontal scroll) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 mb-8 sm:mb-10 pb-4 border-b border-[#EAE4DC]">
          {/* Categories Horizontal Scroller */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 scrollbar-none -mx-2 px-2 sm:mx-0 sm:px-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat.id
                    ? "bg-[#1A1816] text-white shadow-sm"
                    : "bg-white text-[#524B42] hover:text-black border border-[#E0D9CF]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن عطر أو نوتة عطرية..."
              className="w-full px-4 py-2 sm:py-2.5 pr-10 text-xs sm:text-sm rounded-full bg-white border border-[#E0D9CF] text-[#1A1816] placeholder-[#9E958A] focus:outline-none focus:border-[#1A1816] transition-all shadow-sm"
            />
            <Search className="w-4 h-4 text-[#8C847A] absolute top-1/2 right-3.5 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Products Grid: 2 Columns on Mobile, 3 on Desktop for sleek luxury app feel */}
        <motion.div
          layout
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8"
        >
          <AnimatePresence>
            {filteredPerfumes.map((perfume, index) => {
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
                  <Link
                    href={`/product/${perfume.id}`}
                    className="flex-1 flex flex-col justify-between cursor-pointer"
                  >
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

                      {/* Bottle Size Pill */}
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

                        {/* Perfume Names */}
                        <h3 className="text-xs sm:text-lg font-bold font-cairo text-[#1A1816] group-hover:text-[#8C6D46] transition-colors leading-snug line-clamp-1">
                          {perfume.arabicName}
                        </h3>
                        <p className="text-[10px] sm:text-xs text-[#8A847C] font-mono tracking-wider truncate">
                          {perfume.name}
                        </p>

                        {/* Scent notes pill tags */}
                        <div className="hidden sm:flex flex-wrap gap-1.5 mt-2.5">
                          {perfume.topNotes.slice(0, 2).map((note, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-md bg-[#F4EFEA] text-[10px] text-[#4A443B]"
                            >
                              {note}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Price & View Details prompt (NO cart or whatsapp buttons as requested) */}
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

                  {/* Wishlist Heart Button (Floats on top of link) */}
                  {onToggleWishlist && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onToggleWishlist(perfume);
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
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredPerfumes.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-[#EAE4DC] mt-6">
            <p className="text-[#8A847C] text-sm">لا توجد عطور مطابقة لبحثك الحالي.</p>
          </div>
        )}
      </div>
    </section>
  );
}
