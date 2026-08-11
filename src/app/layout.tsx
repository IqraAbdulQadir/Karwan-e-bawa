import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Topbar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
// Ignore TypeScript missing module declarations for global CSS side-effect import
// @ts-ignore
import "./globals.css";
import Footer from "@/components/Footer";
import { Inter, Playfair_Display } from "next/font/google";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Karwan-e-Bawa",
  description: "Trusted Travel Services - Exclusive Umrah Packages and International Tours",
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`flex flex-col min-h-screen ${inter.variable} ${playfair.variable} antialiased`}
      >
        {/* <Topbar /> */}
        <Navbar />
        <main className="grow bg-gray-300">{children}</main>
        <Footer />
        
      </body>
    </html>
  );
}
