import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(req: Request, { params }: Params) {
  try {
    const { id } = await params;
    const perfume = await prisma.perfume.findUnique({
      where: { id },
    });

    if (!perfume) {
      return NextResponse.json({ error: "المنتج غير موجود" }, { status: 404 });
    }

    const formatted = {
      ...perfume,
      topNotes: perfume.topNotes.split(",").map((s) => s.trim()),
      heartNotes: perfume.heartNotes.split(",").map((s) => s.trim()),
      baseNotes: perfume.baseNotes.split(",").map((s) => s.trim()),
    };

    return NextResponse.json({ success: true, perfume: formatted });
  } catch (error) {
    return NextResponse.json({ error: "خطأ أثناء جلب المنتج" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: Params) {
  try {
    const session = await getSessionUser();
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "غير مصرح لك بتعديل المنتجات" }, { status: 403 });
    }

    const { id } = await params;
    const data = await req.json();

    const topNotes = Array.isArray(data.topNotes) ? data.topNotes.join(", ") : data.topNotes;
    const heartNotes = Array.isArray(data.heartNotes) ? data.heartNotes.join(", ") : data.heartNotes;
    const baseNotes = Array.isArray(data.baseNotes) ? data.baseNotes.join(", ") : data.baseNotes;

    const updated = await prisma.perfume.update({
      where: { id },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.arabicName && { arabicName: data.arabicName }),
        ...(data.tagline && { tagline: data.tagline }),
        ...(data.category && { category: data.category }),
        ...(data.categoryLabel && { categoryLabel: data.categoryLabel }),
        ...(data.price !== undefined && { price: parseFloat(data.price) }),
        ...(data.originalPrice !== undefined && { originalPrice: data.originalPrice ? parseFloat(data.originalPrice) : null }),
        ...(data.volume && { volume: data.volume }),
        ...(data.image && { image: data.image }),
        ...(data.description && { description: data.description }),
        ...(topNotes !== undefined && { topNotes }),
        ...(heartNotes !== undefined && { heartNotes }),
        ...(baseNotes !== undefined && { baseNotes }),
        ...(data.longevity && { longevity: data.longevity }),
        ...(data.sillage && { sillage: data.sillage }),
        ...(data.isBestseller !== undefined && { isBestseller: Boolean(data.isBestseller) }),
        ...(data.isNew !== undefined && { isNew: Boolean(data.isNew) }),
        ...(data.stock !== undefined && { stock: parseInt(data.stock) }),
      },
    });

    return NextResponse.json({ success: true, perfume: updated });
  } catch (error) {
    console.error("Update perfume error:", error);
    return NextResponse.json({ error: "فشل في تحديث المنتج" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: Params) {
  try {
    const session = await getSessionUser();
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "غير مصرح لك بحذف المنتجات" }, { status: 403 });
    }

    const { id } = await params;
    await prisma.perfume.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: "تم حذف المنتج بنجاح" });
  } catch (error) {
    console.error("Delete perfume error:", error);
    return NextResponse.json({ error: "فشل في حذف المنتج" }, { status: 500 });
  }
}
