"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag, CheckCircle, ArrowRight, Truck } from "lucide-react";
import { Perfume } from "@/types";
import confetti from "canvas-confetti";

export interface CartItem {
  perfume: Perfume;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<"cart" | "checkout" | "success">("cart");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [city, setCity] = useState("القاهرة");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<any>(null);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.perfume.price * item.quantity,
    0
  );

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !address) {
      alert("الرجاء استكمال الاسم ورقم الهاتف والعنوان");
      return;
    }

    setIsSubmitting(true);
    try {
      const orderItems = items.map((i) => ({
        perfumeId: i.perfume.id,
        perfumeName: i.perfume.arabicName,
        price: i.perfume.price,
        quantity: i.quantity,
        volume: i.perfume.volume,
      }));

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          city,
          address,
          notes,
          items: orderItems,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setConfirmedOrder(data.order);
        setStep("success");
        onClearCart();

        try {
          confetti({
            particleCount: 50,
            spread: 80,
            origin: { y: 0.6 },
            colors: ["#C5A880", "#1A1816", "#25D366"],
          });
        } catch {}
      } else {
        alert(data.error || "حدث خطأ أثناء حفظ الطلب");
      }
    } catch {
      alert("فشل في الاتصال بالخادم، يرجى المحاولة لاحقاً");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = confirmedOrder
    ? encodeURIComponent(
        `مرحباً حمزه للعطور، قمت بتسجيل طلب جديد برقم #${confirmedOrder.orderNumber || ""}:\n` +
          `الاسم: ${customerName}\nالهاتف: ${customerPhone}\nالعنوان: ${address} - ${city}\nالإجمالي: ${confirmedOrder.totalPrice} ج.م`
      )
    : encodeURIComponent(
        `مرحباً حمزه للعطور، أود طلب:\n` +
          items.map((i) => `${i.perfume.arabicName} × ${i.quantity}`).join("\n") +
          `\nالإجمالي: ${totalPrice} ج.م`
      );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="relative w-full max-w-md bg-white border-l border-[#EAE4DC] h-full flex flex-col justify-between z-10 shadow-2xl p-5 sm:p-6 text-right overflow-y-auto"
          >
            {/* Header */}
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#EAE4DC]">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#1A1816]" />
                  <h3 className="text-lg font-bold font-cairo text-[#1A1816]">
                    {step === "cart" && `سلة المشتريات (${items.reduce((s, i) => s + i.quantity, 0)})`}
                    {step === "checkout" && "بيانات التوصيل والشحن"}
                    {step === "success" && "تم تأكيد طلبك بنجاح"}
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-[#FAF8F5] text-[#555]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* STEP 1: CART ITEMS */}
              {step === "cart" && (
                <div className="mt-4 space-y-4 max-h-[55vh] overflow-y-auto pr-1">
                  {items.length === 0 ? (
                    <div className="text-center py-16 space-y-3">
                      <ShoppingBag className="w-12 h-12 mx-auto text-[#CCC]" />
                      <p className="text-sm text-[#888]">سلة المشتريات فارغة حالياً</p>
                      <button
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-full bg-[#1A1816] text-white text-xs font-bold"
                      >
                        تصفح العطور الآن
                      </button>
                    </div>
                  ) : (
                    items.map((item) => (
                      <div
                        key={item.perfume.id}
                        className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF8F5] border border-[#EAE4DC]"
                      >
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#EAE4DC]">
                          <Image
                            src={item.perfume.image}
                            alt={item.perfume.arabicName}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-[#1A1816] truncate">
                            {item.perfume.arabicName}
                          </h4>
                          <span className="text-xs text-[#8C6D46] font-semibold">
                            {item.perfume.price} ج.م
                          </span>

                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => onUpdateQuantity(item.perfume.id, -1)}
                              className="p-1 rounded bg-white border border-[#E0D9CF] text-[#444] hover:bg-[#1A1816] hover:text-white transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold px-2">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.perfume.id, 1)}
                              className="p-1 rounded bg-white border border-[#E0D9CF] text-[#444] hover:bg-[#1A1816] hover:text-white transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.perfume.id)}
                          className="p-2 text-[#999] hover:text-red-500 transition-colors"
                          title="حذف"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* STEP 2: CHECKOUT FORM */}
              {step === "checkout" && (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="mt-4 space-y-3.5">
                  <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EAE4DC] flex justify-between items-center text-xs">
                    <span className="text-[#6E685F]">إجمالي المنتجات ({items.length}):</span>
                    <strong className="text-sm text-[#1A1816]">{totalPrice} ج.م</strong>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1A1816] mb-1">الاسم بالكامل *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="مثال: محمد أحمد"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none focus:border-[#1A1816]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1A1816] mb-1">رقم الهاتف / الواتساب *</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="010XXXXXXXX"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none focus:border-[#1A1816] font-mono dir-ltr"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-[#1A1816] mb-1">المحافظة / المدينة</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="القاهرة"
                        className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none focus:border-[#1A1816]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#1A1816] mb-1">طريقة الدفع</label>
                      <div className="px-3 py-2.5 rounded-xl bg-[#F4EFEA] border border-[#E0D9CF] text-xs font-semibold text-[#1A1816]">
                        الدفع عند الاستلام 💵
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1A1816] mb-1">العنوان بالتفصيل (الشارع، العمارة، الشقة) *</label>
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="اكتب العنوان بالتفصيل لتسهيل وصول المندوب..."
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none focus:border-[#1A1816]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#8C847A] mb-1">ملاحظات إضافية للتوصيل (اختياري)</label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="مثال: يرجى الاتصال قبل الوصول"
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none"
                    />
                  </div>
                </form>
              )}

              {/* STEP 3: SUCCESS CONFIRMATION */}
              {step === "success" && confirmedOrder && (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#2E7D32] flex items-center justify-center mx-auto border border-emerald-200">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs text-[#8C6D46] font-bold block mb-1">تم تسجيل الطلب في النظام</span>
                    <h4 className="text-xl font-extrabold text-[#1A1816] font-mono">
                      رقم الطلب: #{confirmedOrder.orderNumber}
                    </h4>
                    <p className="text-xs text-[#6E685F] mt-2 leading-relaxed">
                      شكراً لك أستاذ {customerName}! تم حفظ طلبك في قاعدة بيانات حمزه للعطور، وسيتصل بك المندوب لتأكيد ميعاد التوصيل.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE4DC] text-xs text-right space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-[#8C847A]">قيمة الطلب:</span>
                      <strong className="text-sm text-[#1A1816]">{confirmedOrder.totalPrice} ج.م</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8C847A]">الشحن:</span>
                      <span className="text-[#2E7D32] font-semibold">مجاني لكافة المحافظات</span>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/201000000000?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] text-white font-bold text-xs hover:opacity-95 transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>متابعة تفاصيل الطلب عبر واتساب</span>
                  </a>

                  <button
                    onClick={() => {
                      setStep("cart");
                      onClose();
                    }}
                    className="text-xs text-[#8C6D46] hover:underline block mx-auto pt-2"
                  >
                    متابعة التسوق في المتجر
                  </button>
                </div>
              )}
            </div>

            {/* Footer Summary & Action Controls */}
            {items.length > 0 && step !== "success" && (
              <div className="pt-4 border-t border-[#EAE4DC] space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6E685F]">المجموع الإجمالي:</span>
                  <span className="text-2xl font-extrabold text-[#1A1816]">{totalPrice} ج.م</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#2E7D32] bg-[#E8F5E9] p-2.5 rounded-xl font-medium">
                  <span>الشحن والتوصيل:</span>
                  <span>مجاني لجميع المحافظات 🚚</span>
                </div>

                {step === "cart" ? (
                  <button
                    onClick={() => setStep("checkout")}
                    className="w-full py-3.5 px-4 rounded-xl bg-[#1A1816] hover:bg-black text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <span>متابعة الشحن وتأكيد الطلب</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      form="checkout-form"
                      disabled={isSubmitting}
                      className="flex-1 py-3.5 px-4 rounded-xl bg-[#1A1816] hover:bg-black text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? "جاري الحفظ..." : "تأكيد الطلب الآن ✓"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep("cart")}
                      className="px-4 py-3.5 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs font-bold text-[#555] hover:text-black"
                    >
                      رجوع
                    </button>
                  </div>
                )}

                {step === "cart" && (
                  <button
                    onClick={onClearCart}
                    className="w-full text-center text-xs text-[#8A847A] hover:text-red-500 transition-colors"
                  >
                    إفراغ السلة
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
