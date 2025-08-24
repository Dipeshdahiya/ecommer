'use client';

import { useState } from 'react';
import type { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';

export function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState<string | undefined>(undefined);
  const [color, setColor] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);

  const canChooseSize = product.sizes.length > 0;
  const canChooseColor = product.colors.length > 0;

  function handleAdd() {
    addItem({ productId: product.id, size, color, quantity });
  }

  return (
    <div className="mt-6 space-y-4">
      {canChooseColor && (
        <div>
          <div className="text-sm font-medium mb-2">Color</div>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                className={`px-3 py-1 rounded border text-sm ${
                  color === c ? 'bg-black text-white' : 'bg-white'
                }`}
                onClick={() => setColor(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {canChooseSize && (
        <div>
          <div className="text-sm font-medium mb-2">Size</div>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                className={`px-3 py-1 rounded border text-sm ${
                  size === s ? 'bg-black text-white' : 'bg-white'
                }`}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        <label className="text-sm" htmlFor="qty">Qty</label>
        <input
          id="qty"
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
          className="w-16 rounded border px-2 py-1 text-sm"
        />
        <button
          className="ml-2 rounded bg-black text-white px-4 py-2 text-sm"
          onClick={handleAdd}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}

