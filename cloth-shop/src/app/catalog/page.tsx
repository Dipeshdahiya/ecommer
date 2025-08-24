import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data";
import { formatCurrency } from "@/lib/format";

export default function CatalogPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Shop all</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <Link key={p.id} href={`/product/${p.slug}`} className="group block">
            <div className="aspect-square overflow-hidden rounded-md border bg-white">
              <Image
                src={p.images[0].url}
                alt={p.images[0].alt}
                width={600}
                height={600}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <div className="mt-2">
              <div className="text-sm text-gray-600">{p.brand}</div>
              <div className="font-medium">{p.name}</div>
              <div className="text-sm">{formatCurrency(p.priceCents)}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

