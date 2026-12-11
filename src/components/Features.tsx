"use client";

import { motion } from "framer-motion";
import { Sparkles, Clock, PackageCheck, Truck, Shield, HeartHandshake } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Sparkles,
      title: "زيوت عطرية نقية نخب أول",
      description: "نستورد مستخلصاتنا العطرية من أقدم البيوت الفرنسية والسويسرية دون أي تخفيف رديء.",
    },
    {
      icon: Clock,
      title: "ثبات وفوحان فائق",
      description: "تركيزات عالية (إكستري دو بارفان) تضمن بقاء رائحة عطرك على ملابسك لأيام متتالية.",
    },
    {
      icon: PackageCheck,
      title: "تغليف هدايا ملكي وفاخر",
      description: "تصلك عبواتنا في صناديق مخملية أنيقة مع بطاقة إهداء مخصصة تليق بك وبأحبائك.",
    },
    {
      icon: Truck,
      title: "شحن سريع لجميع المحافظات",
      description: "توصيل آمن وبأقصى سرعة حتى باب بيتك مع إمكانية المعاينة قبل الاستلام.",
    },
    {
      icon: Shield,
      title: "ضمان الاستبدال الذهبي",
      description: "إذا لم ينل العطر إعجابك ورضاك التام، يمكنك استبداله أو استرجاعه بكل سهولة.",
    },
    {
      icon: HeartHandshake,
      title: "خدمة عملاء واستشارات خاصة",
      description: "فريق متخصص لمساعدتك في اختيار العطر المناسب لذوقك ومناسباتك الخاصة.",
    },
  ];

  return (
    <section id="features" className="py-20 px-4 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold"
          >
            لماذا يختار عملاؤنا حمزه للعطور؟
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold font-cairo gold-text-gradient mt-2"
          >
            معايير الفخامة التي نلتزم بها
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#AFA790] text-sm md:text-base mt-3"
          >
            كل قطرة عطر تحمل شغفنا بالكمال والجودة العالية التي تستحقها
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-6 rounded-2xl bg-gradient-to-b from-[#15130D] to-[#0D0D0D] border border-[#D4AF37]/15 hover:border-[#D4AF37]/45 transition-all duration-300 shadow-lg hover:shadow-[0_10px_30px_rgba(212,175,55,0.12)] hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1F190D] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-4 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#EAE2CA] mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9F9680] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
