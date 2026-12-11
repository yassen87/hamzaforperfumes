"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Award, Shield, HeartHandshake } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Visual Side (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl border border-[#EAE4DC] bg-gradient-to-b from-[#251E19] to-[#120F0D]">
              <Image
                src="/images/signature-blend.png"
                alt="قصة حمزه للعطور"
                fill
                className="object-contain p-6 drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Brand Floating Badge */}
              <div className="absolute bottom-6 right-6 left-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-white/40 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full p-1 bg-[#FAF8F5] border border-[#C5A880]/40 flex items-center justify-center shrink-0">
                  <Image
                    src="/logo.png"
                    alt="حمزه للعطور"
                    width={40}
                    height={40}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A1816]">حمزه للعطور</h4>
                  <p className="text-[11px] text-[#8C6D46] font-medium">
                    خبرة سنوات في ابتكار أرقى التراكيب العطرية
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Story Side (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6 text-right"
          >
            <span className="text-xs font-bold tracking-[0.2em] text-[#8C6D46] uppercase">
              OUR HERITAGE & PASSION
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-cairo text-[#1A1816] leading-tight">
              نصنع العطر ليكون بصمتك الشخصية التي لا تُنسى
            </h2>

            <p className="text-sm sm:text-base text-[#6E685F] leading-relaxed font-light">
              في <strong>حمزه للعطور (Hamza Perfumes)</strong>، نؤمن بأن العطر ليس مجرد لمسة جمالية، بل هو هوية وإحساس يخلد في الذاكرة. نحرص على اختيار أنقى الزيوت العطرية من بيوت العطور الفرنسية والشرقية العريقة، وتعتيقها بعناية لنضمن لك ثباتاً وفوحاناً يتجاوز 24 ساعة.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-[#EAE4DC] space-y-1.5 shadow-sm">
                <div className="flex items-center gap-2 text-[#8C6D46]">
                  <Sparkles className="w-4 h-4" />
                  <h4 className="text-sm font-bold text-[#1A1816]">نقاء الزيوت العطرية</h4>
                </div>
                <p className="text-xs text-[#7A7368] leading-relaxed">
                  نستخدم تركيزات إكستري دو بارفان النقية دون كحول حاد أو روائح مزعجة.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#EAE4DC] space-y-1.5 shadow-sm">
                <div className="flex items-center gap-2 text-[#8C6D46]">
                  <Award className="w-4 h-4" />
                  <h4 className="text-sm font-bold text-[#1A1816]">تغليف هدايا ملكي</h4>
                </div>
                <p className="text-xs text-[#7A7368] leading-relaxed">
                  تصلك منتجاتنا في بوكسات هدايا فاخرة تليق بأرقى المناسبات والإهداءات.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#products"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#1A1816] hover:bg-black text-white font-bold text-sm transition-all shadow-md"
              >
                <span>استكشف عطورنا الآن</span>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
