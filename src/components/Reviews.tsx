"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, MessageSquarePlus, CheckCircle, Sparkles, ArrowLeft, RefreshCw } from "lucide-react";
import { REVIEWS_DATA } from "@/data/reviews";
import { CustomerReview } from "@/types";

interface ReviewsProps {
  onSelectPerfumeById?: (id: string) => void;
}

export default function Reviews({ onSelectPerfumeById }: ReviewsProps) {
  const [reviews, setReviews] = useState<CustomerReview[]>(REVIEWS_DATA);
  const [[currentIndex, direction], setPage] = useState<[number, number]>([0, 0]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newComment, setNewComment] = useState("");
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const reviewIndex = ((currentIndex % reviews.length) + reviews.length) % reviews.length;
  const currentReview = reviews[reviewIndex];

  const paginate = (newDirection: number) => {
    setPage([currentIndex + newDirection, newDirection]);
  };

  // Auto-play timer
  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex, isAutoPlay, reviews.length]);

  // Windmill Animation Variants (Pivoting like windmill blades)
  const windmillVariants = {
    enter: (dir: number) => ({
      rotate: dir > 0 ? 30 : -30,
      x: dir > 0 ? 100 : -100,
      y: 50,
      opacity: 0,
      scale: 0.82,
      transformOrigin: "50% 120%",
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    }),
    center: {
      rotate: 0,
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      zIndex: 10,
      transformOrigin: "50% 120%",
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
    exit: (dir: number) => ({
      rotate: dir > 0 ? -30 : 30,
      x: dir > 0 ? -100 : 100,
      y: 50,
      opacity: 0,
      scale: 0.82,
      zIndex: 0,
      transformOrigin: "50% 120%",
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    }),
  };

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: newName,
          city: newCity || "القاهرة",
          rating: 5,
          comment: newComment,
          perfumePurchased: "جولدن اليكسير الفاخر",
          perfumeEnName: "GOLDEN ELIXIR",
          perfumePrice: "LE 150.00 – LE 1,350.00",
          perfumeImage: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=400&q=80",
          perfumeId: "royal-oud",
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setReviews([data.review, ...reviews]);
        setSubmittedSuccess(true);
        setTimeout(() => {
          setSubmittedSuccess(false);
          setShowAddModal(false);
          setNewName("");
          setNewComment("");
          setNewCity("");
          setPage([0, 0]);
        }, 1500);
      }
    } catch {
      alert("حدث خطأ أثناء إرسال التقييم");
    }
  };

  const handleShopNow = (perfumeId: string) => {
    if (onSelectPerfumeById) {
      onSelectPerfumeById(perfumeId);
    } else {
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Preview helper for side peek cards
  const prevIndex = ((reviewIndex - 1 + reviews.length) % reviews.length);
  const nextIndex = ((reviewIndex + 1) % reviews.length);

  return (
    <section
      id="reviews"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#161311] text-white overflow-hidden"
      onMouseEnter={() => setIsAutoPlay(false)}
      onMouseLeave={() => setIsAutoPlay(true)}
      onTouchStart={() => setIsAutoPlay(false)}
      onTouchEnd={() => setIsAutoPlay(true)}
    >
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[800px] h-[550px] sm:h-[800px] bg-[#C5A880]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute -bottom-20 right-10 w-96 h-96 bg-[#8C6D46]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-[#EAD8C3]">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>تقييمات موثقة من مشترين حقيقيين</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-cairo text-white leading-tight">
            تجارب عملاء حمزه للعطور
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#D0C2B2] font-light leading-relaxed">
            انقر أو اسحب لمشاهدة تأثير حركة طاحونة الهواء (Windmill Transition) وتقييمات عملائنا
          </p>
        </div>

        {/* Windmill Stage Carousel */}
        <div className="relative h-[480px] sm:h-[450px] flex items-center justify-center overflow-visible">
          
          {/* Background Left Windmill Wing (Peek card) */}
          <div
            onClick={() => paginate(-1)}
            className="hidden sm:block absolute left-4 lg:left-12 w-[280px] h-[360px] bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/15 cursor-pointer transform -rotate-12 translate-y-6 scale-90 opacity-40 hover:opacity-70 transition-all duration-300 z-0 pointer-events-auto"
            title="السابق"
          >
            <div className="flex gap-1 text-[#C5A880] mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#C5A880]" />
              ))}
            </div>
            <p className="text-xs text-white/80 line-clamp-4 font-cairo font-bold">
              {reviews[prevIndex].comment}
            </p>
            <span className="text-[11px] text-[#C5A880] mt-4 block">
              {reviews[prevIndex].customerName}
            </span>
          </div>

          {/* Background Right Windmill Wing (Peek card) */}
          <div
            onClick={() => paginate(1)}
            className="hidden sm:block absolute right-4 lg:right-12 w-[280px] h-[360px] bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/15 cursor-pointer transform rotate-12 translate-y-6 scale-90 opacity-40 hover:opacity-70 transition-all duration-300 z-0 pointer-events-auto"
            title="التالي"
          >
            <div className="flex gap-1 text-[#C5A880] mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#C5A880]" />
              ))}
            </div>
            <p className="text-xs text-white/80 line-clamp-4 font-cairo font-bold">
              {reviews[nextIndex].comment}
            </p>
            <span className="text-[11px] text-[#C5A880] mt-4 block">
              {reviews[nextIndex].customerName}
            </span>
          </div>

          {/* Central Active Card with Smooth Windmill 3D Pivot Rotation */}
          <div className="relative w-full max-w-[340px] sm:max-w-[420px] h-[440px] sm:h-[420px] flex items-center justify-center">
            <AnimatePresence custom={direction} mode="popLayout">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={windmillVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = Math.abs(offset.x) * velocity.x;
                  if (swipe < -100 || offset.x < -80) {
                    paginate(1);
                  } else if (swipe > 100 || offset.x > 80) {
                    paginate(-1);
                  }
                }}
                className="w-full h-full bg-white text-[#1A1816] rounded-3xl p-6 sm:p-7 shadow-2xl flex flex-col justify-between border border-white/40 cursor-grab active:cursor-grabbing select-none"
              >
                {/* Top: Stars & Rating */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 text-[#C5A880]">
                        {[...Array(currentReview.rating)].map((_, i) => (
                          <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 fill-[#C5A880]" />
                        ))}
                      </div>
                      <span className="text-base sm:text-lg font-extrabold text-[#1A1816] font-sans">
                        {currentReview.ratingText || "5/5"}
                      </span>
                    </div>

                    <span className="text-[11px] text-[#2E7D32] bg-[#E8F5E9] px-2.5 py-0.5 rounded-full font-semibold flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-[#2E7D32]" />
                      <span>مشترٍ موثق</span>
                    </span>
                  </div>

                  {/* Review Text */}
                  <p className="text-sm sm:text-base font-bold text-[#1A1816] leading-relaxed mb-4 font-cairo line-clamp-4">
                    "{currentReview.comment}"
                  </p>

                  {/* Customer Signature */}
                  <div className="flex items-center justify-between text-xs text-[#718096] mb-3 pb-3 border-b border-[#EDF2F7]">
                    <span className="font-bold text-[#2D3748]">
                      {currentReview.customerName}
                    </span>
                    <span>{currentReview.city} • {currentReview.date}</span>
                  </div>
                </div>

                {/* Bottom: Attached Product Box (Direct link to product details page) */}
                <Link
                  href={`/product/${currentReview.perfumeId || "royal-oud"}`}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="p-3 sm:p-3.5 rounded-2xl bg-[#FAF8F5] hover:bg-[#F3ECE2] border border-[#EAE4DC] hover:border-[#C5A880] flex items-center justify-between gap-3 group/item transition-all cursor-pointer"
                >
                  <div className="relative w-14 sm:w-16 h-14 sm:h-16 rounded-xl overflow-hidden bg-white shrink-0 shadow-sm border border-[#EAE4DC]">
                    <Image
                      src={currentReview.perfumeImage}
                      alt={currentReview.perfumeEnName}
                      fill
                      className="object-cover group-hover/item:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="flex-1 min-w-0 text-left">
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#1A1816] uppercase truncate font-sans group-hover/item:text-[#8C6D46] transition-colors">
                      {currentReview.perfumeEnName}
                    </h4>
                    <p className="text-xs font-bold text-[#8C6D46] mt-0.5 font-sans">
                      {currentReview.perfumePrice}
                    </p>
                    <span className="text-xs font-bold text-[#1A1816] underline group-hover/item:text-[#8C6D46] transition-colors mt-0.5 inline-flex items-center gap-1">
                      <span>عرض التفاصيل</span>
                      <ArrowLeft className="w-3 h-3 group-hover/item:-translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Controls & Pagination underneath */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-4 border-t border-white/10">
          
          {/* Progress Indicators */}
          <div className="flex items-center gap-1.5">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setPage([idx, idx > reviewIndex ? 1 : -1])}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === reviewIndex
                    ? "w-8 bg-[#C5A880]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
                title={`رأي رقم ${idx + 1}`}
              />
            ))}
          </div>

          {/* Nav Buttons with Windmill Animation trigger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold transition-all flex items-center gap-1.5"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>أضف تجربتك</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => paginate(1)}
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#161311] border border-white/20 flex items-center justify-center transition-all shadow-md active:scale-90"
                aria-label="التالي"
                title="التالي (Windmill)"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => paginate(-1)}
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#161311] border border-white/20 flex items-center justify-center transition-all shadow-md active:scale-90"
                aria-label="السابق"
                title="السابق (Windmill)"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Add Review Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              onClick={() => setShowAddModal(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            <div className="relative w-full max-w-lg bg-white text-[#1A1816] rounded-3xl p-6 sm:p-8 z-10 text-right shadow-2xl">
              <h3 className="text-xl font-bold font-cairo text-[#1A1816] mb-1">
                شاركنا تجربتك الحقيقية مع حمزه للعطور
              </h3>
              <p className="text-xs text-[#718096] mb-5">
                احكي لنا عن ثبات العطر، فوحانه وردود أفعال الناس لما شمت ريحتك!
              </p>

              {submittedSuccess ? (
                <div className="py-8 text-center text-[#2E7D32] space-y-2">
                  <CheckCircle className="w-12 h-12 mx-auto" />
                  <p className="font-bold text-lg">عاش يا بطل! تم نشر رأيك بنجاح 🔥</p>
                  <p className="text-xs text-[#718096]">شكراً لثقتك في عائلة حمزه للعطور</p>
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] mb-1">الاسم الكريم</label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="مثال: أحمد عبد الله"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#CBD5E0] text-sm text-[#1A1816] focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] mb-1">المدينة / المحافظة</label>
                    <input
                      type="text"
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      placeholder="مثال: القاهرة / الإسكندرية"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#CBD5E0] text-sm text-[#1A1816] focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] mb-1">انطباعك الصادق عن العطر والفوحان</label>
                    <textarea
                      required
                      rows={3}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="مثال: البرفيوم طلع فاجر بمعني الكلمة رشيت رشتين الدنيا اتقلبت..."
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#CBD5E0] text-sm text-[#1A1816] focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-3 rounded-xl bg-[#1A1816] hover:bg-black text-white font-bold text-sm transition-all"
                    >
                      نشر التقييم فوراً
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="px-5 py-3 rounded-xl bg-[#FAF8F5] text-[#4A5568] text-sm hover:text-black"
                    >
                      إلغاء
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
