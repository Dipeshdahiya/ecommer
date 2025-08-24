import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import { AddToCart } from "./sections";

type Props = { params: { slug: string } };

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) return notFound();
  const image = product.images[0];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="aspect-square overflow-hidden rounded-md border bg-white">
        <Image src={image.url} alt={image.alt} width={800} height={800} className="h-full w-full object-cover" />
      </div>
      <div>
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <div className="mt-1 text-sm text-gray-600">{product.brand}</div>
        <div className="mt-2 text-lg">{formatCurrency(product.priceCents)}</div>
        <p className="mt-4 text-gray-700">{product.description}</p>
        <AddToCart product={product} />
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return [
    { slug: "classic-tee" },
    { slug: "fleece-hoodie" },
    { slug: "slim-jeans" },
    { slug: "summer-dress" },
    { slug: "bomber-jacket" },
    { slug: "court-sneakers" },
  ];
}

