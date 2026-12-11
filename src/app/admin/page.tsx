"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Package,
  ShoppingBag,
  DollarSign,
  Star,
  Users,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  MessageCircle,
  Phone,
  RefreshCw,
  LogOut,
  Lock,
  Search,
} from "lucide-react";
import ConsoleCredit from "@/components/ConsoleCredit";

interface Order {
  id: string;
  orderNumber: number;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  city: string;
  address: string;
  notes?: string;
  totalPrice: number;
  status: "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  paymentMethod: string;
  createdAt: string;
  items: {
    id: string;
    perfumeName: string;
    price: number;
    quantity: number;
    volume?: string;
  }[];
}

interface PerfumeItem {
  id: string;
  name: string;
  arabicName: string;
  category: string;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  volume: string;
  stock: number;
  image: string;
}

interface ReviewItem {
  id: string;
  customerName: string;
  city?: string;
  rating: number;
  comment: string;
  perfumePurchased: string;
  isApproved: boolean;
  createdAt: string;
}

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "products" | "reviews">("overview");

  // Dashboard Data
  const [stats, setStats] = useState<any>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [perfumes, setPerfumes] = useState<PerfumeItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  // New Perfume Modal / Form
  const [showAddPerfume, setShowAddPerfume] = useState(false);
  const [newPerfume, setNewPerfume] = useState({
    name: "",
    arabicName: "",
    tagline: "",
    category: "oriental",
    categoryLabel: "عطور شرقية",
    price: "",
    originalPrice: "",
    volume: "100 مل مركز",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
    description: "",
    topNotes: "",
    heartNotes: "",
    baseNotes: "",
    stock: "50",
  });

  // Check current session
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      if (data.authenticated && data.user?.role === "ADMIN") {
        setIsAuthenticated(true);
        fetchDashboardData();
      } else {
        setIsAuthenticated(false);
        setLoading(false);
      }
    } catch {
      setIsAuthenticated(false);
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: adminEmail, password: adminPassword }),
      });
      const data = await res.json();
      if (res.ok && data.user?.role === "ADMIN") {
        setIsAuthenticated(true);
        fetchDashboardData();
      } else {
        setLoginError(data.error || "بيانات الدخول غير صحيحة أو ليس لديك صلاحية مدير");
      }
    } catch {
      setLoginError("حدث خطأ في الاتصال بالخادم");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setIsAuthenticated(false);
  };

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, ordersRes, perfumesRes, reviewsRes] = await Promise.all([
        fetch("/api/stats"),
        fetch("/api/orders"),
        fetch("/api/perfumes"),
        fetch("/api/reviews?all=true"),
      ]);

      if (statsRes.ok) {
        const d = await statsRes.json();
        setStats(d.stats);
      }
      if (ordersRes.ok) {
        const d = await ordersRes.json();
        setOrders(d.orders || []);
      }
      if (perfumesRes.ok) {
        const d = await perfumesRes.json();
        setPerfumes(d.perfumes || []);
      }
      if (reviewsRes.ok) {
        const d = await reviewsRes.json();
        setReviews(d.reviews || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: status as any } : o))
        );
        fetchDashboardData();
      }
    } catch (e) {
      alert("فشل تحديث حالة الطلب");
    }
  };

  const handleCreatePerfume = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/perfumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPerfume),
      });
      if (res.ok) {
        setShowAddPerfume(false);
        fetchDashboardData();
        alert("تمت إضافة العطر بنجاح إلى قاعدة البيانات!");
      } else {
        const d = await res.json();
        alert(d.error || "فشل في حفظ العطر");
      }
    } catch {
      alert("خطأ في الاتصال");
    }
  };

  const handleDeletePerfume = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا العطر؟")) return;
    try {
      const res = await fetch(`/api/perfumes/${id}`, { method: "DELETE" });
      if (res.ok) {
        setPerfumes((prev) => prev.filter((p) => p.id !== id));
      }
    } catch {
      alert("فشل حذف العطر");
    }
  };

  const handleToggleReviewApproval = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch("/api/reviews", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isApproved: !currentStatus }),
      });
      if (res.ok) {
        setReviews((prev) =>
          prev.map((r) => (r.id === id ? { ...r, isApproved: !currentStatus } : r))
        );
      }
    } catch {
      alert("فشل تحديث التقييم");
    }
  };

  // Status badge styling helper
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING":
        return <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">قيد الانتظار ⏳</span>;
      case "CONFIRMED":
        return <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">تم التأكيد ✓</span>;
      case "SHIPPED":
        return <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold">جاري الشحن 🚚</span>;
      case "DELIVERED":
        return <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">تم التوصيل 🎉</span>;
      case "CANCELLED":
        return <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold">ملغي ✕</span>;
      default:
        return <span>{status}</span>;
    }
  };

  // Loading state
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#1A1816] border-t-transparent animate-spin" />
      </div>
    );
  }

  // Not Authenticated -> Show Admin Login Form
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#141210] flex items-center justify-center p-4">
        <ConsoleCredit />
        <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-2xl text-right space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-[#FAF8F5] p-2 mx-auto border border-[#C5A880]/30 flex items-center justify-center shadow-md">
              <Image src="/logo.png" alt="حمزه للعطور" width={48} height={48} className="object-contain" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#1A1816] font-cairo">
              لوحة تحكم حمزه للعطور
            </h1>
            <p className="text-xs text-[#8C847A]">
              سجل دخولك بحساب الإدارة للتحكم في الطلبات والمنتجات
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold border border-red-200">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#1A1816] mb-1">البريد الإلكتروني للإدارة</label>
              <input
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="admin@hamzaperfumes.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-sm text-[#1A1816] focus:outline-none focus:border-[#1A1816] font-mono dir-ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1816] mb-1">كلمة المرور</label>
              <input
                type="password"
                required
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-sm text-[#1A1816] focus:outline-none focus:border-[#1A1816]"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#F4EFEA] text-[11px] text-[#6E685F] space-y-1">
              <span className="font-bold text-[#1A1816] block">حساب الإدارة الافتراضي المجهز:</span>
              <div>الإيميل: <code className="font-mono text-[#1A1816]">admin@hamzaperfumes.com</code></div>
              <div>الباسورد: <code className="font-mono text-[#1A1816]">admin123456</code></div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#1A1816] hover:bg-black text-white font-bold text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>دخول لوحة التحكم</span>
            </button>
          </form>

          <div className="text-center pt-2">
            <Link href="/" className="text-xs text-[#8C6D46] hover:underline font-semibold">
              ← العودة لمتجر حمزه للعطور
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1A1816]">
      <ConsoleCredit />

      {/* Top Admin Navbar */}
      <header className="bg-white border-b border-[#EAE4DC] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="حمزه للعطور" width={38} height={38} className="object-contain" />
            <div>
              <h2 className="text-base font-extrabold text-[#1A1816] font-cairo leading-none">
                لوحة إدارة حمزه للعطور
              </h2>
              <span className="text-[10px] text-[#8C6D46] font-mono tracking-wider">
                HAMZA ADMIN CONTROL
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="px-3.5 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs font-bold text-[#1A1816] hover:bg-[#1A1816] hover:text-white transition-all flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>معاينة المتجر</span>
            </Link>

            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 rounded-xl bg-red-50 text-red-600 border border-red-200 text-xs font-bold hover:bg-red-600 hover:text-white transition-all flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>خروج</span>
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto scrollbar-none border-t border-[#F4EFEA] pt-1">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition-all ${
              activeTab === "overview"
                ? "border-[#1A1816] text-[#1A1816]"
                : "border-transparent text-[#8C847A] hover:text-[#1A1816]"
            }`}
          >
            نظرة عامة وإحصائيات
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === "orders"
                ? "border-[#1A1816] text-[#1A1816]"
                : "border-transparent text-[#8C847A] hover:text-[#1A1816]"
            }`}
          >
            <span>إدارة الطلبات</span>
            <span className="px-1.5 py-0.2 rounded-full bg-[#1A1816] text-white text-[10px]">
              {orders.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === "products"
                ? "border-[#1A1816] text-[#1A1816]"
                : "border-transparent text-[#8C847A] hover:text-[#1A1816]"
            }`}
          >
            <span>العطور والمنتجات</span>
            <span className="px-1.5 py-0.2 rounded-full bg-[#8C6D46] text-white text-[10px]">
              {perfumes.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === "reviews"
                ? "border-[#1A1816] text-[#1A1816]"
                : "border-transparent text-[#8C847A] hover:text-[#1A1816]"
            }`}
          >
            <span>مراجعة التقييمات</span>
            <span className="px-1.5 py-0.2 rounded-full bg-emerald-700 text-white text-[10px]">
              {reviews.length}
            </span>
          </button>
        </div>
      </header>

      {/* Main Dashboard Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: OVERVIEW & STATS */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="p-5 rounded-2xl bg-white border border-[#EAE4DC] shadow-sm space-y-2">
                <div className="flex items-center justify-between text-[#8C6D46]">
                  <span className="text-xs font-semibold">إجمالي المبيعات</span>
                  <DollarSign className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#1A1816]">
                  {stats?.totalRevenue ? stats.totalRevenue.toLocaleString() : 0} <span className="text-xs font-normal">ج.م</span>
                </div>
                <span className="text-[11px] text-[#2E7D32] block">من إجمالي الطلبات المؤكدة</span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#EAE4DC] shadow-sm space-y-2">
                <div className="flex items-center justify-between text-[#8C6D46]">
                  <span className="text-xs font-semibold">عدد الطلبات</span>
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#1A1816]">
                  {stats?.totalOrders || orders.length}
                </div>
                <span className="text-[11px] text-[#8C847A] block">
                  {stats?.pendingOrdersCount || 0} طلب قيد الانتظار
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#EAE4DC] shadow-sm space-y-2">
                <div className="flex items-center justify-between text-[#8C6D46]">
                  <span className="text-xs font-semibold">العطور النشطة</span>
                  <Package className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#1A1816]">
                  {perfumes.length}
                </div>
                <span className="text-[11px] text-[#8C847A] block">متوفرة في المتجر</span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#EAE4DC] shadow-sm space-y-2">
                <div className="flex items-center justify-between text-[#8C6D46]">
                  <span className="text-xs font-semibold">تقييمات العملاء</span>
                  <Star className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#1A1816]">
                  {reviews.length}
                </div>
                <span className="text-[11px] text-[#2E7D32] block">متوسط 4.9 من 5</span>
              </div>
            </div>

            {/* Recent Orders Overview */}
            <div className="bg-white rounded-3xl border border-[#EAE4DC] p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold font-cairo text-[#1A1816]">
                  أحدث الطلبات الواردة
                </h3>
                <button
                  onClick={() => setActiveTab("orders")}
                  className="text-xs font-bold text-[#8C6D46] hover:underline"
                >
                  عرض جميع الطلبات ←
                </button>
              </div>

              {orders.length === 0 ? (
                <p className="text-xs text-[#8C847A] py-6 text-center">لا توجد طلبات بعد.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead>
                      <tr className="border-b border-[#EAE4DC] text-[#8C847A]">
                        <th className="pb-3 font-semibold">رقم الطلب</th>
                        <th className="pb-3 font-semibold">العميل</th>
                        <th className="pb-3 font-semibold">الهاتف</th>
                        <th className="pb-3 font-semibold">المدينة</th>
                        <th className="pb-3 font-semibold">الإجمالي</th>
                        <th className="pb-3 font-semibold">الحالة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F4EFEA]">
                      {orders.slice(0, 5).map((ord) => (
                        <tr key={ord.id} className="hover:bg-[#FAF8F5]">
                          <td className="py-3 font-mono font-bold">#{ord.orderNumber}</td>
                          <td className="py-3 font-bold">{ord.customerName}</td>
                          <td className="py-3 font-mono dir-ltr">{ord.customerPhone}</td>
                          <td className="py-3">{ord.city}</td>
                          <td className="py-3 font-bold text-[#1A1816]">{ord.totalPrice} ج.م</td>
                          <td className="py-3">{getStatusBadge(ord.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: ORDERS MANAGEMENT */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold font-cairo text-[#1A1816]">
                  إدارة طلبات المتجر ({orders.length})
                </h3>
                <p className="text-xs text-[#8C847A]">
                  تتبع الشحنات وتأكيد الطلبات والتواصل السريع مع العملاء
                </p>
              </div>
              <button
                onClick={fetchDashboardData}
                className="p-2 rounded-xl bg-white border border-[#EAE4DC] text-[#1A1816] hover:bg-[#FAF8F5]"
                title="تحديث"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center text-[#8C847A]">
                <ShoppingBag className="w-12 h-12 mx-auto text-[#CCC] mb-3" />
                <p>لا توجد طلبات مسجلة في قاعدة البيانات حالياً.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl border border-[#EAE4DC] p-5 shadow-sm space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F4EFEA]">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm font-extrabold text-[#1A1816] px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#EAE4DC]">
                          #{order.orderNumber}
                        </span>
                        <div>
                          <h4 className="font-bold text-sm text-[#1A1816]">{order.customerName}</h4>
                          <span className="text-[11px] text-[#8C847A]">
                            {new Date(order.createdAt).toLocaleDateString("ar-EG")} • {order.city}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Status Change Dropdown */}
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-[#8C847A]">الحالة:</span>
                          <select
                            value={order.status}
                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                            className="text-xs font-bold px-3 py-1.5 rounded-xl border border-[#E0D9CF] bg-[#FAF8F5] text-[#1A1816] focus:outline-none"
                          >
                            <option value="PENDING">قيد الانتظار</option>
                            <option value="CONFIRMED">تم التأكيد</option>
                            <option value="SHIPPED">جاري الشحن</option>
                            <option value="DELIVERED">تم التوصيل</option>
                            <option value="CANCELLED">إلغاء الطلب</option>
                          </select>
                        </div>

                        {/* Customer WhatsApp Action */}
                        <a
                          href={`https://wa.me/2${order.customerPhone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                            `مرحباً أستاذ ${order.customerName}، نتواصل معك من متجر حمزه للعطور بخصوص طلبك رقم #${order.orderNumber} بقيمة ${order.totalPrice} ج.م`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl bg-[#25D366] text-white hover:opacity-90 transition-all"
                          title="محادثة واتساب مع العميل"
                        >
                          <MessageCircle className="w-4 h-4 fill-white" />
                        </a>
                      </div>
                    </div>

                    {/* Order Details & Items */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="font-bold text-[#8C6D46] block mb-1.5">المنتجات المطلوبة:</span>
                        <div className="space-y-1.5 bg-[#FAF8F5] p-3 rounded-xl border border-[#EAE4DC]">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-[#1A1816]">
                              <span>
                                {item.perfumeName} ({item.volume || "100 مل"}) × {item.quantity}
                              </span>
                              <strong className="font-mono">{item.price * item.quantity} ج.م</strong>
                            </div>
                          ))}
                          <div className="pt-2 border-t border-[#E0D9CF] flex justify-between items-center font-bold text-sm">
                            <span>الإجمالي الكلي:</span>
                            <span className="text-[#1A1816]">{order.totalPrice} ج.م</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div>
                          <span className="font-bold text-[#8C6D46] block">عنوان التوصيل:</span>
                          <p className="text-[#444] bg-[#FAF8F5] p-2 rounded-lg border border-[#EAE4DC] mt-1">
                            {order.address} - {order.city}
                          </p>
                        </div>
                        {order.notes && (
                          <div>
                            <span className="font-bold text-[#8C6D46] block">ملاحظات العميل:</span>
                            <p className="text-[#444] italic">{order.notes}</p>
                          </div>
                        )}
                        <div>
                          <span className="font-bold text-[#8C6D46]">رقم الهاتف: </span>
                          <span className="font-mono dir-ltr">{order.customerPhone}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PRODUCTS MANAGEMENT */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold font-cairo text-[#1A1816]">
                  كتالوج العطور والمنتجات ({perfumes.length})
                </h3>
                <p className="text-xs text-[#8C847A]">
                  إضافة عطور جديدة، تعديل الأسعار، وإدارة المخزون
                </p>
              </div>

              <button
                onClick={() => setShowAddPerfume(true)}
                className="px-4 py-2.5 rounded-xl bg-[#1A1816] hover:bg-black text-white text-xs font-bold transition-all flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة عطر جديد</span>
              </button>
            </div>

            {/* Perfumes Table / Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {perfumes.map((perfume) => (
                <div
                  key={perfume.id}
                  className="bg-white rounded-2xl border border-[#EAE4DC] p-4 flex gap-4 shadow-sm items-center justify-between"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#FAF8F5] shrink-0 border border-[#EAE4DC]">
                    <Image src={perfume.image} alt={perfume.arabicName} fill className="object-cover" />
                  </div>

                  <div className="flex-1 min-w-0 text-right space-y-1">
                    <span className="text-[10px] text-[#8C6D46] font-semibold">{perfume.categoryLabel}</span>
                    <h4 className="font-bold text-sm text-[#1A1816] truncate">{perfume.arabicName}</h4>
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-extrabold text-[#1A1816]">{perfume.price} ج.م</span>
                      {perfume.originalPrice && (
                        <span className="text-xs text-[#8C847A] line-through">{perfume.originalPrice} ج.م</span>
                      )}
                    </div>
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block">
                      المخزون: {perfume.stock || 50} قطة
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Link
                      href={`/product/${perfume.id}`}
                      target="_blank"
                      className="p-2 rounded-lg bg-[#FAF8F5] text-[#555] hover:text-[#1A1816]"
                      title="معاينة"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDeletePerfume(perfume.id)}
                      className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                      title="حذف"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal: Add New Perfume Form */}
            {showAddPerfume && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div onClick={() => setShowAddPerfume(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
                <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 z-10 text-right shadow-2xl max-h-[90vh] overflow-y-auto">
                  <h3 className="text-xl font-bold font-cairo text-[#1A1816] mb-1">
                    إضافة عطر جديد لقاعدة البيانات
                  </h3>
                  <p className="text-xs text-[#8C847A] mb-6">
                    املأ تفاصيل العطر وسيظهر فوراً في المتجر للعملاء
                  </p>

                  <form onSubmit={handleCreatePerfume} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#1A1816] mb-1">اسم العطر بالعربية</label>
                        <input
                          type="text"
                          required
                          value={newPerfume.arabicName}
                          onChange={(e) => setNewPerfume({ ...newPerfume, arabicName: e.target.value })}
                          placeholder="مثال: رويال مسك"
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#1A1816] mb-1">اسم العطر بالإنجليزية</label>
                        <input
                          type="text"
                          required
                          value={newPerfume.name}
                          onChange={(e) => setNewPerfume({ ...newPerfume, name: e.target.value })}
                          placeholder="مثال: Royal Musk"
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#1A1816] mb-1">السعر (ج.م)</label>
                        <input
                          type="number"
                          required
                          value={newPerfume.price}
                          onChange={(e) => setNewPerfume({ ...newPerfume, price: e.target.value })}
                          placeholder="750"
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#1A1816] mb-1">السعر قبل الخصم</label>
                        <input
                          type="number"
                          value={newPerfume.originalPrice}
                          onChange={(e) => setNewPerfume({ ...newPerfume, originalPrice: e.target.value })}
                          placeholder="950"
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#1A1816] mb-1">التصنيف</label>
                        <select
                          value={newPerfume.category}
                          onChange={(e) =>
                            setNewPerfume({
                              ...newPerfume,
                              category: e.target.value,
                              categoryLabel: e.target.options[e.target.selectedIndex].text,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none"
                        >
                          <option value="oriental">عطور شرقية</option>
                          <option value="men">عطور رجالية</option>
                          <option value="women">عطور نسائية</option>
                          <option value="unisex">عطور للجنسين</option>
                          <option value="niche">مجموعة النيش</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1A1816] mb-1">شعار العطر (Tagline)</label>
                      <input
                        type="text"
                        value={newPerfume.tagline}
                        onChange={(e) => setNewPerfume({ ...newPerfume, tagline: e.target.value })}
                        placeholder="سحر النقاء والأصالة الشرقية"
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1A1816] mb-1">رابط صورة العطر (URL)</label>
                      <input
                        type="text"
                        value={newPerfume.image}
                        onChange={(e) => setNewPerfume({ ...newPerfume, image: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none font-mono dir-ltr"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#8C6D46] mb-1">قمة العطر</label>
                        <input
                          type="text"
                          value={newPerfume.topNotes}
                          onChange={(e) => setNewPerfume({ ...newPerfume, topNotes: e.target.value })}
                          placeholder="البرغموت، الهيل"
                          className="w-full px-2.5 py-1.5 rounded-lg bg-[#FAF8F5] border border-[#E0D9CF] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#8C6D46] mb-1">قلب العطر</label>
                        <input
                          type="text"
                          value={newPerfume.heartNotes}
                          onChange={(e) => setNewPerfume({ ...newPerfume, heartNotes: e.target.value })}
                          placeholder="الورد، العود"
                          className="w-full px-2.5 py-1.5 rounded-lg bg-[#FAF8F5] border border-[#E0D9CF] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#8C6D46] mb-1">قاعدة العطر</label>
                        <input
                          type="text"
                          value={newPerfume.baseNotes}
                          onChange={(e) => setNewPerfume({ ...newPerfume, baseNotes: e.target.value })}
                          placeholder="العنبر، المسك"
                          className="w-full px-2.5 py-1.5 rounded-lg bg-[#FAF8F5] border border-[#E0D9CF] text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1A1816] mb-1">وصف العطر</label>
                      <textarea
                        rows={3}
                        value={newPerfume.description}
                        onChange={(e) => setNewPerfume({ ...newPerfume, description: e.target.value })}
                        placeholder="وصف تفصيلي للرائحة والنفحات العطرية..."
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E0D9CF] text-xs text-[#1A1816] focus:outline-none"
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        className="flex-1 py-3 rounded-xl bg-[#1A1816] text-white font-bold text-xs hover:bg-black"
                      >
                        حفظ العطر ونشره
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddPerfume(false)}
                        className="px-5 py-3 rounded-xl bg-[#FAF8F5] text-[#555] text-xs"
                      >
                        إلغاء
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: REVIEWS MODERATION */}
        {activeTab === "reviews" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold font-cairo text-[#1A1816]">
                  مراجعة تقييمات العملاء ({reviews.length})
                </h3>
                <p className="text-xs text-[#8C847A]">
                  يمكنك قبول التقييمات لتظهر في المتجر أو إخفاؤها
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white rounded-2xl border border-[#EAE4DC] p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 text-right flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#1A1816]">{rev.customerName}</span>
                      <span className="text-xs text-[#8C847A]">({rev.city || "القاهرة"})</span>
                      <div className="flex text-[#C5A880]">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#C5A880]" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-[#444] leading-relaxed">
                      "{rev.comment}"
                    </p>
                    <span className="text-[11px] text-[#8C6D46] block">
                      العطر: {rev.perfumePurchased}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleToggleReviewApproval(rev.id, rev.isApproved)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        rev.isApproved
                          ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                          : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                      }`}
                    >
                      {rev.isApproved ? "معروض في الموقع ✓" : "معلق (انقر للموافقة)"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
