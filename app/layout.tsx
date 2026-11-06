import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/app/components/SmoothScroll";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/footer";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Dev Nifemi | Frontend Engineer",
  description:
    "Portfolio of Nifemi, a frontend engineer building with TypeScript, React, Next.js and Figma.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body className="antialiased">
        <SmoothScroll>
          <Navbar />
          {children}
        </SmoothScroll>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}