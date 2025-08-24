import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cloth Shop",
  description: "Trendy apparel and essentials",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-white text-black`}
      >
        <CartProvider>
          <header className="border-b">
            <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
              <Link href="/" className="font-semibold text-lg">Cloth Shop</Link>
              <nav className="flex gap-6 text-sm">
                <Link href="/catalog" className="hover:underline">Shop</Link>
                <Link href="/checkout" className="hover:underline">Checkout</Link>
              </nav>
            </div>
          </header>
          <main className="mx-auto max-w-6xl px-4 py-8">
            {children}
          </main>
          <footer className="border-t">
            <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-600">
              © {new Date().getFullYear()} Cloth Shop
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
