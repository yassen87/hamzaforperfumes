import type { Metadata } from "next";
import "./globals.css";
import ConsoleCredit from "@/components/ConsoleCredit";

export const metadata: Metadata = {
  title: "حمزه للعطور | Hamza for Perfumes - Luxury Fragrances",
  description: "اكتشف أرقى العطور الشرقية والفرنسية الفاخرة من حمزه للعطور. ثبات استثنائي، فوحان لا يُنسى وزيوت عطرية أصلية.",
  authors: [{ name: "Transystems", url: "tel:01271928066" }],
  creator: "Transystems (01271928066)",
  publisher: "Transystems",
  other: {
    developer: "Transystems - 01271928066",
  },
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        {/* Developer Credit comment visible in Inspect -> Elements */}
        {/*
          =======================================================
          Website Designed & Developed by TRANSYSTEMS
          Contact / WhatsApp: 01271928066
          All Rights Reserved © 2026
          =======================================================
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var s1 = "background: #181512; color: #D4AF37; font-size: 18px; font-weight: bold; padding: 8px 16px; border-radius: 6px; border: 2px solid #D4AF37;";
                var s2 = "background: #D4AF37; color: #181512; font-size: 13px; font-weight: bold; padding: 8px 12px; border-radius: 6px;";
                var s3 = "color: #1a1816; font-size: 13px; font-weight: 700; line-height: 1.8;";
                console.log(
                  "%c🚀 TRANSYSTEMS%c DEVELOPER %c\\n\\n" +
                  "✨ تم تصميم وبرمجة وتطوير هذا الموقع بالكامل عن طريق شركة: TRANSYSTEMS\\n" +
                  "📞 رقم التواصل والواتساب: 01271928066 (201271928066+)\\n" +
                  "💬 رابط محادثة واتساب مباشر: https://wa.me/201271928066\\n" +
                  "💼 حلول برمجية وتطوير متاجر وتطبيقات متقدمة\\n",
                  s1, s2, s3
                );
              })();
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F5] text-[#1A1816] antialiased">
        <ConsoleCredit />
        {children}
      </body>
    </html>
  );
}
