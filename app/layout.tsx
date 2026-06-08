import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import Footer from "../components/Footer";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Arcana — Unlock the Secrets of Magic",
  description:
    "Embark on a journey to discover the power and mystery of the arcane.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-black">
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
