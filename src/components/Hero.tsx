"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, CheckCircle2, ShieldCheck, Clock, Award, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-20 sm:pt-24 bg-[#14110F] text-white overflow-hidden">
      
      {/* Background Studio Lighting & Atmosphere */}
      <div className="absolute top-0 right-1/4 w-[450px] sm:w-[700px] h-[450px] sm:h-[700px] bg-[#C5A880]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 sm:w-[500px] h-80 sm:h-[500px] bg-[#8C6D46]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:36px_36px] opacity-[0.04] pointer-events-none" />

      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
          
          {/* Text Content (7 cols on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-4 sm:space-y-6 text-center lg:text-right"
          >
            {/* Tag badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-[#EAD8C3]">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
              <span className="font-medium">أرقى العطور الشرقية والفرنسية الملكية</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-cairo leading-[1.2] text-white tracking-tight">
                Just Smell, You Will <br className="hidden sm:inline" />
                <span className="text-[#F3E2CE] drop-shadow-md">Fall In Love With It</span>
              </h1>

              <p className="text-lg sm:text-2xl font-light text-[#D8C7B5] font-cairo">
                حمزه للعطور.. فخامة تأسر حواسك من الرشة الأولى
              </p>
            </div>

            {/* Subtitle */}
            <p className="text-xs sm:text-base text-[#D0C2B2] max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Discover scents that linger long after the moment. تركيبات عطرية فريدة من أنقى الزيوت الفرنسية والشرقية، صُنعت لتمنحك حضوراً ساحراً وثباتاً يفوق التوقعات.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#products"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white hover:bg-[#F4EFEA] text-[#1A1816] font-bold text-sm sm:text-base shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 group"
              >
                <span>استكشف العطور • Shop Now</span>
                <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
              </a>

              <a
                href="#reviews"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/20 text-white font-medium text-sm sm:text-base transition-all flex items-center justify-center"
              >
                <span>آراء وتجارب العملاء</span>
              </a>
            </div>
          </motion.div>

          {/* Perfume Bottle Showcase (5 cols on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            <div className="relative w-64 sm:w-80 md:w-96 aspect-[3/4] flex items-center justify-center">
              
              {/* Golden Ambient Halo */}
              <div className="absolute inset-0 bg-[#C5A880]/20 rounded-full blur-2xl transform scale-90 pointer-events-none" />

              {/* Showcase Bottle Card */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/15 group bg-gradient-to-b from-[#2B231D] via-[#1E1915] to-[#120F0D]">
                <Image
                  src="/images/hero-bottle.png"
                  alt="حمزه للعطور - Hamza Signature Perfume"
                  fill
                  priority
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-700 ease-out drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)]"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/90 via-transparent to-transparent pointer-events-none" />

                {/* Bottle Signature Floating Tag */}
                <div className="absolute bottom-4 right-4 left-4 p-3.5 rounded-2xl bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/95 p-1 flex items-center justify-center shrink-0">
                      <Image
                        src="/logo.png"
                        alt="حمزه للعطور"
                        width={36}
                        height={36}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-white block font-cairo">
                        حمزه للعطور | نيش إكستري
                      </span>
                      <span className="text-[10px] text-[#D8C7B5] block font-mono">
                        Hamza Signature Edition
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#EAD8C3] bg-white/10 px-2.5 py-1 rounded-md">
                    100 ml
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Floating Trust Bar (Full-bleed at bottom of hero) */}
      <div className="border-t border-white/10 bg-[#0E0C0B]/90 backdrop-blur-md py-4 sm:py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-right">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#C5A880] shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">زيوت فرنسية أصلية</h4>
              <p className="text-[10px] sm:text-xs text-[#9E958A]">نقية 100% بدون كحول حاد</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#C5A880] shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">ثبات وفوحان +24h</h4>
              <p className="text-[10px] sm:text-xs text-[#9E958A]">يدوم على ملابسك لأيام</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#C5A880] shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">معاينة قبل الاستلام</h4>
              <p className="text-[10px] sm:text-xs text-[#9E958A]">ضمان الرضا والاستبدال</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#C5A880] shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">شحن سريع محافظات</h4>
              <p className="text-[10px] sm:text-xs text-[#9E958A]">توصيل آمن لباب بيتك</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
