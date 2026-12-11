"use client";

import { useEffect } from "react";

export default function ConsoleCredit() {
  useEffect(() => {
    const printCredit = () => {
      const brandStyle =
        "background: #181512; color: #D4AF37; font-size: 18px; font-weight: 800; padding: 10px 20px; border-radius: 8px; border: 2px solid #D4AF37; font-family: Cairo, Arial, sans-serif;";
      const tagStyle =
        "background: #D4AF37; color: #181512; font-size: 13px; font-weight: 800; padding: 10px 14px; border-radius: 8px; font-family: sans-serif;";
      const textStyle =
        "color: #1A1816; font-size: 14px; font-weight: 700; line-height: 2; font-family: Cairo, Tahoma, sans-serif;";

      console.log(
        "%c🚀 TRANSYSTEMS%c DEVELOPER %c\n\n" +
          "✨ تم تصميم وبرمجة وتطوير هذا الموقع بالكامل عن طريق شركة: TRANSYSTEMS\n" +
          "📞 رقم التواصل والواتساب: 01271928066 (201271928066+)\n" +
          "💬 واتساب مباشر: https://wa.me/201271928066\n" +
          "🌐 حلول برمجية وتطوير متاجر وتطبيقات متقدمة\n",
        brandStyle,
        tagStyle,
        textStyle
      );
    };

    printCredit();

    // Also expose on window for easy access
    if (typeof window !== "undefined") {
      (window as unknown as { transystems: () => void }).transystems = printCredit;
    }
  }, []);

  return null;
}
