import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Hadi Ademi | AI Engineer",
  description:
    "AI Engineer specializing in fintech compliance solutions. Building intelligent tools for gap analysis, AML case management, and regulatory reporting.",
  keywords: [
    "AI Engineer",
    "Fintech",
    "AML",
    "Compliance",
    "Machine Learning",
    "LangChain",
  ],
  openGraph: {
    title: "Hadi Ademi | AI Engineer",
    description:
      "Building AI solutions for fintech compliance and regulation.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hadi Ademi | AI Engineer",
    description:
      "Building AI solutions for fintech compliance and regulation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased bg-bg-primary`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
