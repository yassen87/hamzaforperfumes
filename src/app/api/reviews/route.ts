import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const all = searchParams.get("all"); // For admin to see pending

    const session = await getSessionUser();
    const isAdmin = session?.role === "ADMIN";

    const where = all && isAdmin ? {} : { isApproved: true };

    const reviews = await prisma.review.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, reviews });
  } catch (error) {
    console.error("Fetch reviews error:", error);
    return NextResponse.json({ error: "فشل في جلب التقييمات" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      customerName,
      city,
      rating = 5,
      comment,
      perfumePurchased = "عطور حمزه الملكية",
      perfumeEnName,
      perfumePrice,
      perfumeImage,
      perfumeId,
    } = body;

    if (!customerName || !comment) {
      return NextResponse.json({ error: "الرجاء كتابة الاسم والتعليق" }, { status: 400 });
    }

    const review = await prisma.review.create({
      data: {
        customerName,
        city: city || "القاهرة",
        rating: parseInt(rating) || 5,
        ratingText: `${rating}/5`,
        comment,
        perfumePurchased,
        perfumeEnName: perfumeEnName || "HAMZA PERFUMES",
        perfumePrice: perfumePrice || "LE 150.00 – LE 1,350.00",
        perfumeImage: perfumeImage || "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=400&q=80",
        perfumeId: perfumeId || null,
        verified: true,
        isApproved: true,
      },
    });

    return NextResponse.json({ success: true, review }, { status: 201 });
  } catch (error) {
    console.error("Create review error:", error);
    return NextResponse.json({ error: "فشل في إضافة التقييم" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getSessionUser();
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "غير مصرح" }, { status: 403 });
    }

    const { id, isApproved } = await req.json();
    const updated = await prisma.review.update({
      where: { id },
      data: { isApproved: Boolean(isApproved) },
    });

    return NextResponse.json({ success: true, review: updated });
  } catch (error) {
    return NextResponse.json({ error: "فشل في تحديث التقييم" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getSessionUser();
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "غير مصرح" }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "المعرف مطلوب" }, { status: 400 });

    await prisma.review.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "تم حذف التقييم" });
  } catch (error) {
    return NextResponse.json({ error: "فشل في حذف التقييم" }, { status: 500 });
  }
}
