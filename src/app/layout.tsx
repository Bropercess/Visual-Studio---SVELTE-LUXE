import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "SVELTE LUXE - Premium Women's Gym Wear",
  description: "Elevate your fitness journey with luxury performance wear designed for the modern athlete.",
  keywords: ["gym wear", "athletic clothing", "premium fitness", "women's fitness"],
  openGraph: {
    title: "SVELTE LUXE - Premium Women's Gym Wear",
    description: "Elevate your fitness journey with luxury performance wear designed for the modern athlete.",
    url: "https://svelte-luxe.vercel.app",
    siteName: "SVELTE LUXE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
