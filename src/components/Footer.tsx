"use client";

import Image from "next/image";
import { Instagram, Facebook, MessageCircle, ArrowUp, Send, Code2 } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#141210] text-[#D4CDC5] pt-16 pb-10 px-4 sm:px-6 lg:px-8 text-right border-t border-[#26221E]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand Info & Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full p-1 bg-white/10 flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="حمزه للعطور Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg font-cairo text-white">
                  حمزه للعطور
                </h3>
                <span className="text-[10px] text-[#C5A880] tracking-[0.2em] block uppercase font-mono">
                  HAMZA PERFUMES
                </span>
              </div>
            </div>

            <p className="text-xs text-[#9E958A] leading-relaxed">
              دار عطور فاخرة تقدم أرقى الروائح الشرقية والغربية بتركيزات نقية تدوم وتلفت الأنظار. تجربة تسوق راقية تليق بذوقكم الرفيع.
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#C5A880] hover:text-black flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#C5A880] hover:text-black flex items-center justify-center transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/201141058632"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#25D366] hover:text-white flex items-center justify-center transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm font-cairo">روابط سريعة</h4>
            <ul className="space-y-2 text-xs text-[#9E958A]">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  الرئيسية (Home)
                </a>
              </li>
              <li>
                <a href="/shop" className="hover:text-white transition-colors">
                  المتجر والعطور (Shop)
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  عن حمزه للعطور (About us)
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  آراء وتقييمات العملاء
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  تواصل معنا
                </a>
              </li>
              <li>
                <a href="/admin" className="text-[#C5A880] hover:underline font-semibold flex items-center gap-1 mt-1">
                  <span>لوحة تحكم الإدارة (Admin) 🔐</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Perfume Categories */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm font-cairo">أقسام العطور</h4>
            <ul className="space-y-2 text-xs text-[#9E958A]">
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  العطور الشرقية والعود الكمبودي
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  العطور الرجالية الفخمة
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  العطور النسائية الساحرة
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  مسك الحرير الصافي
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  إصدارات النيش المحدودة
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Back to Top */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm font-cairo">عروض وخصومات حصرية</h4>
            <p className="text-xs text-[#9E958A] leading-relaxed">
              اشترك ليصلك إشعار بأحدث العطور وكوبونات الخصم الموسمية:
            </p>

            <form onSubmit={(e) => { e.preventDefault(); alert("شكراً لاشتراكك في عروض حمزه للعطور!"); }} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="بريدك الإلكتروني..."
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#C5A880]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-[#C5A880] text-black font-bold text-xs hover:bg-white transition-all shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <button
              onClick={scrollToTop}
              className="mt-4 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold flex items-center gap-2 transition-all"
            >
              <ArrowUp className="w-4 h-4 text-[#C5A880]" />
              <span>العودة لأعلى الصفحة</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar with Developer Credit */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C847A]">
          <p>© {new Date().getFullYear()} حمزه للعطور (Hamza for Perfumes). جميع الحقوق محفوظة.</p>
          
          <div className="flex items-center gap-1.5 text-[#C5A880]">
            <Code2 className="w-4 h-4" />
            <span>تم تطوير وبرمجة الموقع بواسطة شركة <strong>Transystems</strong></span>
            <span>•</span>
            <a href="tel:01271928066" className="font-mono dir-ltr hover:underline text-white">
              01271928066
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
