import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getSessionUser();
    const body = await req.json();

    const {
      customerName,
      customerPhone,
      customerEmail,
      city,
      address,
      notes,
      items,
      paymentMethod = "COD",
    } = body;

    if (!customerName || !customerPhone || !city || !address || !items || !items.length) {
      return NextResponse.json(
        { error: "الرجاء استكمال جميع بيانات التوصيل والمنتجات" },
        { status: 400 }
      );
    }

    // Determine sequential orderNumber
    const lastOrder = await prisma.order.findFirst({
      orderBy: { createdAt: "desc" },
      select: { orderNumber: true },
    });
    const orderNumber = (lastOrder?.orderNumber || 1000) + 1;

    // Calculate total price based on items
    let calculatedTotal = 0;
    const orderItemsData = [];

    for (const item of items) {
      const price = parseFloat(item.price);
      const quantity = parseInt(item.quantity) || 1;
      calculatedTotal += price * quantity;

      orderItemsData.push({
        perfumeId: item.perfumeId || null,
        perfumeName: item.perfumeName || item.arabicName,
        price,
        quantity,
        volume: item.volume || "100 مل",
      });
    }

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerName,
        customerPhone,
        customerEmail: customerEmail || null,
        city,
        address,
        notes: notes || null,
        totalPrice: calculatedTotal,
        status: "PENDING",
        paymentMethod,
        userId: session?.userId || null,
        items: {
          create: orderItemsData,
        },
      },
      include: {
        items: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: `تم تسجيل طلبك بنجاح برقم #${order.orderNumber}، وسيتواصل معك فريقنا لتأكيد الشحن`,
        order,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Create order error:", error);
    return NextResponse.json(
      { error: "فشل في تسجيل الطلب، يرجى المحاولة مرة أخرى" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: "يجب تسجيل الدخول لمشاهدة الطلبات" }, { status: 401 });
    }

    const where = session.role === "ADMIN" ? {} : { userId: session.userId };

    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        items: true,
      },
    });

    return NextResponse.json({ success: true, orders });
  } catch (error) {
    console.error("Fetch orders error:", error);
    return NextResponse.json({ error: "حدث خطأ أثناء جلب الطلبات" }, { status: 500 });
  }
}
