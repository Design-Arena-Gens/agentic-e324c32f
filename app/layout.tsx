import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  title: "Torque & Tools | Industrial Hardware Store",
  description:
    "Discover premium mechanical tools, industrial hardware, and engineered solutions tailored for manufacturing, construction, and maintenance teams.",
  keywords: [
    "hardware store",
    "industrial tools",
    "mechanical equipment",
    "fasteners",
    "power tools"
  ],
  openGraph: {
    title: "Torque & Tools | Industrial Hardware Store",
    description:
      "Shop precision tools, heavy-duty machines, and industrial hardware. Built for engineers, mechanics, and makers.",
    url: "https://agentic-e324c32f.vercel.app",
    locale: "en_US",
    siteName: "Torque & Tools Hardware"
  },
  twitter: {
    card: "summary_large_image",
    title: "Torque & Tools | Industrial Hardware Store",
    description: "Premium mechanical hardware and industrial tools for professionals.",
    creator: "@torqueandtools"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`} suppressHydrationWarning>
      <body className="bg-[#f5f7fb] text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
