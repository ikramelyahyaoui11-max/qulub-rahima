import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { CurrencyProvider } from "@/lib/currency";
import CartDrawer from "@/components/CartDrawer";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "القلوب الرحيمة | مؤسسة لتنفيذ المشروعات بأفريقيا",
  description:
    "مؤسسة القلوب الرحيمة لتنفيذ المشروعات بأفريقيا: نتولى شراء الذبيحة وذبحها وتوزيعها على الفقراء والمحتاجين في أفريقيا، ونوثق لكم كل خطوة بالصور والفيديو.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html suppressHydrationWarning lang="ar" dir="rtl" className={`${cairo.variable} antialiased`}>
      <body suppressHydrationWarning className="min-h-screen overflow-x-hidden bg-background text-foreground font-sans">
        <CurrencyProvider>
          <CartProvider>
            {children}
            <CartDrawer />
            <ScrollToTopButton />
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
