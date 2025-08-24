import { Product } from "./types";

export const products: Product[] = [
  {
    id: "p-tee-classic",
    slug: "classic-tee",
    name: "Classic Tee",
    description:
      "A premium cotton tee with a relaxed fit. Perfect for everyday wear.",
    priceCents: 2499,
    images: [
      {
        url:
          "https://images.unsplash.com/photo-1520975867597-0f4c84f3dcd2?q=80&w=1200&auto=format&fit=crop",
        alt: "Classic white t-shirt on hanger",
      },
    ],
    colors: ["White", "Black", "Heather Gray"],
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "Tops",
    brand: "Thread & Co.",
  },
  {
    id: "p-hoodie-fleece",
    slug: "fleece-hoodie",
    name: "Fleece Hoodie",
    description:
      "Ultra-soft fleece hoodie designed for comfort and warmth.",
    priceCents: 5999,
    images: [
      {
        url:
          "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1200&auto=format&fit=crop",
        alt: "Charcoal hoodie folded on table",
      },
    ],
    colors: ["Charcoal", "Navy", "Olive"],
    sizes: ["S", "M", "L", "XL"],
    category: "Sweatshirts",
    brand: "Northline",
  },
  {
    id: "p-jeans-slim",
    slug: "slim-jeans",
    name: "Slim Jeans",
    description:
      "Stretch denim slim-fit jeans that move with you.",
    priceCents: 7999,
    images: [
      {
        url:
          "https://images.unsplash.com/photo-1475178626620-a4d074967452?q=80&w=1200&auto=format&fit=crop",
        alt: "Blue denim jeans closeup",
      },
    ],
    colors: ["Indigo", "Black"],
    sizes: ["28", "30", "32", "34", "36"],
    category: "Bottoms",
    brand: "DenimWorks",
  },
  {
    id: "p-dress-summer",
    slug: "summer-dress",
    name: "Summer Dress",
    description:
      "Lightweight, breathable fabric with a flattering A-line silhouette.",
    priceCents: 6999,
    images: [
      {
        url:
          "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop",
        alt: "Floral summer dress on rack",
      },
    ],
    colors: ["Floral", "Sky Blue", "Sunset"],
    sizes: ["XS", "S", "M", "L"],
    category: "Dresses",
    brand: "Luna",
  },
  {
    id: "p-jacket-bomber",
    slug: "bomber-jacket",
    name: "Bomber Jacket",
    description:
      "Water-resistant bomber with ribbed trims and zip pockets.",
    priceCents: 10999,
    images: [
      {
        url:
          "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=1200&auto=format&fit=crop",
        alt: "Olive bomber jacket on person",
      },
    ],
    colors: ["Olive", "Black"],
    sizes: ["S", "M", "L", "XL"],
    category: "Outerwear",
    brand: "AeroLine",
  },
  {
    id: "p-sneakers-court",
    slug: "court-sneakers",
    name: "Court Sneakers",
    description: "Minimal leather sneakers with a cushioned insole.",
    priceCents: 8999,
    images: [
      {
        url:
          "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop",
        alt: "White leather sneakers on floor",
      },
    ],
    colors: ["White", "Black"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    category: "Footwear",
    brand: "Stride",
  },
];

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

