import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pizza House",
  description: "Delicious pizzas with Next.js 15 + Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-red-50 text-red-900">
        <header className="p-6 bg-gradient-to-r from-red-600 to-orange-500 text-white flex justify-between items-center shadow-lg">
          <h1 className="text-2xl font-extrabold">🍕 Pizza House</h1>
          <nav className="space-x-6 font-medium">
            <a href="/" className="hover:text-yellow-200">Home</a>
            <a href="/about" className="hover:text-yellow-200">About</a>
            <a href="/contact" className="hover:text-yellow-200">Contact</a>
          </nav>
        </header>
        <main className="p-8">{children}</main>
        <footer className="p-4 bg-red-700 text-center text-white mt-8">
          © 2025 Pizza House | Hot & Fresh Always
        </footer>
      </body>
    </html>
  );
}
