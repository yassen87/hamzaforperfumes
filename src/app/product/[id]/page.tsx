import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PERFUMES_DATA } from "@/data/perfumes";
import ProductDetailClient from "./ProductDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PERFUMES_DATA.map((perfume) => ({
    id: perfume.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const perfume = PERFUMES_DATA.find((p) => p.id === id);

  if (!perfume) {
    return {
      title: "العطر غير موجود | حمزه للعطور",
    };
  }

  return {
    title: `${perfume.arabicName} (${perfume.name}) | حمزه للعطور`,
    description: perfume.description,
    openGraph: {
      title: `${perfume.arabicName} | حمزه للعطور`,
      description: perfume.tagline,
      images: [{ url: perfume.image }],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const perfume = PERFUMES_DATA.find((p) => p.id === id);

  if (!perfume) {
    notFound();
  }

  return <ProductDetailClient perfume={perfume} />;
}
