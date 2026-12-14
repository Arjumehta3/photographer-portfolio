import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/bebas-neue";
import "@fontsource/share-tech-mono";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


export const metadata: Metadata = {
  title: "Shubham Bankoliya | Photographer",
  description: "Shubham Bankoliya — Photographer and Visual Storyteller",
  icons: {
    icon: "/images/hero/icon.jpeg",
    shortcut: "/images/hero/icon.jpeg",
    apple: "/images/hero/icon.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
        
        <Navbar />

        {children}

        <Footer />

      </body>
    </html>
  );
}