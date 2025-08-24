'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { products } from '@/lib/data';
import { formatCurrency } from '@/lib/format';
import { useMemo, useState } from 'react';

export default function CheckoutPage() {
  const { items, updateQuantity, removeItem, clear } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const enriched = useMemo(() =>
    items.map((ci) => ({
      ...ci,
      product: products.find((p) => p.id === ci.productId)!,
    })), [items]);

  const subtotalCents = enriched.reduce((sum, it) => sum + it.product.priceCents * it.quantity, 0);
  const shippingCents = enriched.length > 0 ? 999 : 0;
  const totalCents = subtotalCents + shippingCents;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    clear();
  }

  if (submitted) {
    return (
      <div className="max-w-xl">
        <h1 className="text-2xl font-semibold">Thanks for your order!</h1>
        <p className="mt-2 text-gray-700">We&apos;ll email you a confirmation shortly.</p>
        <Link href="/" className="mt-6 inline-block rounded bg-black text-white px-4 py-2 text-sm">Back to home</Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <h1 className="text-2xl font-semibold mb-4">Checkout</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required placeholder="First name" className="rounded border px-3 py-2 text-sm" />
            <input required placeholder="Last name" className="rounded border px-3 py-2 text-sm" />
            <input required type="email" placeholder="Email" className="rounded border px-3 py-2 text-sm md:col-span-2" />
            <input required placeholder="Address" className="rounded border px-3 py-2 text-sm md:col-span-2" />
            <input required placeholder="City" className="rounded border px-3 py-2 text-sm" />
            <input required placeholder="State" className="rounded border px-3 py-2 text-sm" />
            <input required placeholder="ZIP" className="rounded border px-3 py-2 text-sm" />
            <input required placeholder="Country" className="rounded border px-3 py-2 text-sm" />
          </div>
          <button type="submit" className="rounded bg-black text-white px-4 py-2 text-sm">Place order</button>
        </form>
      </div>
      <div>
        <h2 className="text-lg font-semibold mb-4">Order summary</h2>
        <div className="space-y-4">
          {enriched.length === 0 && (
            <div className="text-sm text-gray-600">Your cart is empty. <Link href="/catalog" className="underline">Shop now</Link></div>
          )}
          {enriched.map((it) => (
            <div key={`${it.productId}-${it.size ?? ''}-${it.color ?? ''}`} className="flex gap-3">
              <div className="h-20 w-20 overflow-hidden rounded border bg-white">
                <Image src={it.product.images[0].url} alt={it.product.images[0].alt} width={80} height={80} className="h-full w-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">{it.product.name}</div>
                <div className="text-xs text-gray-600">{[it.color, it.size].filter(Boolean).join(' / ')}</div>
                <div className="text-sm">{formatCurrency(it.product.priceCents)}</div>
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    value={it.quantity}
                    onChange={(e) => updateQuantity(it.productId, Math.max(1, Number(e.target.value) || 1), { size: it.size, color: it.color })}
                    className="w-16 rounded border px-2 py-1 text-sm"
                  />
                  <button className="text-xs underline" onClick={() => removeItem(it.productId, { size: it.size, color: it.color })}>Remove</button>
                </div>
              </div>
            </div>
          ))}
          <div className="border-t pt-4 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(subtotalCents)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{formatCurrency(shippingCents)}</span></div>
            <div className="flex justify-between font-medium mt-2 text-base"><span>Total</span><span>{formatCurrency(totalCents)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

