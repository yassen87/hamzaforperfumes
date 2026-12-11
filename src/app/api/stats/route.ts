import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSessionUser();
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "غير مصرح (للمدير فقط)" }, { status: 403 });
    }

    const [
      totalOrders,
      ordersAgg,
      totalPerfumes,
      totalReviews,
      recentOrders,
      pendingOrdersCount,
      confirmedOrdersCount,
      deliveredOrdersCount,
    ] = await Promise.all([
      prisma.order.count(),
      prisma.order.aggregate({
        _sum: { totalPrice: true },
      }),
      prisma.perfume.count(),
      prisma.review.count(),
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { items: true },
      }),
      prisma.order.count({ where: { status: "PENDING" } }),
      prisma.order.count({ where: { status: "CONFIRMED" } }),
      prisma.order.count({ where: { status: "DELIVERED" } }),
    ]);

    const totalRevenue = ordersAgg._sum.totalPrice || 0;

    return NextResponse.json({
      success: true,
      stats: {
        totalRevenue,
        totalOrders,
        totalPerfumes,
        totalReviews,
        pendingOrdersCount,
        confirmedOrdersCount,
        deliveredOrdersCount,
        recentOrders,
      },
    });
  } catch (error) {
    console.error("Stats error:", error);
    return NextResponse.json({ error: "فشل في جلب الإحصائيات" }, { status: 500 });
  }
}
