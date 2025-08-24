import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/data";
import { formatCurrency } from "@/lib/format";

export default function Home() {
  const featured = products.slice(0, 4);
  return (
    <div className="space-y-10">
      <section className="rounded-lg bg-gray-100 p-8 flex flex-col items-center text-center">
        <h1 className="text-3xl font-semibold">Fresh fits, all season.</h1>
        <p className="mt-2 text-gray-600 max-w-xl">
          Discover everyday essentials and standout pieces for your wardrobe.
        </p>
        <Link href="/catalog" className="mt-6 inline-block rounded-md bg-black text-white px-4 py-2 text-sm">
          Shop now
        </Link>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Featured</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featured.map((p) => (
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
      </section>
    </div>
  );
}
