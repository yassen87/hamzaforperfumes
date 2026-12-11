import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    const where: any = {};
    if (category && category !== "all") {
      where.category = category;
    }
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { arabicName: { contains: search } },
        { tagline: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const perfumes = await prisma.perfume.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    // Format topNotes, heartNotes, baseNotes into array for client compatibility
    const formatted = perfumes.map((p) => ({
      ...p,
      topNotes: p.topNotes.split(",").map((s) => s.trim()),
      heartNotes: p.heartNotes.split(",").map((s) => s.trim()),
      baseNotes: p.baseNotes.split(",").map((s) => s.trim()),
    }));

    return NextResponse.json({ success: true, perfumes: formatted });
  } catch (error) {
    console.error("Fetch perfumes error:", error);
    return NextResponse.json(
      { error: "حدث خطأ أثناء جلب المنتجات" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSessionUser();
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "غير مصرح لك بإضافة منتجات (للمدير فقط)" }, { status: 403 });
    }

    const data = await req.json();

    const topNotes = Array.isArray(data.topNotes) ? data.topNotes.join(", ") : data.topNotes || "";
    const heartNotes = Array.isArray(data.heartNotes) ? data.heartNotes.join(", ") : data.heartNotes || "";
    const baseNotes = Array.isArray(data.baseNotes) ? data.baseNotes.join(", ") : data.baseNotes || "";

    const perfume = await prisma.perfume.create({
      data: {
        name: data.name,
        arabicName: data.arabicName,
        tagline: data.tagline,
        category: data.category,
        categoryLabel: data.categoryLabel,
        price: parseFloat(data.price),
        originalPrice: data.originalPrice ? parseFloat(data.originalPrice) : null,
        volume: data.volume || "100 مل مركز",
        rating: data.rating ? parseFloat(data.rating) : 5.0,
        image: data.image || "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
        description: data.description || "",
        topNotes,
        heartNotes,
        baseNotes,
        longevity: data.longevity || "ثبات يتعدى 24 ساعة",
        sillage: data.sillage || "فوحان قوي وفخم",
        isBestseller: Boolean(data.isBestseller),
        isNew: Boolean(data.isNew),
        stock: data.stock ? parseInt(data.stock) : 50,
      },
    });

    return NextResponse.json({ success: true, perfume }, { status: 201 });
  } catch (error) {
    console.error("Create perfume error:", error);
    return NextResponse.json(
      { error: "فشل في حفظ المنتج، يرجى مراجعة البيانات" },
      { status: 500 }
    );
  }
}
