"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock, Mail, Instagram, Facebook } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-white border border-[#EAE4DC] p-8 sm:p-12 lg:p-16 shadow-lg">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Right: Info & Heading */}
            <div className="space-y-5 text-right">
              <span className="text-xs font-bold tracking-[0.2em] text-[#8C6D46] uppercase">
                CONTACT & STORE LOCATION
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-cairo text-[#1A1816]">
                تفضل بزيارة حمزه للعطور أو اطلب مباشرة عبر واتساب
              </h2>
              <p className="text-sm sm:text-base text-[#6E685F] leading-relaxed font-light">
                فريقنا المتخصص في خدمة العملاء ومستشاري العطور يسعدهم دائماً الرد على جميع استفساراتكم ومساعدتكم في اختيار العطر الأنسب لكم أو كهدية مميزة لمن تحبون.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/201141058632?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D8%AD%D9%85%D8%B2%D9%87%20%D9%84%D9%84%D8%B9%D8%B7%D9%88%D8%B1%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-xl bg-[#1A1816] hover:bg-black text-white font-bold text-sm flex items-center gap-2 shadow-md hover:scale-105 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>محادثة واتساب فورية</span>
                </a>

                <a
                  href="tel:+201141058632"
                  className="px-7 py-3.5 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-[#1A1816] hover:bg-[#F4EFEA] font-semibold text-sm flex items-center gap-2 transition-all"
                >
                  <Phone className="w-4 h-4 text-[#8C6D46]" />
                  <span>اتصال: 01141058632</span>
                </a>
              </div>
            </div>

            {/* Left: Store Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-right">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE4DC] space-y-2">
                <MapPin className="w-5 h-5 text-[#8C6D46]" />
                <h4 className="font-bold text-[#1A1816] text-sm">مقر المعرض والطلبات</h4>
                <p className="text-xs text-[#7A7368] leading-relaxed">
                  جمهورية مصر العربية، القاهرة / الجيزة، مع شحن يومي لكافة المحافظات.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE4DC] space-y-2">
                <Clock className="w-5 h-5 text-[#8C6D46]" />
                <h4 className="font-bold text-[#1A1816] text-sm">مواعيد العمل</h4>
                <p className="text-xs text-[#7A7368] leading-relaxed">
                  يومياً من 10:00 صباحاً حتى 11:30 مساءً (الطلبات الأونلاين متاحة 24/7).
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE4DC] space-y-2">
                <Phone className="w-5 h-5 text-[#8C6D46]" />
                <h4 className="font-bold text-[#1A1816] text-sm">الخط الساخن</h4>
                <p className="text-xs text-[#7A7368] font-mono dir-ltr">
                  +20 100 000 0000
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#EAE4DC] space-y-2">
                <Mail className="w-5 h-5 text-[#8C6D46]" />
                <h4 className="font-bold text-[#1A1816] text-sm">البريد الإلكتروني</h4>
                <p className="text-xs text-[#7A7368]">
                  support@hamzaperfumes.com
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
